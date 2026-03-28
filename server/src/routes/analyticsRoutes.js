const express = require('express');
const router = express.Router();
const { trackEvent, storeHeatmapData, getHeatmapData, storeRecordingChunk, getSessionJourney, getDashboardStats, getAllSessions, exportAnalyticalReport, getRecentActivity } = require('../controllers/analyticsController');
const { protect } = require('../middleware/authMiddleware');

router.post('/track', trackEvent);
router.post('/heatmap', storeHeatmapData);
router.get('/heatmap', protect, getHeatmapData);
router.post('/record', storeRecordingChunk);
router.get('/stats', protect, getDashboardStats);
router.get('/activity', protect, getRecentActivity);
router.get('/session/all', protect, getAllSessions);
router.get('/export', protect, exportAnalyticalReport);
router.get('/session/:sessionId', protect, getSessionJourney);

module.exports = router;
