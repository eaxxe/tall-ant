const serviceService = require('../services/service.service');
const HTTP = require('../constants/http_status');

async function getAll(req, res) {
	const services = await serviceService.getAllServices();
	res.json(services);
}

async function getById(req, res) {
	const service = await serviceService.getServiceById(req.params.id);
	if (!service) return res.status(HTTP.NOT_FOUND_404).json({ error: 'Service not found' });
	res.json(service);
}

async function create(req, res) {
	try {
		const service = await serviceService.createService(req.body);
		res.status(HTTP.CREATED_201).json(service);
	} catch (err) {
		res.status(HTTP.BAD_REQUEST_400).json({ error: err.message });
	}
}

async function update(req, res) {
	try {
		const service = await serviceService.updateService(req.params.id, req.body);
		res.json(service);
	} catch (err) {
		res.status(HTTP.BAD_REQUEST_400).json({ error: err.message });
	}
}

async function remove(req, res) {
	await serviceService.deleteService(req.params.id);
	res.status(HTTP.NO_CONTENT_204).send();
}

module.exports = { getAll, getById, create, update, remove };
