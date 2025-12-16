const db = require('../database/db');
const bcrypt = require('bcrypt');

class AdminService {
    static async createAdmin(name, email, password, role = 'partial_admin') {
        const hashedPassword = await bcrypt.hash(password, 10);
        // Ensure role is valid
        const validRoles = ['full_admin', 'partial_admin'];
        if (!validRoles.includes(role)) {
            throw new Error('Invalid role specified');
        }

        try {
            const [result] = await db.query(
                'INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)',
                [name, email, hashedPassword, role]
            );
            return { id: result.insertId, name, email, role };
        } catch (error) {
            if (error.code === 'ER_DUP_ENTRY') {
                throw new Error('Email already exists');
            }
            throw error;
        }
    }

    static async getAllAdmins() {
        // Fetch all users with admin roles
        const [admins] = await db.query("SELECT id, name, email, role, created_at FROM users WHERE role IN ('full_admin', 'partial_admin')");
        return admins;
    }

    static async updateCredentials(adminId, newEmail, oldPassword, newPassword) {
        const [users] = await db.query('SELECT * FROM users WHERE id = ?', [adminId]);
        if (users.length === 0) throw new Error('Admin not found');

        const admin = users[0];

        // Verify old password
        const match = await bcrypt.compare(oldPassword, admin.password_hash);
        if (!match) throw new Error('Invalid old password');

        // Hash new password
        const saltRounds = 10;
        const newPasswordHash = await bcrypt.hash(newPassword, saltRounds);

        // Update email and password
        // Check if new email is taken by another user
        if (newEmail !== admin.email) {
            const [existing] = await db.query('SELECT * FROM users WHERE email = ? AND id != ?', [newEmail, adminId]);
            if (existing.length > 0) throw new Error('Email already in use');
        }

        await db.query(
            'UPDATE users SET email = ?, password_hash = ? WHERE id = ?',
            [newEmail, newPasswordHash, adminId]
        );

        return { message: 'Credentials updated successfully' };
    }

    static async deleteAdmin(adminId) {
        const [result] = await db.query('DELETE FROM users WHERE id = ?', [adminId]);
        if (result.affectedRows === 0) {
            throw new Error('Admin not found');
        }
        return { message: 'Admin deleted successfully' };
    }
}

module.exports = AdminService;
