const express = require('express');
const router = express.Router();
const { 
  getMonitors, 
  createMonitor, 
  getMonitorLogs, 
  getGlobalLogs,
  updateMonitorStatus,
  triggerCheck,
  updateMonitor, 
  deleteMonitor 
} = require('../controllers/monitorController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.route('/')
  .post(createMonitor);

router.route('/:projectId')
  .get(getMonitors);

router.route('/logs/global/:projectId')
  .get(getGlobalLogs);

router.route('/logs/:monitorId')
  .get(getMonitorLogs);

router.put('/:id/status', protect, updateMonitorStatus);
router.post('/:id/check', protect, triggerCheck);
router.route('/:id')
  .put(updateMonitor)
  .delete(deleteMonitor);

module.exports = router;
