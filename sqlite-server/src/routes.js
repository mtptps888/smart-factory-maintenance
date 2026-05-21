const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const dbManager = require('./db-manager');
const { logger } = require('./utils');

// ==========================================
// Users Routes
// ==========================================

// Get all users
router.get('/users', (req, res) => {
  try {
    const users = dbManager.query('SELECT * FROM users WHERE is_active = 1');
    res.json({
      success: true,
      data: users,
      count: users.length
    });
  } catch (error) {
    logger.error('Get users error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get user by ID
router.get('/users/:id', (req, res) => {
  try {
    const user = dbManager.queryOne('SELECT * FROM users WHERE id = ?', [req.params.id]);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ success: true, data: user });
  } catch (error) {
    logger.error('Get user error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Create user
router.post('/users', (req, res) => {
  try {
    const { username, email, password, role, full_name, department } = req.body;
    const id = uuidv4();
    
    dbManager.run(
      `INSERT INTO users (id, username, email, password, role, full_name, department) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [id, username, email, password, role || 'user', full_name, department]
    );
    
    const user = dbManager.queryOne('SELECT * FROM users WHERE id = ?', [id]);
    res.status(201).json({ success: true, data: user });
  } catch (error) {
    logger.error('Create user error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Update user
router.put('/users/:id', (req, res) => {
  try {
    const { username, email, role, full_name, department } = req.body;
    
    dbManager.run(
      `UPDATE users SET username = ?, email = ?, role = ?, full_name = ?, department = ?, updated_at = CURRENT_TIMESTAMP 
       WHERE id = ?`,
      [username, email, role, full_name, department, req.params.id]
    );
    
    const user = dbManager.queryOne('SELECT * FROM users WHERE id = ?', [req.params.id]);
    res.json({ success: true, data: user });
  } catch (error) {
    logger.error('Update user error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Delete user
router.delete('/users/:id', (req, res) => {
  try {
    dbManager.run('UPDATE users SET is_active = 0 WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: 'User deleted' });
  } catch (error) {
    logger.error('Delete user error:', error);
    res.status(500).json({ error: error.message });
  }
});

// ==========================================
// Machines Routes
// ==========================================

// Get all machines
router.get('/machines', (req, res) => {
  try {
    const machines = dbManager.query('SELECT * FROM machines');
    res.json({ success: true, data: machines, count: machines.length });
  } catch (error) {
    logger.error('Get machines error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get machine by ID
router.get('/machines/:id', (req, res) => {
  try {
    const machine = dbManager.queryOne('SELECT * FROM machines WHERE id = ?', [req.params.id]);
    if (!machine) {
      return res.status(404).json({ error: 'Machine not found' });
    }
    res.json({ success: true, data: machine });
  } catch (error) {
    logger.error('Get machine error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Create machine
router.post('/machines', (req, res) => {
  try {
    const { name, code, type, location, manufacturer, model, serial_number, installation_date } = req.body;
    const id = uuidv4();
    
    dbManager.run(
      `INSERT INTO machines (id, name, code, type, location, manufacturer, model, serial_number, installation_date) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [id, name, code, type, location, manufacturer, model, serial_number, installation_date]
    );
    
    const machine = dbManager.queryOne('SELECT * FROM machines WHERE id = ?', [id]);
    res.status(201).json({ success: true, data: machine });
  } catch (error) {
    logger.error('Create machine error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Update machine
router.put('/machines/:id', (req, res) => {
  try {
    const { name, code, type, location, manufacturer, model, serial_number, status, description } = req.body;
    
    dbManager.run(
      `UPDATE machines SET name = ?, code = ?, type = ?, location = ?, manufacturer = ?, model = ?, serial_number = ?, status = ?, description = ?, updated_at = CURRENT_TIMESTAMP 
       WHERE id = ?`,
      [name, code, type, location, manufacturer, model, serial_number, status, description, req.params.id]
    );
    
    const machine = dbManager.queryOne('SELECT * FROM machines WHERE id = ?', [req.params.id]);
    res.json({ success: true, data: machine });
  } catch (error) {
    logger.error('Update machine error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Delete machine
router.delete('/machines/:id', (req, res) => {
  try {
    dbManager.run('DELETE FROM machines WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: 'Machine deleted' });
  } catch (error) {
    logger.error('Delete machine error:', error);
    res.status(500).json({ error: error.message });
  }
});

// ==========================================
// Maintenance Records Routes
// ==========================================

// Get all maintenance records
router.get('/maintenance', (req, res) => {
  try {
    const records = dbManager.query(`
      SELECT m.*, mach.name as machine_name, u.full_name as technician_name 
      FROM maintenance_records m 
      LEFT JOIN machines mach ON m.machine_id = mach.id 
      LEFT JOIN users u ON m.technician_id = u.id
    `);
    res.json({ success: true, data: records, count: records.length });
  } catch (error) {
    logger.error('Get maintenance records error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get maintenance by ID
router.get('/maintenance/:id', (req, res) => {
  try {
    const record = dbManager.queryOne(
      `SELECT m.*, mach.name as machine_name, u.full_name as technician_name 
       FROM maintenance_records m 
       LEFT JOIN machines mach ON m.machine_id = mach.id 
       LEFT JOIN users u ON m.technician_id = u.id 
       WHERE m.id = ?`,
      [req.params.id]
    );
    if (!record) {
      return res.status(404).json({ error: 'Maintenance record not found' });
    }
    res.json({ success: true, data: record });
  } catch (error) {
    logger.error('Get maintenance error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Create maintenance record
router.post('/maintenance', (req, res) => {
  try {
    const { machine_id, maintenance_type, description, technician_id, start_date, end_date, notes, parts_replaced, cost } = req.body;
    const id = uuidv4();
    
    dbManager.run(
      `INSERT INTO maintenance_records (id, machine_id, maintenance_type, description, technician_id, start_date, end_date, notes, parts_replaced, cost) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [id, machine_id, maintenance_type, description, technician_id, start_date, end_date, notes, parts_replaced, cost]
    );
    
    const record = dbManager.queryOne('SELECT * FROM maintenance_records WHERE id = ?', [id]);
    res.status(201).json({ success: true, data: record });
  } catch (error) {
    logger.error('Create maintenance error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Update maintenance record
router.put('/maintenance/:id', (req, res) => {
  try {
    const { maintenance_type, description, technician_id, start_date, end_date, status, notes, parts_replaced, cost } = req.body;
    
    dbManager.run(
      `UPDATE maintenance_records SET maintenance_type = ?, description = ?, technician_id = ?, start_date = ?, end_date = ?, status = ?, notes = ?, parts_replaced = ?, cost = ?, updated_at = CURRENT_TIMESTAMP 
       WHERE id = ?`,
      [maintenance_type, description, technician_id, start_date, end_date, status, notes, parts_replaced, cost, req.params.id]
    );
    
    const record = dbManager.queryOne('SELECT * FROM maintenance_records WHERE id = ?', [req.params.id]);
    res.json({ success: true, data: record });
  } catch (error) {
    logger.error('Update maintenance error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Delete maintenance record
router.delete('/maintenance/:id', (req, res) => {
  try {
    dbManager.run('DELETE FROM maintenance_records WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: 'Maintenance record deleted' });
  } catch (error) {
    logger.error('Delete maintenance error:', error);
    res.status(500).json({ error: error.message });
  }
});

// ==========================================
// Reports Routes
// ==========================================

// Get all reports
router.get('/reports', (req, res) => {
  try {
    const reports = dbManager.query(`
      SELECT r.*, u.full_name as created_by_name 
      FROM reports r 
      LEFT JOIN users u ON r.created_by = u.id
    `);
    res.json({ success: true, data: reports, count: reports.length });
  } catch (error) {
    logger.error('Get reports error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get report by ID
router.get('/reports/:id', (req, res) => {
  try {
    const report = dbManager.queryOne('SELECT * FROM reports WHERE id = ?', [req.params.id]);
    if (!report) {
      return res.status(404).json({ error: 'Report not found' });
    }
    res.json({ success: true, data: report });
  } catch (error) {
    logger.error('Get report error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Create report
router.post('/reports', (req, res) => {
  try {
    const { title, type, content, created_by } = req.body;
    const id = uuidv4();
    
    dbManager.run(
      `INSERT INTO reports (id, title, type, content, created_by) 
       VALUES (?, ?, ?, ?, ?)`,
      [id, title, type, content, created_by]
    );
    
    const report = dbManager.queryOne('SELECT * FROM reports WHERE id = ?', [id]);
    res.status(201).json({ success: true, data: report });
  } catch (error) {
    logger.error('Create report error:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;