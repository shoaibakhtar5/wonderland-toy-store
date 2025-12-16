const FavoritesService = require('../services/favoritesService');

class FavoritesController {
    static async addFavorite(req, res) {
        try {
            const userId = req.user.id; // From auth middleware
            const { productId } = req.body;
            const result = await FavoritesService.addFavorite(userId, productId);
            res.status(201).json(result);
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    }

    static async removeFavorite(req, res) {
        try {
            const userId = req.user.id;
            const productId = req.params.productId;
            const result = await FavoritesService.removeFavorite(userId, productId);
            res.json(result);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    static async getFavorites(req, res) {
        try {
            const userId = req.user.id;
            const favorites = await FavoritesService.getFavorites(userId);
            res.json(favorites);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
}

module.exports = FavoritesController;
