const reviewService = require('../services/review.service');
const HTTP = require('../constants/http_status');

async function getAll(req, res) {
	const reviews = await reviewService.getAllReviews();
	res.json(reviews);
}

async function getById(req, res) {
	try {
		const review = await reviewService.getReviewById(req.params.id);
		res.json(review);
	} catch (err) {
		res.status(HTTP.NOT_FOUND_404).json({ error: err.message });
	}
}

async function create(req, res) {
	try {
		const review = await reviewService.createReview(req.body);
		res.status(HTTP.CREATED_201).json(review);
	} catch (err) {
		res.status(HTTP.BAD_REQUEST_400).json({ error: err.message });
	}
}

async function update(req, res) {
	try {
		const review = await reviewService.updateReview(req.params.id, req.body);
		res.json(review);
	} catch (err) {
		res.status(HTTP.BAD_REQUEST_400).json({ error: err.message });
	}
}

async function remove(req, res) {
	try {
		await reviewService.deleteReview(req.params.id);
		res.status(HTTP.NO_CONTENT_204).send();
	} catch (err) {
		res.status(HTTP.NOT_FOUND_404).json({ error: err.message });
	}
}

module.exports = { getAll, getById, create, update, remove };
