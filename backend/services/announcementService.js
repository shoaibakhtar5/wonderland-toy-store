const db = require('../database/db');

class AnnouncementService {

    // Get all announcements (admin only)
    static async getAllAnnouncements() {
        const [rows] = await db.query(`
            SELECT * FROM announcements 
            ORDER BY created_at DESC
        `);
        return rows;
    }

    // Get active announcements (public)
    static async getActiveAnnouncements() {
        const [rows] = await db.query(`
            SELECT * FROM announcements 
            WHERE is_active = true 
            AND (start_date IS NULL OR start_date <= NOW())
            AND (end_date IS NULL OR end_date >= NOW())
            ORDER BY created_at DESC
        `);
        return rows;
    }

    // Create announcement
    static async createAnnouncement(data) {
        const { title, message, is_active = true, start_date, end_date } = data;

        // Validation
        if (!title || title.trim().length === 0) {
            throw new Error('Title is required');
        }
        if (!message || message.trim().length === 0) {
            throw new Error('Message is required');
        }
        if (title.length > 255) {
            throw new Error('Title must be 255 characters or less');
        }
        if (start_date && end_date && new Date(start_date) > new Date(end_date)) {
            throw new Error('Start date must be before end date');
        }

        const result = await db.query(
            `INSERT INTO announcements (title, message, is_active, start_date, end_date) 
             VALUES (?, ?, ?, ?, ?)`,
            [title.trim(), message.trim(), is_active, start_date || null, end_date || null]
        );

        return {
            id: result[0].insertId,
            title: title.trim(),
            message: message.trim(),
            is_active,
            start_date,
            end_date
        };
    }

    // Update announcement
    static async updateAnnouncement(id, data) {
        const { title, message, is_active, start_date, end_date } = data;

        // Validation
        if (title && title.length > 255) {
            throw new Error('Title must be 255 characters or less');
        }
        if (start_date && end_date && new Date(start_date) > new Date(end_date)) {
            throw new Error('Start date must be before end date');
        }

        // Build dynamic update query
        const updates = [];
        const values = [];

        if (title !== undefined) {
            updates.push('title = ?');
            values.push(title.trim());
        }
        if (message !== undefined) {
            updates.push('message = ?');
            values.push(message.trim());
        }
        if (is_active !== undefined) {
            updates.push('is_active = ?');
            values.push(is_active);
        }
        if (start_date !== undefined) {
            updates.push('start_date = ?');
            values.push(start_date || null);
        }
        if (end_date !== undefined) {
            updates.push('end_date = ?');
            values.push(end_date || null);
        }

        if (updates.length === 0) {
            throw new Error('No fields to update');
        }

        values.push(id);
        await db.query(
            `UPDATE announcements SET ${updates.join(', ')} WHERE id = ?`,
            values
        );

        // Return updated announcement
        const [rows] = await db.query('SELECT * FROM announcements WHERE id = ?', [id]);
        return rows[0];
    }

    // Delete announcement
    static async deleteAnnouncement(id) {
        await db.query('DELETE FROM announcements WHERE id = ?', [id]);
    }

    // Toggle announcement active status
    static async toggleAnnouncementStatus(id) {
        await db.query(
            'UPDATE announcements SET is_active = NOT is_active WHERE id = ?',
            [id]
        );
        const [rows] = await db.query('SELECT * FROM announcements WHERE id = ?', [id]);
        return rows[0];
    }
}

module.exports = AnnouncementService;
