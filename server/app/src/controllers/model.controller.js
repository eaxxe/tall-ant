const modelServices = require('../services/model.service');
const HTTP = require('../constants/http_status');

async function getAll(req, res) {
	try {
		const models = await modelServices.listModels();
		res.status(HTTP.OK_200).json(models);
	} catch (err) {
		console.error(err);
		res.status(HTTP.INTERNAL_SERVER_ERROR_500).json({ error: 'Failed to fetch models' });
	}
}

async function getById(req, res) {
	try {
		const model = await modelServices.getModel(req.params.id);
		res.status(HTTP.OK_200).json(model);
	} catch (err) {
		if (err.message.includes('not found')) {
			res.status(HTTP.NOT_FOUND_404).json({ error: err.message });
		} else {
			console.error(err);
			res.status(HTTP.INTERNAL_SERVER_ERROR_500).json({ error: 'Failed to fetch model' });
		}
	}
}

async function create(req, res) {
	try {
		const model = await modelServices.createModel(req.body);
		res.status(HTTP.CREATED_201).json(model);
	} catch (err) {
		if (err.message.includes('required') || err.message.includes('too long') || err.message.includes('valid date')) {
			res.status(HTTP.BAD_REQUEST_400).json({ error: err.message });
		} else if (err.message.includes('Brand with id')) {
			res.status(HTTP.NOT_FOUND_404).json({ error: err.message });
		} else {
			console.error(err);
			res.status(HTTP.INTERNAL_SERVER_ERROR_500).json({ error: 'Failed to create model' });
		}
	}
}

async function update(req, res) {
	try {
		const model = await modelServices.updateModel(req.params.id, req.body);
		res.status(HTTP.OK_200).json(model);
	} catch (err) {
		if (err.message.includes('not found')) {
			res.status(HTTP.NOT_FOUND_404).json({ error: err.message });
		} else if (err.message.includes('required') || err.message.includes('too long') || err.message.includes('valid date')) {
			res.status(HTTP.BAD_REQUEST_400).json({ error: err.message });
		} else {
			console.error(err);
			res.status(HTTP.INTERNAL_SERVER_ERROR_500).json({ error: 'Failed to update model' });
		}
	}
}

async function remove(req, res) {
	try {
		await modelServices.deleteModel(req.params.id);
		res.status(HTTP.OK_200).json({ message: 'Model deleted' });
	} catch (err) {
		if (err.message.includes('not found')) {
			res.status(HTTP.NOT_FOUND_404).json({ error: err.message });
		} else {
			console.error(err);
			res.status(HTTP.INTERNAL_SERVER_ERROR_500).json({ error: 'Failed to delete model' });
		}
	}
}

module.exports = { getAll, getById, create, update, remove };