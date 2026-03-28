const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const { connectRedis } = require('./config/redis');
const errorHandler = require('./middleware/errorHandler');
const startDailyReportJob = require('./jobs/reportJob');
const { startMonitorJob } = require('./jobs/monitorJob');
const contactRoutes = require('./routes/contactRoutes');

// Load environment variables
dotenv.config();

const app = express();

// Disable etag to prevent 304 status during development
app.disable('etag');

// Connect to Databases
connectDB();
connectRedis();

// Start Background Jobs
startDailyReportJob();
startMonitorJob();


// Middleware
app.use(express.json());

// Enhanced CORS configuration
app.use(cors({
  origin: process.env.CLIENT_URL || true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));

// Configure Helmet to allow cross-origin requests
app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" },
  contentSecurityPolicy: false // Disable CSP for simpler development if needed, or leave it as default
}));

app.use(morgan('dev'));

const { serveSDK } = require('./controllers/sdkController');

// ... (middleware)

// Professional SDK Endpoint
app.get('/sdk', serveSDK);
app.get('/api/sdk', serveSDK);

// Professionalized Root Routes (formerly /api/...)
app.use('/auth', require('./routes/authRoutes'));
app.use('/flags', require('./routes/flagRoutes'));
app.use('/analytics', require('./routes/analyticsRoutes'));
app.use('/experiments', require('./routes/experimentRoutes'));
app.use('/notifications', require('./routes/notificationRoutes'));
app.use('/public', require('./routes/publicRoutes'));
app.use('/ai', require('./routes/aiRoutes'));
app.use('/projects', require('./routes/projectRoutes'));
app.use('/billing', require('./routes/billingRoutes'));
app.use('/monitoring', require('./routes/monitorRoutes'));
app.use('/contact', contactRoutes);


app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Platform is healthy' });
});

// Error Handling
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
