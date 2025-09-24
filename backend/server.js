const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const i18n = require('i18n');

//Load env vars
dotenv.config();

//Configure i18n

i18n.configure({
  locales: ['en', 'am', 'or', 'ti'],
  directory: path.join(__dirname, 'locales'),
  defaultLocale: 'en',
  objectNotation: true,
  register: global
});

//import database connection
const connectDB = require('./config/database');
connectDB();

//IMPORT ROUTE FILES
const authRoutes = require('./routes/auth');
const workflowRoutes = require('./routes/workflows');
const paymentRoutes = require('./routes/payments');
const webhookRoutes = require('./routes/webhooks');
const navigationRoutes = require("./routes/navigation");

const { timeStamp } = require('console');

const app = express();

// Body parser middleware

app.use(express.json({limit: '10mb'}));
app.use(express.urlencoded({extended: true, limit: '10mb'}));

//CORS middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));

//i18n middleware
app.use(i18n.init);

//Mount routers
app.use('/api/auth', authRoutes);
app.use('/api/workflows', workflowRoutes);
app.use('/api/payments', paymentRoutes);
app.use("/api/webhooks", webhookRoutes);
app.use("/api/navigation", navigationRoutes);

//Health check endpoint
app.get('/api/health', (req,res) => {
  res.json({
    success: true,
    message: 'Kecho server is running',
    timeStamp: new Date().toISOString()
  });
});

//Error handling middleware (should be last)
app.use(require('./middleware/error'));

//Handle 404
// app.use('*', (req,res) => {
//   res.status(404).json({
//     success: false,
//     message: 'API endpoint not found'
//   });
// });

// Handle 404
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint not found'
  });
});

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`Kecho server running in ${process.env.NODE_ENV} node on port ${PORT}`);
});

//Handle unhandled promise rejections

process.on('unhandledRejection', (err, promise) => {
  console.log('Unhandled Rejection at: ', promise, 'reason:', err);
  server.close(() => {
    process.exit(1);
  });
});

module.exports = app;
