const reviewRepo = require('../repositories/review.repository');

async function createReview(data) {
	await validateReviewData(data);
	return await reviewRepo.create(data);
}

async function updateReview(id, data) {
	await getReviewById(id);
	await validateReviewData(data);
	return await reviewRepo.update(id, data);
}

async function getReviewById(id) {
	const review = await reviewRepo.getById(id);
	if (!review) throw new Error(`Review with id=${id} not found`);
	return review;
}

async function getAllReviews() {
	return await reviewRepo.getAll();
}

async function deleteReview(id) {
	await getReviewById(id);
	return await reviewRepo.remove(id);
}

async function validateReviewData(data) {
	if (!data.users_id) throw new Error('users_id is required');
	if (!Number.isInteger(data.users_id) || data.users_id <= 0) {
		throw new Error('users_id must be a positive integer');
	}

	if (data.rating === undefined || data.rating === null) {
		throw new Error('rating is required');
	}
	if (!Number.isInteger(data.rating) || data.rating < 1 || data.rating > 5) {
		throw new Error('rating must be an integer between 1 and 5');
	}

	if (data.comment && data.comment.length > 2000) {
		throw new Error('comment too long');
	}

	return data;
}

module.exports = {
	createReview,
	updateReview,
	getReviewById,
	getAllReviews,
	deleteReview
};
