const multer = require('multer');
const path = require('path');
const fs = require('fs');

const uploadPath = path.join(__dirname, '../../imgs');
if (!fs.existsSync(uploadPath)) {
	fs.mkdirSync(uploadPath);
}

const storage = multer.diskStorage({
	destination: (req, file, cb) => {
		cb(null, uploadPath);
	},
	filename: (req, file, cb) => {
		const ext = path.extname(file.originalname);
		const base = (req.body?.slug && /^[a-z0-9-]+$/.test(req.body.slug))
			? req.body.slug
			: `file-${Date.now()}-${Math.round(Math.random() * 1e9)}`;
		cb(null, `${base}${ext}`);
	}
});

const upload = multer({ storage });
module.exports = upload;
