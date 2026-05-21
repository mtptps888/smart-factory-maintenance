#!/usr/bin/env node

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const routes = require('./routes');
const config = require('./config/constants');
const { logger } = require('./utils/logger');
const errorHandler = require('./middleware/errorHandler');

// ==========================================
// Initialize Express App
// ==========================================
const app = express();
const PORT = process.env.PORT || 5000;

// ==========================================
// Middleware
// ==========================================
app.use(helmet());
app.use(compression());
app.use(cors(config.corsOptions));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));
app.use(morgan(':remote-addr - :remote-user [:date[clf]] ":method :url HTTP/:http-version" :status :res[content-length] ":referrer" ":user-agent" :response-time ms'));

// ==========================================
// Create Logs Directory
// ==========================================
const logsDir = path.join(__dirname, '../logs');
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true });
}

// ==========================================
// Health Check Route
// ==========================================
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    service: 'Smart Factory Backend API',
    version: '1.0.0'
  });
});

// ==========================================
// API Routes
// ==========================================
app.use('/api', routes);

// ==========================================
// Static Files (Frontend Build)
// ==========================================
const frontendPath = path.join(__dirname, '../../smart-factory-maintenance/frontend/build');
if (fs.existsSync(frontendPath)) {
  app.use(express.static(frontendPath));
  
  // SPA fallback
  app.get('*', (req, res) => {
    res.sendFile(path.join(frontendPath, 'index.html'));
  });
}

// ==========================================
// Error Handler
// ==========================================
app.use(errorHandler);

// ==========================================
// Start Server
// ==========================================
async function startServer() {
  try {
    logger.info('Initializing Smart Factory Backend...');
    
    app.listen(PORT, () => {
      logger.info(`╔════════════════════════════════════════╗`);
      logger.info(`║  Backend API Started Successfully     ║`);
      logger.info(`╠════════════════════════════════════════╣`);
      logger.info(`║  Port: ${PORT.toString().padEnd(33)}║`);
      logger.info(`║  Environment: ${(process.env.NODE_ENV || 'development').padEnd(25)}║`);
      logger.info(`║  API Prefix: /api${' '.repeat(30)}║`);
      logger.info(`║  Time: ${new Date().toLocaleString().padEnd(32)}║`);
      logger.info(`╚════════════════════════════════════════╝`);
    });
  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
}

// ==========================================
// Graceful Shutdown
// ==========================================
process.on('SIGTERM', () => {
  logger.info('SIGTERM received, shutting down gracefully...');
  process.exit(0);
});

process.on('SIGINT', () => {
  logger.info('SIGINT received, shutting down gracefully...');
  process.exit(0);
});

// ==========================================
// Start Server
// ==========================================
startServer();

module.exports = app;