const express = require('express');
const router = express.Router();
const AdminController = require('../controllers/adminController');
const { authenticateToken, isAdmin, isFullAdmin } = require('../middleware/authMiddleware');

// Middleware to ensure user is logged in and is an admin
// Standard isAdmin allows access to viewing orders and listing admins on FE (though list might be restricted too)

// Order Management
// partial_admin can view (via GET /orders), but only full_admin can dispatch
router.get('/orders', authenticateToken, isAdmin, AdminController.getAllOrders);
router.put('/orders/:id/dispatch', authenticateToken, isFullAdmin, AdminController.dispatchOrder);

// Admin Management
// Only full_admin can create or delete admins
router.post('/create', authenticateToken, isFullAdmin, AdminController.createAdmin);
router.get('/list', authenticateToken, isAdmin, AdminController.listAdmins);
router.put('/update-credentials', authenticateToken, isAdmin, AdminController.updateCredentials); // Self-update allowed for all admins
router.delete('/:id', authenticateToken, isFullAdmin, AdminController.deleteAdmin); // MUST be last to avoid catching /list, /update-credentials

module.exports = router;
