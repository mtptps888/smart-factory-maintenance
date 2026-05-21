const express = require('express');
const router = express.Router();
const axios = require('axios');
const { logger } = require('../utils/logger');

const SQLITE_SERVER = process.env.SQLITE_SERVER_URL || 'http://localhost:6000';

// ==========================================
// Get All Machines
// ==========================================
router.get('/', async (req, res) => {
  try {
    const response = await axios.get(`${SQLITE_SERVER}/api/machines`);
    res.json(response.data);
  } catch (error) {
    logger.error('Get machines error:', error);
    res.status(500).json({ error: 'Failed to fetch machines' });
  }
});

// ==========================================
// Get Machine by ID
// ==========================================
router.get('/:id', async (req, res) => {
  try {
    const response = await axios.get(`${SQLITE_SERVER}/api/machines/${req.params.id}`);
    res.json(response.data);
  } catch (error) {
    logger.error('Get machine error:', error);
    res.status(500).json({ error: 'Failed to fetch machine' });
  }
});

// ==========================================
// Create Machine
// ==========================================
router.post('/', async (req, res) => {
  try {
    const response = await axios.post(`${SQLITE_SERVER}/api/machines`, req.body);
    logger.info(`Machine created: ${req.body.name}`);
    res.status(201).json(response.data);
  } catch (error) {
    logger.error('Create machine error:', error);
    res.status(500).json({ error: 'Failed to create machine' });
  }
});

// ==========================================
// Update Machine
// ==========================================
router.put('/:id', async (req, res) => {
  try {
    const response = await axios.put(`${SQLITE_SERVER}/api/machines/${req.params.id}`, req.body);
    logger.info(`Machine updated: ${req.params.id}`);
    res.json(response.data);
  } catch (error) {
    logger.error('Update machine error:', error);
    res.status(500).json({ error: 'Failed to update machine' });
  }
});

// ==========================================
// Delete Machine
// ==========================================
router.delete('/:id', async (req, res) => {
  try {
    const response = await axios.delete(`${SQLITE_SERVER}/api/machines/${req.params.id}`);
    logger.info(`Machine deleted: ${req.params.id}`);
    res.json(response.data);
  } catch (error) {
    logger.error('Delete machine error:', error);
    res.status(500).json({ error: 'Failed to delete machine' });
  }
});

module.exports = router;