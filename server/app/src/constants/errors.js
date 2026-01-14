// constants/errors.js
class AppError extends Error {
	constructor(message, status) {
		super(message);
		this.status = status;
	}
}
class BadRequest extends AppError { constructor(msg) { super(msg, 400); } }
class Unauthorized extends AppError { constructor(msg) { super(msg, 401); } }
class Forbidden extends AppError { constructor(msg) { super(msg, 403); } }
class NotFound extends AppError { constructor(msg) { super(msg, 404); } }
class Conflict extends AppError { constructor(msg) { super(msg, 409); } }

module.exports = { AppError, BadRequest, Unauthorized, Forbidden, NotFound, Conflict };
