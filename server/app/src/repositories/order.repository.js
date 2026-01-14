const poolPromise = require('../db/connection');
const sql = require('mssql');
const Order = require('../models/order');

// Получить все заказы (краткая инфо)
async function getAll() {
	const pool = await poolPromise;
	const result = await pool.request().query(`
    SELECT o.*, m.name as model_name, b.name as brand_name, u.email as user_email
    FROM orders o
    JOIN models m ON o.model_id = m.id
    JOIN brands b ON m.brand_id = b.id
    JOIN users u ON o.user_id = u.id
    ORDER BY o.created_at DESC
  `);
	return result.recordset;
}

// Получить заказ по ID вместе с услугами
async function getById(id) {
	const pool = await poolPromise;

	// 1. Получаем сам заказ
	const orderResult = await pool.request()
		.input('id', id)
		.query(`
      SELECT o.*, m.name as model_name, b.name as brand_name
      FROM orders o
      JOIN models m ON o.model_id = m.id
      JOIN brands b ON m.brand_id = b.id
      WHERE o.id = @id
    `);

	const orderData = orderResult.recordset[0];
	if (!orderData) return null;

	// 2. Получаем список услуг для этого заказа
	const itemsResult = await pool.request()
		.input('order_id', id)
		.query(`
      SELECT oi.*, s.name as service_name 
      FROM order_items oi
      JOIN services s ON oi.service_id = s.id
      WHERE oi.order_id = @order_id
    `);

	orderData.items = itemsResult.recordset;
	return new Order(orderData);
}

// Создание заказа с транзакцией
async function create(userId, modelId, totalPrice, serviceItems) {
	const pool = await poolPromise;
	const transaction = new sql.Transaction(pool);

	try {
		await transaction.begin();

		// 1. Создаем сам заказ (Header)
		const orderRequest = new sql.Request(transaction);
		const orderResult = await orderRequest
			.input('user_id', userId)
			.input('model_id', modelId)
			.input('total_price', totalPrice)
			.query(`
        INSERT INTO orders (user_id, model_id, total_price, status)
        VALUES (@user_id, @model_id, @total_price, 'Pending');
        SELECT SCOPE_IDENTITY() AS id;
      `);

		const newOrderId = orderResult.recordset[0].id;

		// 2. Добавляем услуги (Items)
		for (const item of serviceItems) {
			const itemRequest = new sql.Request(transaction);
			await itemRequest
				.input('order_id', newOrderId)
				.input('service_id', item.service_id) // ID услуги
				.input('price', item.price)           // Цена на момент заказа
				.query(`
          INSERT INTO order_items (order_id, service_id, price)
          VALUES (@order_id, @service_id, @price)
        `);
		}

		await transaction.commit();
		return getById(newOrderId); // Возвращаем полный созданный объект

	} catch (err) {
		await transaction.rollback();
		throw err;
	}
}

// Обновление статуса
async function updateStatus(id, status) {
	const pool = await poolPromise;
	await pool.request()
		.input('id', id)
		.input('status', status)
		.query(`
      UPDATE orders 
      SET status = @status, 
          completed_at = CASE WHEN @status = 'Completed' THEN GETUTCDATE() ELSE completed_at END
      WHERE id = @id
    `);
	return getById(id);
}

async function remove(id) {
	const pool = await poolPromise;
	await pool.request()
		.input('id', id)
		.query('DELETE FROM orders WHERE id=@id');
}

module.exports = { getAll, getById, create, updateStatus, remove };