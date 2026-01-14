const express = require('express');
const upload = require('../middlewares/upload.middleware');
const router = express.Router();
const brandController = require('../controllers/brand.controller');

router.get('/', brandController.getAll);
router.get('/:id', brandController.getById);
router.post('/', upload.single('photo'), brandController.create);
router.put('/:id', brandController.update);
router.delete('/:id', brandController.remove);

module.exports = router;
