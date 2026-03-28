const mongoose = require('mongoose');

const experimentSchema = mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  flagKey: { type: String, required: true, ref: 'FeatureFlag' },
  status: { type: String, enum: ['draft', 'running', 'concluded'], default: 'draft' },
  metrics: [{
    name: String,
    event: String, // e.g., 'conversion'
    goal: { type: String, enum: ['increase', 'decrease'], default: 'increase' },
  }],
  results: {
    summary: String,
    confidence: Number,
    lift: Number,
    winningVariant: String,
    variantPerformance: [{
      variant: String,
      conversions: Number,
      exposures: Number,
      rate: Number,
    }],
  },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true });

const Experiment = mongoose.model('Experiment', experimentSchema);
module.exports = Experiment;
