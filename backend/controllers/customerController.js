const CustomerService = require('../services/customerService');

class CustomerController {
    static async updateProfile(req, res) {
        try {
            const { name, email } = req.body;
            const userId = req.user.id;
            const result = await CustomerService.updateProfile(userId, name, email);
            res.json(result);
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    }

    static async updatePassword(req, res) {
        try {
            const { oldPassword, newPassword } = req.body;
            const userId = req.user.id;
            await CustomerService.updatePassword(userId, oldPassword, newPassword);
            res.json({ message: 'Password updated successfully' });
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    }
}

module.exports = CustomerController;
