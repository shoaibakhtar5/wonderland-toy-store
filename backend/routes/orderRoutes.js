const express = require('express');
const router = express.Router();
const OrderController = require('../controllers/orderController');
const { authenticateToken } = require('../middleware/authMiddleware');

// Place Order (Protected)
router.post('/', authenticateToken, OrderController.createOrder);
router.get('/my', authenticateToken, OrderController.getMyOrders);

module.exports = router;
