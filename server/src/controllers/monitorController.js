const Monitor = require('../models/Monitor');
const MonitorLog = require('../models/MonitorLog');
const asyncHandler = require('../utils/asyncHandler');

// @desc Get all monitors for a project

// @route GET /api/monitoring/:projectId
exports.getMonitors = asyncHandler(async (req, res) => {
  const monitors = await Monitor.find({ 
    projectId: req.params.projectId,
    ownerId: req.user._id 
  });
  res.json(monitors);
});

// @desc Create a new monitor
// @route POST /api/monitoring
exports.createMonitor = asyncHandler(async (req, res) => {
  const { name, url, type, projectId, frequency } = req.body;

  // Security: Input Validation
  if (!name || !url || !projectId) {
    res.status(400);
    throw new Error('Please provide name, url, and projectId');
  }

  // Basic URL validation
  try {
    new URL(url);
  } catch (err) {
    res.status(400);
    throw new Error('Invalid URL format');
  }

  const monitor = await Monitor.create({
    name,
    url,
    type: type || 'https',
    projectId,
    ownerId: req.user._id,
    frequency: frequency || 5
  });

  await MonitorLog.create({
    monitorId: monitor._id,
    status: 'online',
    message: 'Monitor initialized'
  });

  res.status(201).json(monitor);
});

// @desc Get logs for a monitor
// @route GET /api/monitoring/logs/:monitorId
exports.getMonitorLogs = asyncHandler(async (req, res) => {
  const monitor = await Monitor.findById(req.params.monitorId);
  if (!monitor) {
    res.status(404);
    throw new Error('Monitor not found');
  }

  // Security: Ownership check
  if (monitor.ownerId.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('Not authorized to view these logs');
  }

  const logs = await MonitorLog.find({ monitorId: req.params.monitorId })
    .sort({ timestamp: -1 })
    .limit(50);
  res.json(logs);
});

// @desc Update monitor configuration (name, url, frequency)
// @route PUT /api/monitoring/:id
exports.updateMonitor = asyncHandler(async (req, res) => {
  const { name, url, frequency } = req.body;
  const monitor = await Monitor.findById(req.params.id);

  if (!monitor) {
    res.status(404);
    throw new Error('Monitor not found');
  }

  // Security: Ownership check
  if (monitor.ownerId.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('Not authorized to update this monitor');
  }

  // Basic URL validation if URL is being updated
  if (url) {
    try {
      new URL(url);
    } catch (err) {
      res.status(400);
      throw new Error('Invalid URL format');
    }
  }

  monitor.name = name || monitor.name;
  monitor.url = url || monitor.url;
  monitor.frequency = frequency || monitor.frequency;
  
  const updatedMonitor = await monitor.save();
  res.json(updatedMonitor);
});

// @desc Update monitor status
// @route PUT /api/monitoring/:id/status
exports.updateMonitorStatus = asyncHandler(async (req, res) => {
  const { status, responseTime, message } = req.body;
  const monitor = await Monitor.findById(req.params.id);

  if (!monitor) {
    res.status(404);
    throw new Error('Monitor not found');
  }

  // Security: Ownership check
  if (monitor.ownerId.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('Not authorized to update this monitor');
  }

  monitor.status = status || monitor.status;
  monitor.responseTime = responseTime || monitor.responseTime;
  monitor.lastCheck = Date.now();
  await monitor.save();

  await MonitorLog.create({
    monitorId: monitor._id,
    status: monitor.status,
    responseTime: monitor.responseTime,
    message: message || `Status check: ${monitor.status}`
  });

  res.json(monitor);
});

// @desc Delete monitor
// @route DELETE /api/monitoring/:id
exports.deleteMonitor = asyncHandler(async (req, res) => {
  const monitor = await Monitor.findById(req.params.id);
  
  if (!monitor) {
    res.status(404);
    throw new Error('Monitor not found');
  }

  // Security: Ownership check
  if (monitor.ownerId.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('Not authorized to delete this monitor');
  }

  await monitor.remove();
  await MonitorLog.deleteMany({ monitorId: req.params.id });
  
  res.json({ message: 'Monitor and its logs removed' });
});

// @desc Trigger an immediate health check for a monitor
// @route POST /api/monitoring/:id/check
exports.triggerCheck = asyncHandler(async (req, res) => {
  const { performCheck } = require('../jobs/monitorJob');
  const monitor = await Monitor.findById(req.params.id);

  if (!monitor) {
    res.status(404);
    throw new Error('Monitor not found');
  }

  // Security: Ownership check
  if (monitor.ownerId.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('Not authorized to access this monitor');
  }

  // Perform the real-time check
  await performCheck(monitor);

  // Return the updated monitor with real data
  res.json(monitor);
});

// @desc Get global logs for a project
// @route GET /api/monitoring/logs/global/:projectId
exports.getGlobalLogs = asyncHandler(async (req, res) => {
  const monitors = await Monitor.find({ 
    projectId: req.params.projectId,
    ownerId: req.user._id 
  });
  
  const monitorIds = monitors.map(m => m._id);
  
  const logs = await MonitorLog.find({ monitorId: { $in: monitorIds } })
    .sort({ timestamp: -1 })
    .limit(20);
    
  // Enrich logs with monitor names for easier display
  const enrichedLogs = logs.map(log => {
    const monitor = monitors.find(m => m._id.toString() === log.monitorId.toString());
    return {
      ...log._doc,
      monitorName: monitor ? monitor.name : 'Unknown Node'
    };
  });
  
  res.json(enrichedLogs);
});

