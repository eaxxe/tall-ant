const poolPromise = require('../db/connection');
const Model = require('../models/model');

async function getAll() {
	const pool = await poolPromise;
	const result = await pool.request().query('SELECT * FROM models');
	return result.recordset.map(row => new Model(row));
}

async function getById(id) {
	const pool = await poolPromise;
	const result = await pool.request()
		.input('id', id)
		.query('SELECT * FROM models WHERE id = @id');
	return result.recordset[0] ? new Model(result.recordset[0]) : null;
}

async function create(data) {
	const pool = await poolPromise;
	const result = await pool.request()
		.input('brand_id', data.brand_id)
		.input('name', data.name)
		.input('year_from', data.year_from)
		.query(`
      INSERT INTO models (brand_id, name, year_from)
      VALUES (@brand_id, @name, @year_from);
      SELECT SCOPE_IDENTITY() AS id;
    `);
	return new Model({ ...data, id: result.recordset[0].id });
}

async function update(id, data) {
	const pool = await poolPromise;
	await pool.request()
		.input('brand_id', data.brand_id)
		.input('name', data.name)
		.input('year_from', data.year_from)
		.query(`
      UPDATE models
      SET brand_id=@brand_id, name=@name, year_from=@year_from
      WHERE id=@id
    `);
	return getById(id);
}

async function remove(id) {
	const pool = await poolPromise;
	await pool.request()
		.input('id', id)
		.query('DELETE FROM models WHERE id=@id');
}

module.exports = { getAll, getById, create, update, remove };
