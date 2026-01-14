const poolPromise = require('../db/connection');

async function getUserById(id) {
	const pool = await poolPromise;
	const result = await pool.request()
		.input('id', id)
		.query('SELECT * FROM users WHERE id = @id');
	return result.recordset[0] || null;
}

async function getUserByEmail(email) {
	const pool = await poolPromise;
	const result = await pool.request()
		.input('email', email)
		.query('SELECT * FROM users WHERE email = @email');
	return result.recordset[0] || null;
}


async function createUser(data) {
	const pool = await poolPromise;
	const result = await pool.request()
		.input('email', data.email)
		.input('password_hash', data.password_hash)
		.input('role_id', data.role_id)
		.input('first_name', data.first_name || null)
		.input('last_name', data.last_name || null)
		.input('phone', data.phone || null)
		.query(`
      INSERT INTO users (email, password_hash, role_id, first_name, last_name, phone)
      VALUES (@email, @password_hash, @role_id, @first_name, @last_name, @phone);
      SELECT SCOPE_IDENTITY() AS id;
    `);

	return {
		id: result.recordset[0].id,
		email: data.email,
		role_id: data.role_id,
		first_name: data.first_name || null,
		last_name: data.last_name || null,
		phone: data.phone || null
	};
}

async function saveRefreshToken(userId, token) {
	const pool = await poolPromise;
	await pool.request()
		.input('userId', userId)
		.input('token', token)
		.query(`
      INSERT INTO refresh_tokens (user_id, token)
      VALUES (@userId, @token)
    `);
}

async function getRefreshToken(token) {
	const pool = await poolPromise;
	const result = await pool.request()
		.input('token', token)
		.query('SELECT * FROM refresh_tokens WHERE token = @token');
	return result.recordset[0] || null;
}

async function deleteRefreshTokens(userId) {
	const pool = await poolPromise;
	await pool.request()
		.input('userId', userId)
		.query('DELETE FROM refresh_tokens WHERE user_id = @userId');
}

module.exports = {
	getUserByEmail,
	getUserById,
	createUser,
	saveRefreshToken,
	getRefreshToken,
	deleteRefreshTokens
};
