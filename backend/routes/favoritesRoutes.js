const express = require('express');
const router = express.Router();
const FavoritesController = require('../controllers/favoritesController');
const { authenticateToken } = require('../middleware/authMiddleware');

// All routes require authentication
router.use(authenticateToken);

router.get('/', FavoritesController.getFavorites);
router.post('/', FavoritesController.addFavorite);
router.delete('/:productId', FavoritesController.removeFavorite);

module.exports = router;
