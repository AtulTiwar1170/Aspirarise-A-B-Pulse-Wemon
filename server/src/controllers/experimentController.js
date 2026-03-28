const Experiment = require('../models/Experiment');
const Event = require('../models/Event');
const asyncHandler = require('../utils/asyncHandler');
const llmService = require('../services/llmService');

// @desc Start an experiment
exports.createExperiment = asyncHandler(async (req, res) => {
  const experiment = await Experiment.create({ ...req.body, owner: req.user._id });
  res.status(201).json(experiment);
});

// @desc Generate Report via LLM
exports.getExperimentReport = asyncHandler(async (req, res) => {
  const experiment = await Experiment.findById(req.params.id);
  if (!experiment) {
    res.status(404);
    throw new Error('Experiment not found');
  }

  // Fetch some mock analytics summary for the LLM
  const analyticsSummary = "Users in variant B spent 15% more time on the pricing page.";
  
  const report = await llmService.generateReport(experiment, analyticsSummary);
  res.json({ report });
});

// @desc Conclude Experiment & Calculate Winners
exports.concludeExperiment = asyncHandler(async (req, res) => {
    // Logic to calculate conversion rates and statistical lift...
    const experiment = await Experiment.findById(req.params.id);
    experiment.status = 'concluded';
    // Mock calculations
    experiment.results = {
        winningVariant: 'Variant B',
        lift: 12.5,
        variantPerformance: [
            { variant: 'Control', conversions: 50, exposures: 1000, rate: 5 },
            { variant: 'Variant B', conversions: 80, exposures: 1000, rate: 8 }
        ]
    };
    await experiment.save();
    res.json(experiment);
});
