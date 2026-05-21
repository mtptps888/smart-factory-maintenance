const express = require('express');
const router = express.Router();
const axios = require('axios');
const { logger } = require('../utils/logger');

const SQLITE_SERVER = process.env.SQLITE_SERVER_URL || 'http://localhost:6000';

// ==========================================
// Get All Maintenance Records
// ==========================================
router.get('/', async (req, res) => {
  try {
    const response = await axios.get(`${SQLITE_SERVER}/api/maintenance`);
    res.json(response.data);
  } catch (error) {
    logger.error('Get maintenance error:', error);
    res.status(500).json({ error: 'Failed to fetch maintenance records' });
  }
});

// ==========================================
// Get Maintenance by ID
// ==========================================
router.get('/:id', async (req, res) => {
  try {
    const response = await axios.get(`${SQLITE_SERVER}/api/maintenance/${req.params.id}`);
    res.json(response.data);
  } catch (error) {
    logger.error('Get maintenance error:', error);
    res.status(500).json({ error: 'Failed to fetch maintenance record' });
  }
});

// ==========================================
// Create Maintenance Record
// ==========================================
router.post('/', async (req, res) => {
  try {
    const response = await axios.post(`${SQLITE_SERVER}/api/maintenance`, req.body);
    logger.info(`Maintenance record created: ${req.body.machine_id}`);
    res.status(201).json(response.data);
  } catch (error) {
    logger.error('Create maintenance error:', error);
    res.status(500).json({ error: 'Failed to create maintenance record' });
  }
});

// ==========================================
// Update Maintenance Record
// ==========================================
router.put('/:id', async (req, res) => {
  try {
    const response = await axios.put(`${SQLITE_SERVER}/api/maintenance/${req.params.id}`, req.body);
    logger.info(`Maintenance record updated: ${req.params.id}`);
    res.json(response.data);
  } catch (error) {
    logger.error('Update maintenance error:', error);
    res.status(500).json({ error: 'Failed to update maintenance record' });
  }
});

// ==========================================
// Delete Maintenance Record
// ==========================================
router.delete('/:id', async (req, res) => {
  try {
    const response = await axios.delete(`${SQLITE_SERVER}/api/maintenance/${req.params.id}`);
    logger.info(`Maintenance record deleted: ${req.params.id}`);
    res.json(response.data);
  } catch (error) {
    logger.error('Delete maintenance error:', error);
    res.status(500).json({ error: 'Failed to delete maintenance record' });
  }
});

module.exports = router;