const express = require('express');
const router = express.Router();
const UserController = require('../controllers/userController');
const { authenticateToken, isAdmin } = require('../middleware/authMiddleware');

// Get all customers (Admin only)
router.get('/', authenticateToken, isAdmin, UserController.getAllCustomers);

module.exports = router;
