const brandService = require('../services/brand.service');
const HTTP = require('../constants/http_status');
const path = require('path');

async function getAll(req, res) {
	try {
		const brands = await brandService.listBrands();
		res.status(HTTP.OK_200).json(brands);
	} catch (err) {
		console.error(err);
		res.status(HTTP.INTERNAL_SERVER_ERROR_500).json({ error: 'Failed to fetch brands' });
	}
}

async function getById(req, res) {
	try {
		const brand = await brandService.getBrand(req.params.id);
		if (!brand) {
			return res.status(HTTP.NOT_FOUND_404).json({ error: 'Brand not found' });
		}
		res.status(HTTP.OK_200).json(brand);
	} catch (err) {
		console.error(err);
		res.status(HTTP.INTERNAL_SERVER_ERROR_500).json({ error: 'Failed to fetch brand' });
	}
}

async function create(req, res) {
	try {
		const data = req.body;

		if (req.file) {
			data.media_url = `imgs/${req.file.filename}`;
		}

		const brand = await brandService.createBrand(data);
		res.status(HTTP.CREATED_201).json(brand);
	} catch (err) {
		if (err.message.includes('required') || err.message.includes('too long') || err.message.includes('Slug')) {
			res.status(HTTP.BAD_REQUEST_400).json({ error: err.message });
		} else {
			console.error(err);
			res.status(HTTP.INTERNAL_SERVER_ERROR_500).json({ error: 'Failed to create brand' });
		}
	}
}

async function update(req, res) {
	try {
		const brand = await brandService.updateBrand(req.params.id, req.body);
		res.status(HTTP.OK_200).json(brand);
	} catch (err) {
		if (err.message.includes('not found')) {
			res.status(HTTP.NOT_FOUND_404).json({ error: err.message });
		} else if (err.message.includes('required') || err.message.includes('too long') || err.message.includes('Slug')) {
			res.status(HTTP.BAD_REQUEST_400).json({ error: err.message });
		} else {
			console.error(err);
			res.status(HTTP.INTERNAL_SERVER_ERROR_500).json({ error: 'Failed to update brand' });
		}
	}
}

async function remove(req, res) {
	try {
		await brandService.deleteBrand(req.params.id);
		res.status(HTTP.OK_200).json({ message: 'Brand deleted' });
	} catch (err) {
		if (err.message.includes('not found')) {
			res.status(HTTP.NOT_FOUND_404).json({ error: err.message });
		} else {
			console.error(err);
			res.status(HTTP.INTERNAL_SERVER_ERROR_500).json({ error: 'Failed to delete brand' });
		}
	}
}

module.exports = { getAll, getById, create, update, remove };