class Order {
	constructor({ id, user_id, model_id, status, total_price, created_at, completed_at, items = [] }) {
		this.id = id;
		this.user_id = user_id;
		this.model_id = model_id;
		this.status = status;
		this.total_price = total_price;
		this.created_at = created_at;
		this.completed_at = completed_at;
		this.items = items; // Массив услуг в заказе
	}
}

module.exports = Order;