const mongoose = require('mongoose');

const monitorLogSchema = mongoose.Schema({
  monitorId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Monitor',
    required: true 
  },
  status: { 
    type: String, 
    required: true 
  },
  responseTime: { type: Number },
  ttfb: { type: Number },
  regions: {
    type: Map,
    of: Number,
    default: {}
  },
  message: { type: String },
  timestamp: { type: Date, default: Date.now }
}, { timestamps: true });

const MonitorLog = mongoose.model('MonitorLog', monitorLogSchema);
module.exports = MonitorLog;
