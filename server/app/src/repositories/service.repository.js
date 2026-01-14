const poolPromise = require('../db/connection');
const Service = require('../models/service');

async function getAll() {
	const pool = await poolPromise;
	const result = await pool.request().query(`
    SELECT id, name, description, base_price, duration_min
    FROM services
    ORDER BY id
  `);
	return result.recordset.map(row => new Service(row));
}

async function getById(id) {
	const pool = await poolPromise;
	const result = await pool.request()
		.input('id', id)
		.query(`
      SELECT id, name, description, base_price, duration_min
      FROM services
      WHERE id = @id
    `);
	return result.recordset[0] ? new Service(result.recordset[0]) : null;
}

async function create(data) {
	const pool = await poolPromise;
	const result = await pool.request()
		.input('name', data.name)
		.input('description', data.description)
		.input('base_price', data.base_price)
		.input('duration_min', data.duration_min)
		.query(`
      INSERT INTO services (name, description, base_price, duration_min)
      VALUES (@name, @description, @base_price, @duration_min);
      SELECT SCOPE_IDENTITY() AS id;
    `);
	return new Service({ id: result.recordset[0].id, ...data });
}

async function update(id, data) {
	const pool = await poolPromise;
	await pool.request()
		.input('id', id)
		.input('name', data.name)
		.input('description', data.description)
		.input('base_price', data.base_price)
		.input('duration_min', data.duration_min)
		.query(`
      UPDATE services
      SET name = @name,
          description = @description,
          base_price = @base_price,
          duration_min = @duration_min
      WHERE id = @id
    `);
	return getById(id);
}

async function remove(id) {
	const pool = await poolPromise;
	await pool.request()
		.input('id', id)
		.query(`DELETE FROM services WHERE id = @id`);
}

module.exports = { getAll, getById, create, update, remove };
