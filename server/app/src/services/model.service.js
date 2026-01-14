const modelRepo = require('../repositories/model.repository');
const brandRepo = require('../repositories/brand.repository');

async function listModels() {
	return await modelRepo.getAll();
}

async function getModel(id) {
	const model = await modelRepo.getById(id);
	if (!model) {
		throw new Error(`Model with id=${id} not found`);
	}
	return model;
}

async function createModel(data) {
	await validateModelData(data);
	return await modelRepo.create(data);
}

async function updateModel(id, data) {
	await getModel(id);
	await validateModelData(data);
	return await modelRepo.update(id, data);
}

async function deleteModel(id) {
	const model = await modelRepo.getById(id);
	if (!model) {
		throw new Error(`Model with id=${id} not found`);
	}
	return await modelRepo.remove(id);
}

async function validateModelData(data) {
	if (!data.name || !data.brand_id || !data.year_from) {
		throw new Error('Name, brand_id and year_from are required');
	}
	if (isNaN(Date.parse(data.year_from))) {
		throw new Error('year_from must be a valid date');
	}
	if (data.name.length > 100) {
		throw new Error('Name too long');
	}
	const brand = await brandRepo.getById(data.brand_id);
	if (!brand) {
		throw new Error(`Brand with id=${data.brand_id} not found`);
	}
}

module.exports = { listModels, getModel, createModel, updateModel, deleteModel };