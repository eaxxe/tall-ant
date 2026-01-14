const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const authRepo = require('../repositories/auth.repository');
const { BadRequest, Unauthorized, NotFound, Conflict } = require('../constants/errors');

function generateAccessToken(user) {
	return jwt.sign(
		{ id: user.id, role: user.role_id },
		process.env.JWT_SECRET,
		{ expiresIn: '15m' }
	);
}

function generateRefreshToken(user) {
	return jwt.sign(
		{ id: user.id },
		process.env.JWT_REFRESH_SECRET,
		{ expiresIn: '7d' }
	);
}

async function register(data) {
	if (!data.email || !data.password) {
		throw new BadRequest('Email and password are required');
	}

	const existing = await authRepo.getUserByEmail(data.email);
	if (existing) {
		throw new Conflict('User already exists');
	}

	const hashedPassword = await bcrypt.hash(data.password, 10);

	const user = await authRepo.createUser({
		email: data.email,
		password_hash: hashedPassword,
		role_id: data.role_id || 1,
		first_name: data.first_name || null,
		last_name: data.last_name || null,
		phone: data.phone || null
	});

	return user;
}

async function login(email, password) {
	const user = await authRepo.getUserByEmail(email);
	if (!user) throw new NotFound('User not found');

	const valid = await bcrypt.compare(password, user.password_hash);
	if (!valid) throw new Unauthorized('Invalid credentials');

	const accessToken = generateAccessToken(user);
	const refreshToken = generateRefreshToken(user);

	await authRepo.saveRefreshToken(user.id, refreshToken);

	return { accessToken, refreshToken };
}

async function logout(user) {
	await authRepo.deleteRefreshTokens(user.id);
}

async function refresh(refreshToken) {
	if (!refreshToken) throw new BadRequest('Refresh token required');

	const stored = await authRepo.getRefreshToken(refreshToken);
	if (!stored) throw new Unauthorized('Invalid refresh token');

	return new Promise((resolve, reject) => {
		jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET, (err, user) => {
			if (err) return reject(new Unauthorized('Refresh token expired'));
			const newAccessToken = generateAccessToken(user);
			resolve(newAccessToken);
		});
	});
}

module.exports = { register, login, logout, refresh };
