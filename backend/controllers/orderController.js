const OrderService = require('../services/orderService');

class OrderController {
    static async createOrder(req, res) {
        try {
            const { items, total, shippingDetails } = req.body;
            const userId = req.user.id;

            if (!items || items.length === 0) {
                return res.status(400).json({ error: 'Cart is empty' });
            }
            if (!shippingDetails) {
                return res.status(400).json({ error: 'Shipping details are required' });
            }

            const result = await OrderService.createOrder(userId, items, total, shippingDetails);
            res.status(201).json(result);
        } catch (err) {
            console.error('Order creation failed:', err);
            res.status(500).json({ error: err.message });
            res.status(500).json({ error: err.message });
        }
    }

    static async getMyOrders(req, res) {
        try {
            const userId = req.user.id;
            const orders = await OrderService.getOrdersByUserId(userId);
            res.json(orders);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
}

module.exports = OrderController;
