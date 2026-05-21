#!/usr/bin/env node

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const dbManager = require('./db-manager');
const routes = require('./routes');
const config = require('./config');
const { logger } = require('./utils');

// ==========================================
// Initialize Express App
// ==========================================
const app = express();
const PORT = process.env.PORT || 6000;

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
    service: 'SQLite Server',
    version: '1.0.0'
  });
});

// ==========================================
// API Routes
// ==========================================
app.use('/api', routes);

// ==========================================
// 404 Handler
// ==========================================
app.use((req, res) => {
  res.status(404).json({
    error: 'Route not found',
    path: req.path,
    method: req.method
  });
});

// ==========================================
// Error Handler
// ==========================================
app.use((err, req, res, next) => {
  logger.error('Error:', err);
  
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error',
    status: err.status || 500,
    timestamp: new Date().toISOString()
  });
});

// ==========================================
// Initialize Database
// ==========================================
async function initializeServer() {
  try {
    logger.info('Initializing SQLite Server...');
    
    // Initialize database
    await dbManager.initialize();
    logger.info('✓ Database initialized');
    
    // Start server
    app.listen(PORT, () => {
      logger.info(`╔════════════════════════════════════════╗`);
      logger.info(`║  SQLite Server Started Successfully   ║`);
      logger.info(`╠════════════════════════════════════════╣`);
      logger.info(`║  Port: ${PORT.toString().padEnd(33)}║`);
      logger.info(`║  Environment: ${(process.env.NODE_ENV || 'development').padEnd(25)}║`);
      logger.info(`║  Database: ${(process.env.DATABASE_PATH || './data/factory.db').padEnd(28)}║`);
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
initializeServer();

module.exports = app;