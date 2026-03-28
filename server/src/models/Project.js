const mongoose = require('mongoose');
const crypto = require('crypto');

const projectSchema = mongoose.Schema({
  name: { type: String, required: true },
  websiteUrl: { type: String, required: true },
  apiKey: { 
    type: String, 
    unique: true
  },
  owner: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User',
    required: true 
  },
}, { timestamps: true });

// Ensure apiKey is always the Project ID
projectSchema.pre('save', function() {
  if (this.isNew || !this.apiKey) {
    this.apiKey = this._id.toString();
  }
});

const Project = mongoose.model('Project', projectSchema);
module.exports = Project;
