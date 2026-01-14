const jwt = require('jsonwebtoken');
const HTTP = require('../constants/http_status');

function authenticateToken(req, res, next) {
	const authHeader = req.headers['authorization'];
	const token = authHeader && authHeader.split(' ')[1];
	if (!token) return res.status(HTTP.UNAUTHORIZED_401).json({ error: 'Token required' });

	jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
		if (err) return res.status(HTTP.FORBIDDEN_403).json({ error: 'Invalid or expired token' });
		req.user = user;
		next();
	});
}

module.exports = { authenticateToken };
