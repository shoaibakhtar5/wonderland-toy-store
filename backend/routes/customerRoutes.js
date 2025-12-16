const express = require('express');
const router = express.Router();
const CustomerController = require('../controllers/customerController');
const { authenticateToken } = require('../middleware/authMiddleware');

router.put('/profile', authenticateToken, CustomerController.updateProfile);
router.put('/change-password', authenticateToken, CustomerController.updatePassword);

module.exports = router;
