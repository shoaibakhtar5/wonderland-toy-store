const db = require('../database/db');

class UserController {
    static async getAllCustomers(req, res) {
        try {
            // Fetch all users who are customers
            const [rows] = await db.query(
                'SELECT id, name, email, role, created_at FROM users WHERE role = ?',
                ['customer']
            );
            res.status(200).json(rows);
        } catch (err) {
            console.error(err);
            res.status(500).json({ error: err.message });
        }
    }
}

module.exports = UserController;
