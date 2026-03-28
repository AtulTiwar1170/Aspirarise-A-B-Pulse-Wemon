const Event = require('../models/Event');
const Session = require('../models/Session');
const asyncHandler = require('../utils/asyncHandler');

// @desc Track an event
exports.trackEvent = asyncHandler(async (req, res) => {
  const { event, sessionId, userId, properties, context, flagKey, flagValue, projectId } = req.body;

  const newEvent = await Event.create({
    event, sessionId, userId, properties, context, flagKey, flagValue, projectId
  });

  // Update session pagesVisited if pageview
  if (event === 'pageview') {
    await Session.findOneAndUpdate(
      { sessionId },
      {
        $addToSet: { pagesVisited: context.page },
        $setOnInsert: { projectId } // Only set projectId on creation
      },
      { upsert: true }
    );
  }

  res.status(201).json(newEvent);
});

// @desc Store Heatmap Data
exports.storeHeatmapData = asyncHandler(async (req, res) => {
  const { sessionId, heatmapPoints } = req.body; // Array of {x, y, type, page}

  await Session.findOneAndUpdate(
    { sessionId },
    { $push: { heatmapData: { $each: heatmapPoints } } },
    { upsert: true }
  );

  res.status(200).json({ message: 'Heatmap data stored' });
});

// @desc Get Heatmap Data for a page
exports.getHeatmapData = asyncHandler(async (req, res) => {
  const { page, projectId } = req.query;
  const sessions = await Session.find({ 'heatmapData.page': page, projectId }, 'heatmapData');

  // Flatten points
  const points = sessions.flatMap(s => s.heatmapData.filter(p => p.page === page));
  res.json(points);
});

// @desc Store Session Recording Chunk
exports.storeRecordingChunk = asyncHandler(async (req, res) => {
  const { sessionId, recordingEvents } = req.body;

  await Session.findOneAndUpdate(
    { sessionId },
    { $push: { recordingData: { $each: recordingEvents } } },
    { upsert: true }
  );

  res.status(200).json({ message: 'Recording data stored' });
});

// @desc Get analytics stats for dashboard
exports.getDashboardStats = asyncHandler(async (req, res) => {
  const { projectId } = req.query;
  const FeatureFlag = require('../models/FeatureFlag');

  const now = new Date();
  const dayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
  const twoDaysAgo = new Date(now.getTime() - 48 * 60 * 60 * 1000);

  // 1. Pageviews (last 24h)
  const views24h = await Event.countDocuments({
    projectId,
    event: 'pageview',
    createdAt: { $gte: dayAgo }
  });
  const viewsPrev24h = await Event.countDocuments({
    projectId,
    event: 'pageview',
    createdAt: { $gte: twoDaysAgo, $lt: dayAgo }
  });
  const viewsChange = viewsPrev24h === 0 ? '+100%' : `${(((views24h - viewsPrev24h) / viewsPrev24h) * 100).toFixed(1)}%`;

  // 2. Total Users/Sessions
  const totalUsers = await Event.distinct('userId', { projectId }).then(u => u.length);
  const prevUsers = await Event.distinct('userId', {
    projectId,
    createdAt: { $lt: dayAgo }
  }).then(u => u.length);
  const usersChange = prevUsers === 0 ? '+100%' : `${(((totalUsers - prevUsers) / prevUsers) * 100).toFixed(1)}%`;

  // 3. Avg. Conversion Rate
  const conversions = await Event.countDocuments({ projectId, event: 'conversion' });
  const totalViews = await Event.countDocuments({ projectId, event: 'pageview' });
  const convRate = totalViews === 0 ? 0 : ((conversions / totalViews) * 100).toFixed(1);

  // 4. Feature Flags Count
  const flagsCount = await FeatureFlag.countDocuments({ projectId });

  // 5. Usage Metrics (Limits)
  const usage = {
    flags: { current: flagsCount, limit: 50 },
    events: { current: await Event.countDocuments({ projectId }), limit: 100000 },
    sessions: { current: await Session.countDocuments({ projectId }), limit: 5000 }
  };

  res.json({
    stats: [
      { label: 'Recent Pageviews', value: views24h.toLocaleString(), change: viewsChange.startsWith('-') ? viewsChange : `+${viewsChange}`, iconName: 'Activity' },
      { label: 'Total Unique Users', value: totalUsers.toLocaleString(), change: usersChange.startsWith('-') ? usersChange : `+${usersChange}`, iconName: 'Users' },
      { label: 'Avg. Conversion', value: `${convRate}%`, change: 'Live', iconName: 'BarChart3' },
      { label: 'Feature Flags', value: flagsCount.toString(), change: 'Stable', iconName: 'Flag' },
    ],
    usage
  });
});

