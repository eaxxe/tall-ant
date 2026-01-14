const orderService = require('../services/order.service');
const HTTP = require('../constants/http_status');

async function getAll(req, res) {
	try {
		const orders = await orderService.listOrders();
		res.status(HTTP.OK_200).json(orders);
	} catch (err) {
		console.error(err);
		res.status(HTTP.INTERNAL_SERVER_ERROR_500).json({ error: 'Failed to fetch orders' });
	}
}

async function getById(req, res) {
	try {
		const order = await orderService.getOrder(req.params.id);
		res.status(HTTP.OK_200).json(order);
	} catch (err) {
		if (err.message.includes('not found')) {
			return res.status(HTTP.NOT_FOUND_404).json({ error: err.message });
		}
		console.error(err);
		res.status(HTTP.INTERNAL_SERVER_ERROR_500).json({ error: 'Failed to fetch order' });
	}
}

async function create(req, res) {
	try {
		// Ожидаем в body: { user_id: 1, model_id: 5, service_ids: [1, 2] }
		// Если user_id берется из токена авторизации, замените req.body.user_id на req.user.id
		const order = await orderService.createOrder(req.body);
		res.status(HTTP.CREATED_201).json(order);
	} catch (err) {
		if (err.message.includes('required') || err.message.includes('found')) {
			res.status(HTTP.BAD_REQUEST_400).json({ error: err.message });
		} else {
			console.error(err);
			res.status(HTTP.INTERNAL_SERVER_ERROR_500).json({ error: 'Failed to create order' });
		}
	}
}

async function updateStatus(req, res) {
	try {
		const { status } = req.body;
		const order = await orderService.updateOrderStatus(req.params.id, status);
		res.status(HTTP.OK_200).json(order);
	} catch (err) {
		if (err.message.includes('not found')) {
			res.status(HTTP.NOT_FOUND_404).json({ error: err.message });
		} else if (err.message.includes('Invalid status')) {
			res.status(HTTP.BAD_REQUEST_400).json({ error: err.message });
		} else {
			console.error(err);
			res.status(HTTP.INTERNAL_SERVER_ERROR_500).json({ error: 'Failed to update order status' });
		}
	}
}

async function remove(req, res) {
	try {
		await orderService.deleteOrder(req.params.id);
		res.status(HTTP.OK_200).json({ message: 'Order deleted' });
	} catch (err) {
		if (err.message.includes('not found')) {
			res.status(HTTP.NOT_FOUND_404).json({ error: err.message });
		} else {
			console.error(err);
			res.status(HTTP.INTERNAL_SERVER_ERROR_500).json({ error: 'Failed to delete order' });
		}
	}
}

module.exports = { getAll, getById, create, updateStatus, remove };