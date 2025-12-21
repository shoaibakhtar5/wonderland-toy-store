const express = require('express');
const router = express.Router();
const AdminController = require('../controllers/adminController');
const { authenticateToken, isAdmin, isFullAdmin } = require('../middleware/authMiddleware');

// Middleware to ensure user is logged in and is an admin

// Order Management - IMPORTANT: Specific routes MUST come before parameterized routes
router.get('/orders', authenticateToken, isAdmin, AdminController.getAllOrders);
router.get('/orders/:id/items', authenticateToken, isAdmin, AdminController.getOrderItems);
router.put('/orders/:id/dispatch', authenticateToken, isFullAdmin, AdminController.dispatchOrder);

// Admin Management - IMPORTANT: Specific routes MUST come before :id route
router.post('/create', authenticateToken, isFullAdmin, AdminController.createAdmin);
router.get('/list', authenticateToken, isAdmin, AdminController.listAdmins);
router.put('/update-credentials', authenticateToken, isAdmin, AdminController.updateCredentials);
router.delete('/:id', authenticateToken, isFullAdmin, AdminController.deleteAdmin); // MUST be last

// Bulk Discount Management
const DiscountController = require('../controllers/discountController');
router.post('/bulk-sales/apply', authenticateToken, isAdmin, DiscountController.applyBulk);
router.get('/bulk-sales', authenticateToken, isAdmin, DiscountController.getActive);
router.delete('/bulk-sales/remove', authenticateToken, isAdmin, DiscountController.removeBulk);

module.exports = router;
