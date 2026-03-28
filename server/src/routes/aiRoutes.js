const express = require('express');
const router = express.Router();
const { suggestVariants, analyzeJourney } = require('../controllers/aiController');
const { protect } = require('../middleware/authMiddleware');

router.post('/suggest-variants', protect, suggestVariants);
router.get('/analyze-journey/:sessionId', protect, analyzeJourney);

module.exports = router;
