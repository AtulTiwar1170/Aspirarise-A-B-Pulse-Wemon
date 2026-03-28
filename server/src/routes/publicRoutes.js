const express = require('express');
const router = express.Router();

// @desc Get Privacy Policy
router.get('/privacy', (req, res) => {
  res.json({
    title: 'Privacy Policy',
    content: 'Our platform respects your data privacy... (Standard GDPR terms)',
    updatedAt: new Date(),
  });
});

// @desc Get Terms of Service
router.get('/terms', (req, res) => {
  res.json({
    title: 'Terms of Service',
    content: 'By using this platform, you agree to... (Standard terms)',
    updatedAt: new Date(),
  });
});

// @desc Get Platform Documentation
router.get('/docs', (req, res) => {
  res.json([
    { section: 'Getting Started', content: 'Follow these steps to integrate our SDK...' },
    { section: 'Feature Flags', content: 'Learn how to create and manage flags...' },
    { section: 'A/B Testing', content: 'Run your first experiment...' },
  ]);
});

module.exports = router;
