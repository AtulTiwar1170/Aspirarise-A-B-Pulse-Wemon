const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  company: { type: String },
  websiteUrl: { type: String },
  role: { type: String, enum: ['admin', 'editor', 'viewer'], default: 'admin' },
  preferences: {
    aiReports: { type: Boolean, default: true },
    emailAlerts: { type: Boolean, default: false }
  },
  plan: { type: String, enum: ['Free', 'Pro', 'Enterprise'], default: 'Free' },
  subscriptionStatus: { type: String, enum: ['active', 'inactive', 'past_due'], default: 'inactive' },
  loginHistory: [{
    timestamp: { type: Date, default: Date.now },
    ip: String,
    device: String,
    location: String
  }],
  resetPasswordToken: String,
  resetPasswordExpire: Date
}, { timestamps: true });

// Hash password before saving
userSchema.pre('save', async function () {
  if (!this.isModified('password')) {
    return;
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Match user-entered password to hashed password in database
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);
module.exports = User;
