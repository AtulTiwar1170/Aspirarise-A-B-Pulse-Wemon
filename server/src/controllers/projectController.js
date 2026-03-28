const Project = require('../models/Project');
const asyncHandler = require('../utils/asyncHandler');

// @desc Get all user projects
// @route GET /api/projects
exports.getProjects = asyncHandler(async (req, res) => {
  const projects = await Project.find({ owner: req.user._id });
  res.json(projects);
});

// @desc Create new project
// @route POST /api/projects
exports.createProject = asyncHandler(async (req, res) => {
  const { name, websiteUrl } = req.body;
  
  const projectExists = await Project.findOne({ name, owner: req.user._id });
  if (projectExists) {
    res.status(400);
    throw new Error('Project with this name already exists in your dashboard');
  }

  const project = await Project.create({
    name,
    websiteUrl,
    owner: req.user._id
  });

  res.status(201).json(project);
});

// @desc Delete project
// @route DELETE /api/projects/:id
exports.deleteProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  
  if (project.owner.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('Not authorized');
  }

  await project.remove();
  res.json({ message: 'Project removed' });
});

// @desc Get project key (Static)
// @route POST /api/projects/:id/rotate-key
exports.rotateApiKey = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) { res.status(404); throw new Error('Project not found'); }
  res.json({ apiKey: project.apiKey });
});

// @desc Update project
// @route PUT /api/projects/:id
exports.updateProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);

  if (!project) {
    res.status(404);
    throw new Error('Project not found');
  }

  if (project.owner.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('Not authorized');
  }

  project.name = req.body.name || project.name;
  project.websiteUrl = req.body.websiteUrl || project.websiteUrl;

  const updatedProject = await project.save();
  res.json(updatedProject);
});
