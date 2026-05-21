const express = require('express');
const router = express.Router();

const authRoutes = require('./auth');
const machineRoutes = require('./machines');
const maintenanceRoutes = require('./maintenance');
const reportRoutes = require('./reports');

// Import middleware
const { authMiddleware } = require('../middleware/auth');

// ==========================================
// Public Routes (No Auth Required)
// ==========================================
router.use('/auth', authRoutes);

// ==========================================
// Protected Routes (Auth Required)
// ==========================================
router.use('/machines', authMiddleware, machineRoutes);
router.use('/maintenance', authMiddleware, maintenanceRoutes);
router.use('/reports', authMiddleware, reportRoutes);

module.exports = router;