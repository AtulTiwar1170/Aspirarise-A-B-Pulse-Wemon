const mongoose = require('mongoose');

const featureFlagSchema = mongoose.Schema({
  name: { type: String, required: true },
  key: { type: String, required: true },
  description: { type: String },
  status: { type: String, enum: ['active', 'paused', 'archived'], default: 'paused' },
  type: { type: String, enum: ['boolean', 'multivariate'], default: 'boolean' },
  variants: [{
    name: { type: String, required: true },
    value: { type: mongoose.Schema.Types.Mixed, required: true },
    rollout: { type: Number, default: 0 }, // percentage 0-100
  }],
  rules: [{
    attribute: String, // e.g., 'country', 'plan', 'email'
    operator: { type: String, enum: ['equals', 'contains', 'matches', 'greaterThan', 'lessThan'] },
    value: String,
    variant: String, // which variant to show if rule matches
  }],
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
  tags: [String],
}, { timestamps: true });

const FeatureFlag = mongoose.model('FeatureFlag', featureFlagSchema);
module.exports = FeatureFlag;
