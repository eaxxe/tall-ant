const orderRepo = require('../repositories/order.repository');
const poolPromise = require('../db/connection'); // Нужно для проверки цен услуг

async function listOrders() {
	return await orderRepo.getAll();
}

async function getOrder(id) {
	const order = await orderRepo.getById(id);
	if (!order) {
		throw new Error(`Order with id=${id} not found`);
	}
	return order;
}

// data ожидает: { user_id, model_id, service_ids: [1, 2, 5] }
async function createOrder(data) {
	if (!data.user_id || !data.model_id || !data.service_ids || data.service_ids.length === 0) {
		throw new Error('User, model and at least one service are required');
	}

	// Логика: Нам нужно получить актуальные цены услуг из БД, чтобы посчитать сумму
	const pool = await poolPromise;
	// Превращаем массив ID [1, 2] в строку "1,2" для запроса (или делаем цикл)
	// Для простоты сделаем цикл или запрос с IN, если mssql позволяет передать TVP, но тут проще так:

	let totalPrice = 0;
	const itemsToSave = [];

	for (const serviceId of data.service_ids) {
		const result = await pool.request()
			.input('id', serviceId)
			.query('SELECT base_price FROM services WHERE id = @id');

		if (result.recordset.length === 0) {
			throw new Error(`Service with id=${serviceId} not found`);
		}

		const price = result.recordset[0].base_price;
		totalPrice += price;

		itemsToSave.push({
			service_id: serviceId,
			price: price
		});
	}

	// Вызываем репозиторий с уже посчитанной суммой и готовым массивом услуг с ценами
	return await orderRepo.create(data.user_id, data.model_id, totalPrice, itemsToSave);
}

async function updateOrderStatus(id, status) {
	const validStatuses = ['Pending', 'Confirmed', 'In Progress', 'Completed', 'Cancelled'];
	if (!validStatuses.includes(status)) {
		throw new Error('Invalid status');
	}

	const order = await orderRepo.getById(id);
	if (!order) {
		throw new Error(`Order with id=${id} not found`);
	}

	return await orderRepo.updateStatus(id, status);
}

async function deleteOrder(id) {
	const order = await orderRepo.getById(id);
	if (!order) {
		throw new Error(`Order with id=${id} not found`);
	}
	return await orderRepo.remove(id);
}

module.exports = { listOrders, getOrder, createOrder, updateOrderStatus, deleteOrder };