const express = require('express');
const router = express.Router();
const orderController = require('../controllers/order.controller');

// Здесь можно добавить middleware для проверки авторизации, например checkAuth
router.get('/', orderController.getAll);
router.get('/:id', orderController.getById);
router.post('/', orderController.create);
router.put('/:id/status', orderController.updateStatus); // Специальный роут для смены статуса
router.delete('/:id', orderController.remove);

module.exports = router;