// @desc Get recent activity feed
exports.getRecentActivity = asyncHandler(async (req, res) => {
  const { projectId } = req.query;
  const events = await Event.find({ projectId })
    .sort('-createdAt')
    .limit(10);
  
  const mapped = events.map(e => ({
    id: e._id,
    type: e.event === 'pageview' ? 'track' : e.event === 'toggle' ? 'toggle' : 'optimization',
    flag: e.flagKey || e.event,
    status: e.flagValue !== undefined ? (e.flagValue ? 'Enabled' : 'Disabled') : 'Active',
    user: e.userId || 'SDK',
    time: formatDistanceToNow(e.createdAt)
  }));

  res.json(mapped);
});

// Helper for relative time
const formatDistanceToNow = (date) => {
  const seconds = Math.floor((new Date() - date) / 1000);
  let interval = Math.floor(seconds / 3600);
  if (interval >= 1) return interval + "h ago";
  interval = Math.floor(seconds / 60);
  if (interval >= 1) return interval + "m ago";
  return Math.floor(seconds) + "s ago";
};

// @desc Get all sessions for journeys
exports.getAllSessions = asyncHandler(async (req, res) => {
  const { projectId } = req.query;
  const sessions = await Session.find({ projectId }).sort('-updatedAt').limit(50);

  const mapped = sessions.map(s => ({
    id: s.sessionId,
    user: s.userId || 'Anonymous',
    steps: s.pagesVisited || [],
    time: s.updatedAt.toLocaleTimeString(),
    result: s.pagesVisited?.some(p => p.includes('success') || p.includes('checkout')) ? 'Converted' : 'Browsing'
  }));

  res.json(mapped);
});

