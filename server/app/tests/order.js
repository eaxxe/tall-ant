require('dotenv').config();
const orderRepo = require('../src/repositories/order.repository');
const poolPromise = require('../src/db/connection');

async function run() {
	console.log('--- Начинаем тест заказов ---');
	let testOrderId = null;

	try {
		// 1. Подготовка данных
		// ВАЖНО: Убедись, что user_id=1 и model_id=1 существуют в твоей базе!
		const userId = 1;
		const modelId = 1;
		const totalAmount = 5500.00;
		const services = [
			{ service_id: 1, price: 5000.00 },
			{ service_id: 2, price: 500.00 }
		];

		// 2. Тест: Создание заказа
		console.log('Создание заказа...');
		const newOrder = await orderRepo.create(userId, modelId, totalAmount, services);
		testOrderId = newOrder.id;
		console.log('✅ Заказ успешно создан! ID:', testOrderId);
		console.log('Детали заказа:', JSON.stringify(newOrder, null, 2));

		// 3. Тест: Получение по ID
		console.log('\nПроверка получения заказа по ID...');
		const foundOrder = await orderRepo.getById(testOrderId);
		if (foundOrder && foundOrder.items.length > 0) {
			console.log('✅ Заказ найден, услуги подгружены.');
		} else {
			throw new Error('❌ Ошибка: Заказ найден, но услуги отсутствуют!');
		}

		// 4. Тест: Обновление статуса
		console.log('\nОбновление статуса на "Completed"...');
		const updatedOrder = await orderRepo.updateStatus(testOrderId, 'Completed');
		console.log('✅ Статус обновлен:', updatedOrder.status, '| Дата завершения:', updatedOrder.completed_at);

	} catch (err) {
		console.error('❌ ТЕСТ ПРОВАЛЕН:', err.message);
	} finally {
		// 5. Очистка (чтобы не засорять базу при каждом запуске)
		if (testOrderId) {
			try {
				console.log('\nУдаление тестового заказа...');
				await orderRepo.remove(testOrderId);
				console.log('✅ Тестовые данные удалены.');
			} catch (delErr) {
				console.error('Ошибка при удалении:', delErr.message);
			}
		}

		// Закрываем соединение с БД, чтобы скрипт завершился
		const pool = await poolPromise;
		await pool.close();
		console.log('\n--- Тест завершен ---');
	}
}

run();