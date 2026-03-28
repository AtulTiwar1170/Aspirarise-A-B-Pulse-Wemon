const FeatureFlag = require('../models/FeatureFlag');
const asyncHandler = require('../utils/asyncHandler');
const evaluationService = require('../services/evaluationService');

// @desc Create a new feature flag
exports.createFlag = asyncHandler(async (req, res) => {
  const { name, key, description, type, variants, rules, projectId } = req.body;
  const flag = await FeatureFlag.create({
    name, key, description, type, variants, rules,
    owner: req.user._id,
    projectId
  });
  res.status(201).json(flag);
});

// @desc Get all flags for a company
exports.getFlags = asyncHandler(async (req, res) => {
  const { projectId } = req.query;
  const filter = { owner: req.user._id };
  if (projectId) filter.projectId = projectId;
  
  const flags = await FeatureFlag.find(filter);
  res.json(flags);
});

// @desc Evaluate a flag (SDK Endpoint)
exports.evaluateFlag = asyncHandler(async (req, res) => {
  const { key, context, projectKey } = req.body;
  
  if (!projectKey) {
    return res.status(400).json({ message: 'projectKey is required' });
  }

  const Project = require('../models/Project');
  const project = await Project.findOne({ apiKey: projectKey });
  
  if (!project) {
    return res.status(404).json({ message: 'Project not found' });
  }

  const flag = await evaluationService.getFlag(key, project._id);
  
  if (!flag) {
    return res.status(404).json({ message: 'Flag not found' });
  }

  const result = evaluationService.evaluate(flag, context || {});
  res.json({ key, value: result });
});

// @desc Update a flag
exports.updateFlag = asyncHandler(async (req, res) => {
  const flag = await FeatureFlag.findById(req.params.id);
  if (!flag) {
    res.status(404);
    throw new Error('Flag not found');
  }
  const updatedFlag = await FeatureFlag.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updatedFlag);
});

// @desc Toggle flag status
exports.toggleFlag = asyncHandler(async (req, res) => {
  const flag = await FeatureFlag.findById(req.params.id);
  if (!flag) {
    return res.status(404).json({ message: 'Flag not found' });
  }
  flag.status = flag.status === 'active' ? 'paused' : 'active';
  await flag.save();
  res.status(200).json(flag);
});

// @desc Delete a flag
exports.deleteFlag = asyncHandler(async (req, res) => {
  const flag = await FeatureFlag.findById(req.params.id);
  if (!flag) {
    res.status(404);
    throw new Error('Flag not found');
  }
  
  if (flag.owner.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('Not authorized to delete this flag');
  }

  await flag.deleteOne();
  res.json({ message: 'Flag removed successfully' });
});
