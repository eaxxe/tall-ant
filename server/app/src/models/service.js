class Service {
	constructor({ id, name, description, base_price, duration_min }) {
		this.id = id;
		this.name = name;
		this.description = description;
		this.base_price = base_price;
		this.duration_min = duration_min;
	}
}
module.exports = Service;
