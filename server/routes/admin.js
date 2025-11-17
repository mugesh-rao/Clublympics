const express = require('express');
const router = express.Router();
const adminController = require('../controller/adminController');
const { validateRequest } = require('../middleware/validation');
const { asyncHandler } = require('../middleware/errorHandler');

// All admin routes - authentication removed
// router.use(authenticateToken);
// router.use(requireRole('admin'));

// Dashboard and analytics
router.get('/dashboard', asyncHandler(adminController.getDashboardStats));
router.get('/analytics', asyncHandler(adminController.getSystemAnalytics));
router.get('/health', asyncHandler(adminController.getSystemHealth));

// User management
router.get('/users', asyncHandler(adminController.getUsers));
router.get('/users/:userId', asyncHandler(adminController.getUserById));
router.put('/users/:userId', validateRequest('updateUser'), asyncHandler(adminController.updateUser));
router.post('/users/:userId/suspend', validateRequest('suspendUser'), asyncHandler(adminController.suspendUser));
router.post('/users/:userId/unsuspend', asyncHandler(adminController.unsuspendUser));
router.delete('/users/:userId', validateRequest('deleteUser'), asyncHandler(adminController.deleteUser));
router.get('/users/:userId/activity-logs', asyncHandler(adminController.getUserActivityLogs));

// Club management
router.get('/clubs', asyncHandler(adminController.getClubs));
router.post('/clubs', validateRequest('createClub'), asyncHandler(adminController.createClub));
router.put('/clubs/:clubId', validateRequest('updateClub'), asyncHandler(adminController.updateClub));
router.delete('/clubs/:clubId', asyncHandler(adminController.deleteClub));

// Sponsor management
router.get('/sponsors', asyncHandler(adminController.getSponsors));
router.post('/sponsors', validateRequest('createSponsor'), asyncHandler(adminController.createSponsor));
router.put('/sponsors/:sponsorId', validateRequest('updateSponsor'), asyncHandler(adminController.updateSponsor));
router.delete('/sponsors/:sponsorId', asyncHandler(adminController.deleteSponsor));

// Territory management
router.get('/territories', asyncHandler(adminController.getTerritories));
router.post('/territories', validateRequest('createTerritory'), asyncHandler(adminController.createTerritory));
router.put('/territories/:territoryId', validateRequest('updateTerritory'), asyncHandler(adminController.updateTerritory));
router.delete('/territories/:territoryId', asyncHandler(adminController.deleteTerritory));

// Content moderation
router.get('/content-moderation', asyncHandler(adminController.getContentModerationQueue));
router.post('/content/:contentId/approve', validateRequest('approveContent'), asyncHandler(adminController.approveContent));
router.post('/content/:contentId/reject', validateRequest('rejectContent'), asyncHandler(adminController.rejectContent));

// Reports management
router.get('/reports', asyncHandler(adminController.getReports));
router.post('/reports/:reportId/resolve', validateRequest('resolveReport'), asyncHandler(adminController.resolveReport));

// Announcements
router.get('/announcements', asyncHandler(adminController.getAnnouncements));
router.post('/announcements', validateRequest('createAnnouncement'), asyncHandler(adminController.createAnnouncement));
router.put('/announcements/:announcementId', validateRequest('updateAnnouncement'), asyncHandler(adminController.updateAnnouncement));
router.delete('/announcements/:announcementId', asyncHandler(adminController.deleteAnnouncement));

// System settings
router.get('/settings', asyncHandler(adminController.getSettings));
router.put('/settings', validateRequest('updateSettings'), asyncHandler(adminController.updateSettings));

// Notifications
router.post('/notifications/bulk', validateRequest('sendBulkNotification'), asyncHandler(adminController.sendBulkNotification));

// Data management
router.post('/data/export', validateRequest('exportData'), asyncHandler(adminController.exportData));
router.post('/data/import', validateRequest('importData'), asyncHandler(adminController.importData));

// System logs
router.get('/logs', asyncHandler(adminController.getSystemLogs));

// Backup management
router.get('/backup/status', asyncHandler(adminController.getBackupStatus));
router.post('/backup/create', validateRequest('createBackup'), asyncHandler(adminController.createBackup));
router.post('/backup/:backupId/restore', asyncHandler(adminController.restoreBackup));

module.exports = router;