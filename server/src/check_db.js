const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '../.env') });

const FeatureFlagSchema = new mongoose.Schema({
  projectId: String,
  name: String
}, { strict: false });

const FeatureFlag = mongoose.model('FeatureFlag', FeatureFlagSchema);

async function checkFlags() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/aspirarise');
    console.log('Connected to MongoDB');
    
    const flags = await FeatureFlag.find({});
    console.log('Total Flags:', flags.length);
    console.log('Unique Project IDs in Flags:', [...new Set(flags.map(f => f.projectId))]);
    
    const targetProject = '69be5290f1108c59039cd760';
    const projectFlags = await FeatureFlag.find({ projectId: targetProject });
    console.log(`Flags for Project ${targetProject}:`, projectFlags.length);
    
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

checkFlags();
