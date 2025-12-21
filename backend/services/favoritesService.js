const db = require('../database/db');

class FavoritesService {
    static async addFavorite(userId, productId) {
        try {
            await db.query('INSERT INTO favorites (user_id, product_id) VALUES (?, ?)', [userId, productId]);
            return { message: 'Added to favorites' };
        } catch (err) {
            if (err.code === 'ER_DUP_ENTRY') {
                throw new Error('Product already in favorites');
            }
            throw err;
        }
    }

    static async removeFavorite(userId, productId) {
        await db.query('DELETE FROM favorites WHERE user_id = ? AND product_id = ?', [userId, productId]);
        return { message: 'Removed from favorites' };
    }

    static async getFavorites(userId) {
        // specific query to get product details
        const [rows] = await db.query(`
            SELECT p.*, f.created_at as favorited_at 
            FROM products p
            JOIN favorites f ON p.id = f.product_id
            WHERE f.user_id = ?
            ORDER BY f.created_at DESC
        `, [userId]);
        return rows.map(p => ({
            ...p,
            discountedPrice: this.calculateDiscountedPrice(p),
            isSaleActive: !!(p.is_discount_active && (!p.sale_start_date || new Date() >= new Date(p.sale_start_date)) && (!p.sale_end_date || new Date() <= new Date(p.sale_end_date)))
        }));
    }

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

module.exports = FavoritesService;
