const { sendContactEmail } = require('../services/emailService');

/**
 * Handle contact form submission
 * @route POST /api/contact
 * @access Public
 */
exports.submitContact = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    // Basic email validation
    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: 'Please provide a valid email address' });
    }

    await sendContactEmail({ name, email, message });

    res.status(200).json({ 
      success: true, 
      message: 'Your inquiry has been sent successfully. Our sales team will contact you shortly.' 
    });
  } catch (error) {
    console.error('Contact Form Error:', error);
    res.status(500).json({ message: 'Failed to send inquiry. Please try again later.' });
  }
};
