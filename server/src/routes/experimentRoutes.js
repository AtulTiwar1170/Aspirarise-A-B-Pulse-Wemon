const express = require('express');
const router = express.Router();
const { createExperiment, getExperimentReport, concludeExperiment } = require('../controllers/experimentController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, createExperiment);
router.get('/:id/report', protect, getExperimentReport);
router.post('/:id/conclude', protect, concludeExperiment);

module.exports = router;
