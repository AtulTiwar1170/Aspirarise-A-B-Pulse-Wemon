const mongoose = require('mongoose');

const monitorSchema = mongoose.Schema({
  name: { type: String, required: true },
  url: { type: String, required: true },
  type: { 
    type: String, 
    enum: ['http', 'https', 'ping', 'port'], 
    default: 'https' 
  },
  status: { 
    type: String, 
    enum: ['online', 'offline', 'degraded'], 
    default: 'online' 
  },
  lastCheck: { type: Date, default: Date.now },
  responseTime: { type: Number }, // in ms
  projectId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Project',
    required: true 
  },
  ownerId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User',
    required: true 
  },
  frequency: { type: Number, default: 5 }, // in minutes
  sslExpiry: { type: Date },
  regions: [{ type: String, default: ['Global'] }],
  countries: [{ type: String, default: ['All'] }],
  alertConfig: {
    email: { type: String },
    slackWebhook: { type: String }
  },
  syntheticPaths: [{ type: String }],
  securityStatus: { type: String, default: 'SECURE' }
}, { timestamps: true });

const Monitor = mongoose.model('Monitor', monitorSchema);
module.exports = Monitor;
