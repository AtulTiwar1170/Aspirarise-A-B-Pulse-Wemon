const Razorpay = require('razorpay');
const crypto = require('crypto');
const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_placeholder',
  key_secret: process.env.RAZORPAY_KEY_SECRET || 'secret_placeholder',
});

// @desc Create Razorpay Order
exports.createOrder = asyncHandler(async (req, res) => {
  const { amount, currency = 'INR' } = req.body;
  
  const options = {
    amount: amount * 100, // amount in the smallest currency unit (paise)
    currency,
    receipt: `receipt_${Date.now()}`,
  };

  try {
    const order = await razorpay.orders.create(options);
    res.status(201).json(order);
  } catch (error) {
    res.status(500);
    throw new Error('Razorpay Order Creation Failed');
  }
});

// @desc Verify Payment Signature
exports.verifyPayment = asyncHandler(async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, planType } = req.body;

  const sign = razorpay_order_id + "|" + razorpay_payment_id;
  const expectedSign = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET || 'secret_placeholder')
    .update(sign.toString())
    .digest("hex");

  if (razorpay_signature === expectedSign) {
    // Payment verified, upgrade user plan
    const user = await User.findById(req.user._id);
    if (user) {
      user.plan = planType || 'Pro';
      user.subscriptionStatus = 'active';
      await user.save();
      
      // Update local user object (can be done on frontend)
      res.status(200).json({ message: "Payment verified successfully", plan: user.plan });
    } else {
      res.status(404);
      throw new Error('User not found');
    }
  } else {
    res.status(400);
    throw new Error('Invalid Payment Signature');
  }
});
