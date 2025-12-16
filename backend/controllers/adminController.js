const AdminService = require('../services/adminService');
const OrderService = require('../services/orderService');

class AdminController {

    // Order Management
    static async getAllOrders(req, res) {
        try {
            const orders = await OrderService.getAllOrders();
            res.json(orders);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    static async dispatchOrder(req, res) {
        try {
            const { id } = req.params;
            // Map 'Dispatched' to 'shipped' as per DB enum
            await OrderService.updateOrderStatus(id, 'shipped');
            res.json({ message: 'Order dispatched successfully' });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    // Admin Management
    static async createAdmin(req, res) {
        try {
            const { name, email, password, role } = req.body;
            // Default to partial_admin if not provided, though FE should provide it
            const result = await AdminService.createAdmin(name, email, password, role);
            res.status(201).json(result);
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    }

    static async listAdmins(req, res) {
        try {
            const admins = await AdminService.getAllAdmins();
            res.json(admins);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    static async updateCredentials(req, res) {
        try {
            const { newEmail, oldPassword, newPassword } = req.body;
            const adminId = req.user.id; // From authMiddleware
            const result = await AdminService.updateCredentials(adminId, newEmail, oldPassword, newPassword);
            res.json(result);
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    }

    static async deleteAdmin(req, res) {
        try {
            const adminIdToDelete = parseInt(req.params.id);
            const requestingAdminId = req.user.id;

            // Prevent self-deletion
            if (adminIdToDelete === requestingAdminId) {
                return res.status(400).json({ error: "You cannot delete your own account." });
            }

            await AdminService.deleteAdmin(adminIdToDelete);
            res.json({ message: 'Admin deleted successfully' });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
}

module.exports = AdminController;
