const AnnouncementService = require('../services/announcementService');

class AnnouncementController {

    // Get all announcements (admin only)
    static async getAllAnnouncements(req, res) {
        try {
            const announcements = await AnnouncementService.getAllAnnouncements();
            res.json(announcements);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    // Get active announcements (public)
    static async getActiveAnnouncements(req, res) {
        try {
            const announcements = await AnnouncementService.getActiveAnnouncements();
            res.json(announcements);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    // Create announcement (admin only)
    static async createAnnouncement(req, res) {
        try {
            const announcement = await AnnouncementService.createAnnouncement(req.body);
            res.status(201).json(announcement);
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    }

    // Update announcement (admin only)
    static async updateAnnouncement(req, res) {
        try {
            const announcement = await AnnouncementService.updateAnnouncement(
                req.params.id,
                req.body
            );
            res.json(announcement);
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    }

    // Delete announcement (admin only)
    static async deleteAnnouncement(req, res) {
        try {
            await AnnouncementService.deleteAnnouncement(req.params.id);
            res.json({ message: 'Announcement deleted successfully' });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    // Toggle announcement status (admin only)
    static async toggleAnnouncementStatus(req, res) {
        try {
            const announcement = await AnnouncementService.toggleAnnouncementStatus(req.params.id);
            res.json(announcement);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
}

module.exports = AnnouncementController;
