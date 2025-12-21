const express = require('express');
const router = express.Router();
const AnnouncementController = require('../controllers/announcementController');
const { authenticateToken, isAdmin } = require('../middleware/authMiddleware');

// Public route - get active announcements
router.get('/active', AnnouncementController.getActiveAnnouncements);

// Admin routes - protected
router.get('/', authenticateToken, isAdmin, AnnouncementController.getAllAnnouncements);
router.post('/', authenticateToken, isAdmin, AnnouncementController.createAnnouncement);
router.put('/:id', authenticateToken, isAdmin, AnnouncementController.updateAnnouncement);
router.delete('/:id', authenticateToken, isAdmin, AnnouncementController.deleteAnnouncement);
router.patch('/:id/toggle', authenticateToken, isAdmin, AnnouncementController.toggleAnnouncementStatus);

module.exports = router;
