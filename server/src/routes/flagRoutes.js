const express = require('express');
const router = express.Router();
const { createFlag, getFlags, evaluateFlag, updateFlag, toggleFlag, deleteFlag } = require('../controllers/flagController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, createFlag)
  .get(protect, getFlags);

router.post('/evaluate', evaluateFlag);

router.route('/:id')
  .put(protect, updateFlag)
  .delete(protect, deleteFlag);

router.patch('/:id/toggle', protect, toggleFlag);

module.exports = router;
