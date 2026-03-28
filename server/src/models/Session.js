const mongoose = require('mongoose');

const sessionSchema = mongoose.Schema({
  sessionId: { type: String, required: true, unique: true },
  userId: { type: String },
  startTime: { type: Date, default: Date.now },
  endTime: { type: Date },
  duration: { type: Number }, // in seconds
  pagesVisited: [String],
  recordingData: [{
    type: String, // 'event', 'snapshot'
    data: mongoose.Schema.Types.Mixed,
    timestamp: Number,
  }],
  heatmapData: [{
    x: Number,
    y: Number,
    type: String, // 'click', 'hover'
    page: String,
    timestamp: Date,
  }],
  projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project' },
}, { timestamps: true });

sessionSchema.index({ projectId: 1, sessionId: 1 });

const Session = mongoose.model('Session', sessionSchema);
module.exports = Session;
