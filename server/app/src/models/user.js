class User {
	constructor({ id, email, password_hash, first_name, last_name, phone, role_id }) {
		this.id = id;
		this.email = email;
		this.password_hash = password_hash;
		this.first_name = first_name;
		this.last_name = last_name;
		this.phone = phone;
		this.role_id = role_id;
	}
}
