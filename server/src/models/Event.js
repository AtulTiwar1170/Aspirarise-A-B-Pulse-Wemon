const mongoose = require('mongoose');

const eventSchema = mongoose.Schema({
  event: { type: String, required: true }, // 'pageview', 'click', 'conversion', 'custom'
  sessionId: { type: String, required: true },
  userId: { type: String }, // optional if logged in
  properties: { type: mongoose.Schema.Types.Mixed }, // Custom data
  context: {
    page: String,
    referrer: String,
    browser: String,
    os: String,
    country: String,
    timestamp: { type: Date, default: Date.now },
  },
  flagKey: { type: String }, // which flag variant was active
  flagValue: { type: mongoose.Schema.Types.Mixed },
  projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
}, { timestamps: true });

// Index for fast analytics queries
eventSchema.index({ projectId: 1, event: 1, flagKey: 1, createdAt: 1 });
eventSchema.index({ sessionId: 1 });

const Event = mongoose.model('Event', eventSchema);
module.exports = Event;
