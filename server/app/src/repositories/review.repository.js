const poolPromise = require('../db/connection');
const Review = require('../models/review');

async function getAll() {
	const pool = await poolPromise;
	const result = await pool.request().query(`
    SELECT id, users_id, rating, comment
    FROM reviews
    ORDER BY id
  `);
	return result.recordset.map(row => new Review(row));
}

async function getById(id) {
	const pool = await poolPromise;
	const result = await pool.request()
		.input('id', id)
		.query(`
      SELECT id, users_id, rating, comment
      FROM reviews
      WHERE id = @id
    `);
	return result.recordset[0] ? new Review(result.recordset[0]) : null;
}

async function create(data) {
	const pool = await poolPromise;
	const result = await pool.request()
		.input('users_id', data.users_id)
		.input('rating', data.rating)
		.input('comment', data.comment)
		.query(`
      INSERT INTO reviews (users_id, rating, comment)
      VALUES (@users_id, @rating, @comment);
      SELECT SCOPE_IDENTITY() AS id;
    `);
	return new Review({ id: result.recordset[0].id, ...data });
}

async function update(id, data) {
	const pool = await poolPromise;
	await pool.request()
		.input('id', id)
		.input('users_id', data.users_id)
		.input('rating', data.rating)
		.input('comment', data.comment)
		.query(`
      UPDATE reviews
      SET users_id = @users_id,
          rating = @rating,
          comment = @comment
      WHERE id = @id
    `);
	return getById(id);
}

async function remove(id) {
	const pool = await poolPromise;
	await pool.request()
		.input('id', id)
		.query(`DELETE FROM reviews WHERE id = @id`);
}

module.exports = { getAll, getById, create, update, remove };
