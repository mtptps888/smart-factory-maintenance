const express = require('express');
const router = express.Router();
const axios = require('axios');
const { logger } = require('../utils/logger');

const SQLITE_SERVER = process.env.SQLITE_SERVER_URL || 'http://localhost:6000';

// ==========================================
// Get All Reports
// ==========================================
router.get('/', async (req, res) => {
  try {
    const response = await axios.get(`${SQLITE_SERVER}/api/reports`);
    res.json(response.data);
  } catch (error) {
    logger.error('Get reports error:', error);
    res.status(500).json({ error: 'Failed to fetch reports' });
  }
});

// ==========================================
// Get Report by ID
// ==========================================
router.get('/:id', async (req, res) => {
  try {
    const response = await axios.get(`${SQLITE_SERVER}/api/reports/${req.params.id}`);
    res.json(response.data);
  } catch (error) {
    logger.error('Get report error:', error);
    res.status(500).json({ error: 'Failed to fetch report' });
  }
});

// ==========================================
// Create Report
// ==========================================
router.post('/', async (req, res) => {
  try {
    const response = await axios.post(`${SQLITE_SERVER}/api/reports`, {
      ...req.body,
      created_by: req.user.id
    });
    logger.info(`Report created: ${req.body.title}`);
    res.status(201).json(response.data);
  } catch (error) {
    logger.error('Create report error:', error);
    res.status(500).json({ error: 'Failed to create report' });
  }
});

module.exports = router;