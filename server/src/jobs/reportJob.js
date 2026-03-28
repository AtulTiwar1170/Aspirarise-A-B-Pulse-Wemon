const cron = require('node-cron');
const User = require('../models/User');
const Project = require('../models/Project');
const Event = require('../models/Event');
const FeatureFlag = require('../models/FeatureFlag');
const { sendDailyReport } = require('../services/emailService');

const startDailyReportJob = () => {
  // Run every day at midnight: '0 0 * * *'
  // For testing purposes, you might want to run it more frequently (e.g., every minute: '*/1 * * * *')
  // But we'll stick to the 24h requirement.
  cron.schedule('0 0 * * *', async () => {
    console.log('[Cron] Running Daily Performance Sensor...');
    
    try {
      // 1. Find all users who want email alerts
      const users = await User.find({ 'preferences.emailAlerts': true });
      
      for (const user of users) {
        // 2. Find all projects for this user
        const projects = await Project.find({ owner: user._id });
        const dayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
        
        const projectSummaries = [];
        
        for (const project of projects) {
          // 3. Aggregate stats for the last 24h
          const pageviews = await Event.countDocuments({
            projectId: project._id,
            event: 'pageview',
            createdAt: { $gte: dayAgo }
          });
          
          const conversions = await Event.countDocuments({
            projectId: project._id,
            event: 'conversion',
            createdAt: { $gte: dayAgo }
          });
          
          const activeFlags = await FeatureFlag.countDocuments({
            projectId: project._id,
            status: 'Active'
          });
          
          projectSummaries.push({
            name: project.name,
            stats: {
              pageviews,
              conversions,
              activeFlags
            }
          });
        }
        
        if (projectSummaries.length > 0) {
          // 4. Send the email
          await sendDailyReport(user.email, user.name, projectSummaries);
          console.log(`[Cron] Sent daily report to ${user.email}`);
        }
      }
    } catch (error) {
      console.error('[Cron] Error running daily report job:', error);
    }
  });
};

module.exports = startDailyReportJob;
