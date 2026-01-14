const brandRepo = require('../repositories/brand.repository');

async function listBrands() {
	return await brandRepo.getAll();
}

async function getBrand(id) {
	const brand = await brandRepo.getById(id);
	if (!brand) {
		throw new Error(`Brand with id=${id} not found`);
	}
	return await brandRepo.getById(id);
}

async function createBrand(data) {
	if (!data.name || !data.slug || !data.country) {
		throw new Error('Name, slug and country are required');
	}

	if (data.name.length > 100) throw new Error('Name too long');
	if (data.slug.length > 50) throw new Error('Slug too long');
	if (data.country.length > 100) throw new Error('Country too long');

	if (!/^[a-z0-9-]+$/.test(data.slug)) {
		throw new Error('Slug must contain only lowercase letters, numbers or dashes');
	}

	const existing = await brandRepo.getBySlug(data.slug);
	if (existing) {
		throw new Error(`Brand with slug "${data.slug}" already exists`);
	}

	return await brandRepo.create(data);
}

async function updateBrand(id, data) {
	const brand = await brandRepo.getById(id);
	if (!brand) {
		throw new Error(`Brand with id=${id} not found`);
	}

	if (!data.name || !data.slug || !data.country) {
		throw new Error('Name, slug and country are required');
	}

	const existing = await brandRepo.getBySlug(data.slug);
	if (existing && existing.id !== id) {
		throw new Error(`Slug "${data.slug}" already exists`);
	}

	return await brandRepo.update(id, data);
}

async function deleteBrand(id) {
	const brand = await brandRepo.getById(id);
	if (!brand) {
		throw new Error(`Brand with id=${id} not found`);
	}
	return await brandRepo.remove(id);
}

module.exports = { listBrands, getBrand, createBrand, updateBrand, deleteBrand };