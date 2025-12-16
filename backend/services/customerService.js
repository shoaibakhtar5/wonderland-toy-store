const db = require('../database/db');
const bcrypt = require('bcrypt');

class CustomerService {
    static async updateProfile(userId, name, email) {
        // Check if email is taken by another user
        const [existing] = await db.query('SELECT * FROM users WHERE email = ? AND id != ?', [email, userId]);
        if (existing.length > 0) throw new Error('Email already in use');

        await db.query('UPDATE users SET name = ?, email = ? WHERE id = ?', [name, email, userId]);
        return { id: userId, name, email };
    }

    static async updatePassword(userId, oldPassword, newPassword) {
        const [users] = await db.query('SELECT * FROM users WHERE id = ?', [userId]);
        if (users.length === 0) throw new Error('User not found');
        const user = users[0];

        const match = await bcrypt.compare(oldPassword, user.password_hash);
        if (!match) throw new Error('Invalid old password');

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        await db.query('UPDATE users SET password_hash = ? WHERE id = ?', [hashedPassword, userId]);

        return { message: 'Password updated successfully' };
    }
}

module.exports = CustomerService;