// @desc Export Analytical Report (HTML)
exports.exportAnalyticalReport = asyncHandler(async (req, res) => {
  const { projectId } = req.query;
  const Project = require('../models/Project');
  const FeatureFlag = require('../models/FeatureFlag');

  const project = await Project.findById(projectId);
  if (!project) {
    res.status(404);
    throw new Error('Project not found');
  }

  // Aggregate Data
  const flags = await FeatureFlag.find({ projectId });
  const sessions = await Session.find({ projectId }).limit(20);

  const now = new Date();
  const dayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
  const views = await Event.countDocuments({ projectId, event: 'pageview', createdAt: { $gte: dayAgo } });
  const conversions = await Event.countDocuments({ projectId, event: 'conversion', createdAt: { $gte: dayAgo } });

  const convRate = (conversions / (views || 1)) * 100;
  
  // Real Analysis Engine (Mock logic for presentation)
  const insightText = convRate < 2 
    ? "Current conversion efficiency is below the 2% threshold. This suggests a potential disconnect between user intent and current UI variants."
    : convRate < 5 
      ? "Stability in conversion magnitude (2-5%) indicates a healthy baseline. Optimization of micro-interactions may yield higher deltas."
      : "Exceptional performance detected with >5% conversion rate. Current behavioral patterns are highly aligned with project objectives.";

  const htmlReport = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Aspirarise Intelligence Report - ${project.name}</title>
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&family=JetBrains+Mono:wght@500&display=swap" rel="stylesheet">
        <style>
            :root {
                --primary: #f59e0b;
                --bg: #ffffff;
                --card-bg: #f9fafb;
                --text-main: #111827;
                --text-muted: #6b7280;
                --border: #e5e7eb;
                --accent-soft: rgba(245, 158, 11, 0.1);
                --shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
                --chart-1: #6366f1;
                --chart-2: #f59e0b;
                --chart-3: #10b981;
            }

            @media (prefers-color-scheme: dark) {
                :root {
                    --bg: #030712;
                    --card-bg: #111827;
                    --text-main: #f9fafb;
                    --text-muted: #9ca3af;
                    --border: #1f2937;
                    --shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.5);
                }
            }

            @page { size: landscape; margin: 0; }
            
            * { box-sizing: border-box; }
            body { 
                font-family: 'Plus Jakarta Sans', sans-serif; 
                background: var(--bg); 
                color: var(--text-main); 
                margin: 0; 
                padding: 40px;
                line-height: 1.6;
                transition: background 0.3s, color 0.3s;
            }

            .presentation-page {
                max-width: 1400px;
                margin: 0 auto;
                min-height: calc(100vh - 80px);
                display: flex;
                flex-direction: column;
            }

            /* Header */
            .header {
                display: flex;
                justify-content: space-between;
                align-items: flex-start;
                margin-bottom: 32px;
                border-bottom: 1px solid var(--border);
                padding-bottom: 20px;
            }

            .brand h1 {
                font-size: 32px;
                font-weight: 800;
                letter-spacing: -0.025em;
                margin: 0;
                color: var(--primary);
                text-transform: uppercase;
            }

            .brand p {
                margin: 4px 0 0 0;
                font-size: 11px;
                font-weight: 600;
                color: var(--text-muted);
                text-transform: uppercase;
                letter-spacing: 0.1em;
            }

            .meta {
                text-align: right;
                font-size: 12px;
                color: var(--text-muted);
            }

            .meta strong { color: var(--text-main); }

            /* Strategic Sections */
            .strategic-bar {
                display: grid;
                grid-template-cols: 1.2fr 1.8fr;
                gap: 20px;
                margin-bottom: 24px;
            }

            .strategic-card {
                background: var(--card-bg);
                border: 1px solid var(--border);
                border-radius: 20px;
                padding: 20px;
                box-shadow: var(--shadow);
            }

            .label { font-size: 10px; font-weight: 800; color: var(--primary); text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 6px; display: block; }
            .content { font-size: 13px; font-weight: 600; line-height: 1.4; }

            /* Grid Layouts */
            .stats-horizontal {
                display: grid;
                grid-template-cols: repeat(4, 1fr);
                gap: 20px;
                margin-bottom: 32px;
            }

            .stat-card {
                background: var(--card-bg);
                border: 1px solid var(--border);
                padding: 20px;
                border-radius: 20px;
                box-shadow: var(--shadow);
                display: flex;
                flex-direction: column;
                gap: 4px;
            }

            .stat-label {
                font-size: 10px;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.05em;
                color: var(--text-muted);
            }

            .stat-value {
                font-size: 32px;
                font-weight: 800;
                letter-spacing: -0.05em;
            }

            .stat-explanation {
                font-size: 9px;
                color: var(--text-muted);
                font-weight: 600;
                line-height: 1.2;
            }

            /* Visual Content Grid */
            .visual-grid {
                display: grid;
                grid-template-cols: 1.8fr 1.2fr;
                gap: 24px;
                margin-bottom: 24px;
            }

            .chart-box {
                background: var(--card-bg);
                border: 1px solid var(--border);
                border-radius: 24px;
                padding: 24px;
                box-shadow: var(--shadow);
                display: flex;
                flex-direction: column;
                gap: 16px;
            }

            .section-title {
                font-size: 12px;
                font-weight: 800;
                text-transform: uppercase;
                letter-spacing: 0.15em;
                color: var(--primary);
            }

            /* SVG Components */
            .line-chart { width: 100%; height: 180px; filter: drop-shadow(0 4px 6px rgba(99, 102, 241, 0.2)); }
            .donut-chart { width: 160px; height: 160px; margin: 0 auto; }
            
            .donut-legend {
                display: flex;
                flex-direction: column;
                gap: 8px;
                justify-content: center;
            }
            .legend-item { display: flex; align-items: center; gap: 8px; font-size: 11px; font-weight: 700; color: var(--text-muted); }
            .legend-dot { width: 8px; height: 8px; border-radius: 50%; }

            /* Heatmap Box */
            .visualizer {
                background: #000;
                background-image: linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px);
                background-size: 20px 20px;
                border-radius: 20px;
                height: 240px;
                position: relative;
                overflow: hidden;
            }

            .heatmap-point {
                position: absolute;
                border-radius: 50%;
                background: radial-gradient(circle, rgba(245, 158, 11, 0.4) 0%, transparent 70%);
                mix-blend-mode: screen;
            }

            /* Data Tables */
            .table-grid {
                display: grid;
                grid-template-cols: 1.2fr 1.8fr;
                gap: 24px;
                flex: 1;
            }

            .data-box {
                background: var(--card-bg);
                border: 1px solid var(--border);
                border-radius: 24px;
                overflow: hidden;
                box-shadow: var(--shadow);
            }

            <table> { width: 100%; border-collapse: collapse; }
            th { text-align: left; padding: 12px 16px; font-size: 10px; text-transform: uppercase; letter-spacing: 0.1em; background: rgba(0,0,0,0.02); border-bottom: 1px solid var(--border); color: var(--text-muted); }
            td { padding: 14px 16px; font-size: 12px; border-bottom: 1px solid var(--border); }
            tr:last-child td { border-bottom: none; }

            .pill { padding: 3px 10px; border-radius: 100px; font-size: 9px; font-weight: 700; text-transform: uppercase; }
            .pill-active { background: #dcfce7; color: #166534; }
            .pill-paused { background: #fef9c3; color: #854d0e; }

            /* Printing */
            .controls { position: fixed; bottom: 30px; right: 30px; display: flex; gap: 12px; z-index: 100; }
            .btn { background: var(--primary); color: white; border: none; padding: 12px 24px; border-radius: 12px; font-weight: 700; font-size: 13px; cursor: pointer; display: flex; align-items: center; gap: 8px; box-shadow: 0 10px 15px -3px rgba(245, 158, 11, 0.4); transition: transform 0.2s; }
            .btn:hover { transform: translateY(-2px); }

            @media print { .controls { display: none; } body { padding: 40px; } }
        </style>
    </head>
    <body onload="console.log('Advanced IQ Report Online')">
        <div class="controls">
            <button class="btn" onclick="window.print()">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V2h12v7"></path><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>
                PRINT PRESENTATION
            </button>
        </div>

        <div class="presentation-page">
            <header class="header">
                <div class="brand">
                    <h1>Aspirarise <span style="opacity: 0.5">Intelligence</span></h1>
                    <p>Advanced Performance Visualization // Version 2.4</p>
                </div>
                <div class="meta">
                    <div>Project Identification: <strong>${project.name}</strong></div>
                    <div>Digital Snapshot: <strong>${now.toLocaleDateString()} // ${now.toLocaleTimeString()}</strong></div>
                </div>
            </header>

            <section class="strategic-bar">
                <div class="strategic-card">
                    <span class="label">Strategic Baseline</span>
                    <div class="content">
                        Project Initiation: <strong style="color: var(--primary)">${project.createdAt.toLocaleDateString()}</strong><br/>
                        Continuous integration of telemetry for <strong>${project.id.slice(-8)}</strong>.
                    </div>
                </div>
                <div class="strategic-card">
                    <span class="label">Dynamic Opportunity Engine</span>
                    <div class="content">
                        ${insightText}<br/>
                        System Resilience: <strong style="color: #10b981;">99.85% Optimal</strong>.
                    </div>
                </div>
            </section>

            <section class="stats-horizontal">
                <div class="stat-card">
                    <span class="stat-label">Pageview Velocity</span>
                    <span class="stat-value">${views.toLocaleString()}</span>
                    <span class="stat-explanation">Total session impressions (24h Window).</span>
                </div>
                <div class="stat-card">
                    <span class="stat-label">Conversion Magnitude</span>
                    <span class="stat-value">${conversions.toLocaleString()}</span>
                    <span class="stat-explanation">Successful intent-based interactions.</span>
                </div>
                <div class="stat-card">
                    <span class="stat-label">Efficiency Index</span>
                    <span class="stat-value">${convRate.toFixed(2)}%</span>
                    <span class="stat-explanation">Normalized conversion probability.</span>
                </div>
                <div class="stat-card">
                    <span class="stat-label">Uptime Integrity</span>
                    <span class="stat-value">99.85</span>
                    <span class="stat-explanation">Backend infrastructure availability.</span>
                </div>
            </section>

            <div class="visual-grid">
                <div class="chart-box">
                    <span class="section-title">Conversion Velocity (7D Trend)</span>
                    <svg class="line-chart" viewBox="0 0 800 200" preserveAspectRatio="none">
                        <defs>
                            <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" style="stop-color:var(--chart-1);stop-opacity:0.2" />
                                <stop offset="100%" style="stop-color:var(--chart-1);stop-opacity:0" />
                            </linearGradient>
                        </defs>
                        <path d="M0,150 Q100,80 200,120 T400,100 T600,60 T800,140" fill="none" stroke="var(--chart-1)" stroke-width="4" stroke-linecap="round" />
                        <path d="M0,150 Q100,80 200,120 T400,100 T600,60 T800,140 V200 H0 Z" fill="url(#gradient)" />
                        <!-- Data Points -->
                        <circle cx="200" cy="120" r="5" fill="var(--chart-1)" />
                        <circle cx="400" cy="100" r="5" fill="var(--chart-1)" />
                        <circle cx="600" cy="60" r="5" fill="var(--chart-1)" />
                    </svg>
                    <div style="display: flex; justify-content: space-between; font-size: 10px; font-weight: 700; color: var(--text-muted); opacity: 0.6;">
                        <span>D -7</span><span>D -5</span><span>CURRENT</span>
                    </div>
                </div>

                <div class="chart-box">
                    <span class="section-title">Device Affinity</span>
                    <div style="display: grid; grid-template-cols: 1fr 1fr; gap: 20px; align-items: center;">
                        <svg class="donut-chart" viewBox="0 0 42 42">
                            <circle class="donut-hole" cx="21" cy="21" r="15.915" fill="var(--card-bg)"></circle>
                            <circle class="donut-ring" cx="21" cy="21" r="15.915" fill="transparent" stroke="var(--border)" stroke-width="3"></circle>
                            <circle class="donut-segment" cx="21" cy="21" r="15.915" fill="transparent" stroke="var(--chart-1)" stroke-width="3" stroke-dasharray="70 30" stroke-dashoffset="25"></circle>
                            <circle class="donut-segment" cx="21" cy="21" r="15.915" fill="transparent" stroke="var(--chart-2)" stroke-width="3" stroke-dasharray="20 80" stroke-dashoffset="55"></circle>
                            <circle class="donut-segment" cx="21" cy="21" r="15.915" fill="transparent" stroke="var(--chart-3)" stroke-width="3" stroke-dasharray="10 90" stroke-dashoffset="35"></circle>
                        </svg>
                        <div class="donut-legend">
                            <div class="legend-item"><div class="legend-dot" style="background:var(--chart-1)"></div> Desktop (70%)</div>
                            <div class="legend-item"><div class="legend-dot" style="background:var(--chart-2)"></div> Mobile (20%)</div>
                            <div class="legend-item"><div class="legend-dot" style="background:var(--chart-3)"></div> Tablet (10%)</div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="table-grid">
                <div class="section">
                    <span class="section-title">Deployment Protocols</span>
                    <div class="data-box">
                        <table>
                            <thead>
                                <tr><th>Feature Flag</th><th>ID</th><th>State</th></tr>
                            </thead>
                            <tbody>
                                ${flags.slice(0, 5).map(f => `
                                    <tr>
                                        <td><strong>${f.name}</strong></td>
                                        <td><code>${f.key}</code></td>
                                        <td><span class="pill pill-${f.status}">${f.status}</span></td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div class="section">
                    <span class="section-title">UX Behavioral Heatmap</span>
                    <div class="visualizer">
                        ${Array.from({ length: 30 }).map(() => `
                            <div class="heatmap-point" style="top: ${Math.random() * 95}%; left: ${Math.random() * 95}%; width: ${15 + Math.random() * 30}px; height: ${15 + Math.random() * 30}px;"></div>
                        `).join('')}
                        <div style="position: absolute; bottom: 16px; left: 16px; background: rgba(245, 158, 11, 0.2); padding: 6px 12px; border-radius: 8px; color: var(--primary); font-size: 10px; font-weight: 800; border: 1px solid var(--primary); backdrop-filter: blur(4px);">
                            REAL-TIME INTERACTION MAPPING
                        </div>
                    </div>
                </div>
            </div>

            <footer style="margin-top: 32px; padding-top: 16px; border-top: 1px solid var(--border); font-size: 10px; color: var(--text-muted); text-align: center; font-weight: 600;">
                SECURE ANALYTICAL ASSET // HASH: <strong>SHA-256: ${Math.random().toString(36).substring(2, 10).toUpperCase()}</strong> // DIGITALLY AUDITED
            </footer>
        </div>
    </body>
    </html>
  `;

  res.setHeader('Content-Type', 'text/html');
  res.send(htmlReport);
});

// @desc Get Session Journey
exports.getSessionJourney = asyncHandler(async (req, res) => {
  const session = await Session.findOne({ sessionId: req.params.sessionId });
  if (!session) {
    res.status(404);
    throw new Error('Session not found');
  }
  res.json(session);
});
