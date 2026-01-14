const poolPromise = require('../db/connection');
const Brand = require('../models/Brand');

async function getAll() {
	const pool = await poolPromise;
	const result = await pool.request().query('SELECT * FROM brands');
	return result.recordset.map(row => new Brand(row));
}

async function getById(id) {
	const pool = await poolPromise;
	const result = await pool.request()
		.input('id', id)
		.query('SELECT * FROM brands WHERE id = @id');
	return result.recordset[0] ? new Brand(result.recordset[0]) : null;
}

async function getBySlug(slug) {
	const pool = await poolPromise;
	const result = await pool.request()
		.input('slug', slug)
		.query('SELECT * FROM brands WHERE slug = @slug');

	return result.recordset[0] ? new Brand(result.recordset[0]) : null;
}

async function create(data) {
	const pool = await poolPromise;
	const result = await pool.request()
		.input('name', data.name)
		.input('slug', data.slug)
		.input('country', data.country)
		.input('media_url', data.media_url)
		.query(`
      INSERT INTO brands (name, slug, country, media_url, created_at)
      VALUES (@name, @slug, @country, @media_url, GETUTCDATE());
      SELECT SCOPE_IDENTITY() AS id;
    `);
	return new Brand(result.recordset[0]);
}

async function update(id, data) {
	const pool = await poolPromise;
	await pool.request()
		.input('id', id)
		.input('name', data.name)
		.input('slug', data.slug)
		.input('country', data.country)
		.input('media_url', data.media_url)
		.query(`
      UPDATE brands
      SET name=@name, slug=@slug, country=@country, media_url=@media_url
      WHERE id=@id
    `);
	return getById(id);
}

async function remove(id) {
	const pool = await poolPromise;
	await pool.request()
		.input('id', id)
		.query('DELETE FROM brands WHERE id=@id');
}

module.exports = { getAll, getById, create, update, remove, getBySlug };