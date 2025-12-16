const db = require('../database/db');

class OrderService {
    static async createOrder(userId, items, total, shippingDetails) {
        const connection = await db.getConnection();
        try {
            await connection.beginTransaction();

            // Insert Order
            const [orderResult] = await connection.query(
                `INSERT INTO orders 
                (user_id, total_price, status, shipping_name, shipping_address, shipping_city, shipping_zip, shipping_phone) 
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
                [
                    userId,
                    total,
                    'pending',
                    shippingDetails.name,
                    shippingDetails.address,
                    shippingDetails.city,
                    shippingDetails.zip,
                    shippingDetails.phone
                ]
            );

            const orderId = orderResult.insertId;

            // Insert Order Items
            for (const item of items) {
                // Verify Stock
                const [productRows] = await connection.query('SELECT stock FROM products WHERE id = ?', [item.id]);
                if (productRows.length === 0) throw new Error(`Product ${item.id} not found`);
                if (productRows[0].stock < item.quantity) throw new Error(`Insufficient stock for product ${item.name}`);

                // Deduct Stock
                await connection.query('UPDATE products SET stock = stock - ? WHERE id = ?', [item.quantity, item.id]);

                // Add Item
                await connection.query(
                    'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)',
                    [orderId, item.id, item.quantity, item.price]
                );
            }

            await connection.commit();
            return { orderId, status: 'pending' };

        } catch (err) {
            await connection.rollback();
            throw err;
        } finally {
            connection.release();
        }
    }

    static async getAllOrders() {
        // Fetch all orders with user details
        const [orders] = await db.query(`
            SELECT o.id, o.user_id, u.name as customer_name, o.total_price, o.status, o.created_at,
                   o.shipping_name, o.shipping_address, o.shipping_city
            FROM orders o
            JOIN users u ON o.user_id = u.id
            ORDER BY o.created_at DESC
        `);
        return orders;
    }

    static async getOrdersByUserId(userId) {
        const [orders] = await db.query(`
            SELECT id, total_price, status, created_at 
            FROM orders 
            WHERE user_id = ?
            ORDER BY created_at DESC
        `, [userId]);

        // For each order, get items (optional, but good for "My Orders" summary)
        // To avoid N+1, we could join or just fetch basic info first.
        // Prompt says "Items summary" for My Orders. Let's fetch items for each order.

        for (let order of orders) {
            const [items] = await db.query(`
                SELECT p.name, oi.quantity, oi.price
                FROM order_items oi
                JOIN products p ON oi.product_id = p.id
                WHERE oi.order_id = ?
            `, [order.id]);
            order.items = items;
        }

        return orders;
    }

    static async updateOrderStatus(orderId, status) {
        await db.query('UPDATE orders SET status = ? WHERE id = ?', [status, orderId]);
        return { message: `Order status updated to ${status}` };
    }
}

module.exports = OrderService;
