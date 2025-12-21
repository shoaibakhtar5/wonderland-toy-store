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
            // Insert Order Items
            for (const item of items) {
                // Verify Stock and Price
                const [productRows] = await connection.query('SELECT * FROM products WHERE id = ?', [item.id]);
                if (productRows.length === 0) throw new Error(`Product ${item.id} not found`);

                const product = productRows[0];
                if (product.stock < item.quantity) throw new Error(`Insufficient stock for product ${item.name}`);

                // Calculate back-end price (Security)
                let backendPrice = Number(product.price);
                if (product.is_discount_active) {
                    const now = new Date();
                    const start = product.sale_start_date ? new Date(product.sale_start_date) : null;
                    const end = product.sale_end_date ? new Date(product.sale_end_date) : null;

                    if ((!start || now >= start) && (!end || now <= end)) {
                        if (product.discount_type === 'PERCENTAGE') {
                            backendPrice = product.price * (1 - (product.discount_value / 100));
                        } else if (product.discount_type === 'FIXED') {
                            backendPrice = product.price - product.discount_value;
                        }
                        backendPrice = Math.max(0, backendPrice);
                    }
                }

                // Deduct Stock
                await connection.query('UPDATE products SET stock = stock - ? WHERE id = ?', [item.quantity, item.id]);

                // Calculate discount amount for history
                const originalPrice = Number(product.price);
                const discountAmount = originalPrice - backendPrice;

                // Add Item with verified price and history
                await connection.query(
                    'INSERT INTO order_items (order_id, product_id, quantity, price, original_price, discount_amount) VALUES (?, ?, ?, ?, ?, ?)',
                    [orderId, item.id, item.quantity, backendPrice, originalPrice, discountAmount]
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
                SELECT p.name, oi.quantity, oi.price, oi.original_price, oi.discount_amount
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

    static async getOrderItems(orderId) {
        const [items] = await db.query(`
            SELECT 
                p.name as product_name, 
                p.image_url,
                oi.quantity, 
                oi.price,
                oi.original_price,
                oi.discount_amount
            FROM order_items oi
            JOIN products p ON oi.product_id = p.id
            WHERE oi.order_id = ?
        `, [orderId]);
        return items;
    }
}

module.exports = OrderService;
