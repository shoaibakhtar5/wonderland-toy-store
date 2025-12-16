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
        return rows;
    }
}

module.exports = FavoritesService;
