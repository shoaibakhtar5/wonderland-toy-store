const db = require('../database/db');

class DiscountService {
    static async applyBulkDiscount(productIds, discountData) {
        if (!Array.isArray(productIds) || productIds.length === 0) {
            throw new Error('No products selected');
        }

        const {
            discount_type,
            discount_value,
            is_discount_active,
            sale_start_date,
            sale_end_date
        } = discountData;

        // Fix date formatting for MySQL (replace 'T' from datetime-local with a space)
        const formattedStart = sale_start_date ? sale_start_date.replace('T', ' ') : null;
        const formattedEnd = sale_end_date ? sale_end_date.replace('T', ' ') : null;

        const query = `
            UPDATE products 
            SET 
                discount_type = ?, 
                discount_value = ?, 
                is_discount_active = ?, 
                sale_start_date = ?, 
                sale_end_date = ?
            WHERE id IN (?)
        `;

        const values = [
            discount_type,
            discount_value,
            (is_discount_active === true || is_discount_active === 'true' || is_discount_active === 1) ? 1 : 0,
            formattedStart,
            formattedEnd,
            productIds
        ];

        try {
            await db.query(query, values);
            return { message: `Discount applied to ${productIds.length} products` };
        } catch (error) {
            console.error('Database Error in applyBulkDiscount:', error);
            throw new Error(`Database error: ${error.message}`);
        }
    }

    static async getActiveDiscounts() {
        const query = `
            SELECT id, name, price, discount_type, discount_value, is_discount_active, sale_start_date, sale_end_date 
            FROM products 
            WHERE is_discount_active = true
        `;
        const [rows] = await db.query(query);
        return rows;
    }

    static async removeBulkDiscount(productIds) {
        if (!Array.isArray(productIds) || productIds.length === 0) {
            throw new Error('No products selected');
        }

        const query = `
            UPDATE products 
            SET 
                is_discount_active = false,
                discount_value = 0
            WHERE id IN (?)
        `;
        await db.query(query, [productIds]);
        return { message: `Discounts removed from ${productIds.length} products` };
    }
}

module.exports = DiscountService;
