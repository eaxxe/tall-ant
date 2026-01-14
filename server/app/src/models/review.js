class Review {
	constructor({ id, users_id, rating, comment }) {
		this.id = id;
		this.users_id = users_id;
		this.rating = rating;
		this.comment = comment;
	}
}
module.exports = Review;
