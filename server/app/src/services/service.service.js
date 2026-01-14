const serviceRepo = require('../repositories/service.repository');

async function createService(data) {
	await validateServiceData(data, { partial: false });
	return await serviceRepo.create(id, validatedData);
}

async function updateService(id, data) {
	await getServiceById(id);
	await validateServiceData(data, { partial: true });
	return await serviceRepo.update(id, validatedData);
}

async function getServiceById(id) {
	const service = await serviceRepo.getById(id);
	if (!service) {
		throw new Error(`Service with id=${id} not found`);
	}
	return service;
}

async function getAllServices() {
	return await serviceRepo.getAll();
}

async function deleteService(id) {
	await getServiceById(id);
	return await serviceRepo.remove(id);
}

function toNumberOrNull(value) {
	if (value === null || value === undefined) return null;
	const num = Number(value);
	return Number.isFinite(num) ? num : null;
}

async function validateServiceData(data, { partial = false } = {}) {
	if (data.name !== undefined && data.name !== null) {
		data.name = String(data.name).trim();
	}
	if (data.description !== undefined && data.description !== null) {
		data.description = String(data.description).trim();
	}

	if (!partial) {
		if (!data.name) throw new Error('Name is required');
		if (data.base_price === undefined || data.base_price === null) {
			throw new Error('Base price is required');
		}
		if (data.duration_min === undefined || data.duration_min === null) {
			throw new Error('Duration is required');
		}
	}

	if (data.name !== undefined) {
		if (data.name.length === 0) throw new Error('Name is required');
		if (data.name.length > 50) throw new Error('Name too long');
	}

	if (data.description !== undefined) {
		if (data.description.length > 2000) throw new Error('Description too long');
	}

	if (data.base_price !== undefined) {
		const price = toNumberOrNull(data.base_price);
		if (price === null) throw new Error('Base price must be a valid number');
		if (price < 0) throw new Error('Base price must be non-negative');
		if (price > 1000000) throw new Error('Base price is too large');
		data.base_price = Math.round(price * 100) / 100;
	}

	if (data.duration_min !== undefined) {
		const duration = toNumberOrNull(data.duration_min);
		if (duration === null || !Number.isInteger(duration)) {
			throw new Error('Duration must be an integer');
		}
		if (duration < 0) throw new Error('Duration must be non-negative');
		if (duration > 24 * 60) throw new Error('Duration is too large');
		data.duration_min = duration;
	}

	return data;
}

module.exports = {
	createService,
	updateService,
	getServiceById,
	getAllServices,
	deleteService
};