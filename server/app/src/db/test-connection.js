require('dotenv').config();
const poolPromise = require('./connection');

poolPromise.then(pool => {
	console.log('✅ Test: Connection successful');
	return pool.request().query('SELECT 1 AS test');
}).then(result => {
	console.log('DB responded:', result.recordset);
}).catch(err => {
	console.error('❌ Test: Connection failed', err);
});
