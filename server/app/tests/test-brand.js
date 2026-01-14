require('dotenv').config();
const brandRepo = require('../src/repositories/brand.repository');

async function run() {
	try {
		const newBrand = await brandRepo.create({
			name: 'ssss',
			slug: 'ssss',
			country: 'Japan',
			media_url: 'http://example.com/toyota-logo.png'
		});

		console.log('Brand created:', newBrand);
	} catch (err) {
		console.error('Error creating brand:', err);
	}
}

run();
