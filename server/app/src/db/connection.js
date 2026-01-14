const sql = require('mssql');
require('dotenv').config();

const pool = new sql.ConnectionPool({
	user: process.env.DB_USER,
	password: process.env.DB_PASS,
	server: process.env.DB_HOST,
	database: process.env.DB_NAME,
	options: { encrypt: true, trustServerCertificate: true }
});

const poolPromise = pool.connect();
module.exports = poolPromise;
