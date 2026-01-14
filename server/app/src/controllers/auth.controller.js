const authService = require('../services/auth.service');
const HTTP = require('../constants/http_status');

async function register(req, res) {
	try {
		const user = await authService.register(req.body);
		res.status(HTTP.CREATED_201).json({ message: 'User registered successfully', user });
	} catch (err) {
		res.status(err.status || HTTP.INTERNAL_SERVER_ERROR_500).json({ error: err.message });
	}
}

async function login(req, res) {
	try {
		const { email, password } = req.body;
		const tokens = await authService.login(email, password);
		res.status(HTTP.OK_200).json(tokens);
	} catch (err) {
		res.status(err.status || HTTP.INTERNAL_SERVER_ERROR_500).json({ error: err.message });
	}
}

async function logout(req, res) {
	try {
		await authService.logout(req.user);
		res.status(HTTP.OK_200).json({ message: 'Logged out successfully' });
	} catch (err) {
		res.status(err.status || HTTP.INTERNAL_SERVER_ERROR_500).json({ error: err.message });
	}
}

async function refresh(req, res) {
	try {
		const newToken = await authService.refresh(req.body.refreshToken);
		res.status(HTTP.OK_200).json({ token: newToken });
	} catch (err) {
		res.status(err.status || HTTP.INTERNAL_SERVER_ERROR_500).json({ error: err.message });
	}
}

module.exports = { register, login, logout, refresh };
