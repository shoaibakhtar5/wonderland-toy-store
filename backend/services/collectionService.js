const db = require('../database/db');

class CollectionService {
    static async getAllCollections() {
        const [rows] = await db.query('SELECT * FROM categories ORDER BY name');
        return rows;
    }

    static async getCollectionById(id) {
        const [rows] = await db.query('SELECT * FROM categories WHERE id = ?', [id]);
        return rows[0] || null;
    }

    static async getProductsByCollectionId(categoryId) {
        const [rows] = await db.query(`
            SELECT p.*, c.name as category_name 
            FROM products p 
            JOIN categories c ON p.category_id = c.id 
            WHERE p.category_id = ?
        `, [categoryId]);
        return rows.map(p => ({
            ...p,
            discountedPrice: this.calculateDiscountedPrice(p),
            isSaleActive: !!(p.is_discount_active && (!p.sale_start_date || new Date() >= new Date(p.sale_start_date)) && (!p.sale_end_date || new Date() <= new Date(p.sale_end_date)))
        }));
    }

    // Helper (redundant but helps with encapsulation)
    static calculateDiscountedPrice(product) {
        if (!product.is_discount_active) return product.price;
        const now = new Date();
        const start = product.sale_start_date ? new Date(product.sale_start_date) : null;
        const end = product.sale_end_date ? new Date(product.sale_end_date) : null;
        if (start && now < start) return product.price;
        if (end && now > end) return product.price;

        let discountedPrice = product.price;
        if (product.discount_type === 'PERCENTAGE') {
            discountedPrice = product.price * (1 - (product.discount_value / 100));
        } else if (product.discount_type === 'FIXED') {
            discountedPrice = product.price - product.discount_value;
        }
        return Math.max(0, discountedPrice);
    }
}

module.exports = CollectionService;
