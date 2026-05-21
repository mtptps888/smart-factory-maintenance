import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FiX } from 'react-icons/fi';
import './Maintenance.css';

function MaintenanceForm({ onClose, recordId }) {
  const [formData, setFormData] = useState({
    machine_id: '',
    maintenance_type: '',
    description: '',
    technician_id: '',
    start_date: '',
    end_date: '',
    status: 'pending',
    notes: '',
    parts_replaced: '',
    cost: ''
  });
  const [machines, setMachines] = useState([]);
  const [technicians, setTechnicians] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchMachinesAndTechnicians();
    if (recordId) {
      fetchRecord();
    }
  }, [recordId]);

  const fetchMachinesAndTechnicians = async () => {
    try {
      const token = localStorage.getItem('token');
      const [machinesRes, usersRes] = await Promise.all([
        axios.get('/api/machines', { headers: { Authorization: `Bearer ${token}` } }),
        axios.get('/api/users', { headers: { Authorization: `Bearer ${token}` } })
      ]);
      setMachines(machinesRes.data.data);
      setTechnicians(usersRes.data.data);
    } catch (err) {
      setError('Failed to load data');
    }
  };

  const fetchRecord = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`/api/maintenance/${recordId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setFormData(response.data.data);
    } catch (err) {
      setError('Failed to load record');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const token = localStorage.getItem('token');
      
      if (recordId) {
        await axios.put(`/api/maintenance/${recordId}`, formData, {
          headers: { Authorization: `Bearer ${token}` }
        });
      } else {
        await axios.post('/api/maintenance', formData, {
          headers: { Authorization: `Bearer ${token}` }
        });
      }
      
      onClose();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to save record');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{recordId ? 'Edit Maintenance Record' : 'New Maintenance Record'}</h2>
          <button className="btn-close" onClick={onClose}>
            <FiX />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="maintenance-form">
          {error && <div className="error-message">{error}</div>}

          <div className="form-row">
            <div className="form-group">
              <label>Machine *</label>
              <select
                name="machine_id"
                value={formData.machine_id}
                onChange={handleChange}
                required
              >
                <option value="">Select Machine</option>
                {machines.map(m => (
                  <option key={m.id} value={m.id}>{m.name}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Maintenance Type *</label>
              <select
                name="maintenance_type"
                value={formData.maintenance_type}
                onChange={handleChange}
                required
              >
                <option value="">Select Type</option>
                <option value="preventive">Preventive</option>
                <option value="corrective">Corrective</option>
                <option value="emergency">Emergency</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Start Date *</label>
              <input
                type="datetime-local"
                name="start_date"
                value={formData.start_date}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>End Date</label>
              <input
                type="datetime-local"
                name="end_date"
                value={formData.end_date}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Technician</label>
              <select
                name="technician_id"
                value={formData.technician_id}
                onChange={handleChange}
              >
                <option value="">Select Technician</option>
                {technicians.map(t => (
                  <option key={t.id} value={t.id}>{t.full_name}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="pending">Pending</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="3"
            ></textarea>
          </div>

          <div className="form-group">
            <label>Notes</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows="3"
            ></textarea>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Parts Replaced</label>
              <input
                type="text"
                name="parts_replaced"
                value={formData.parts_replaced}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label>Cost</label>
              <input
                type="number"
                name="cost"
                value={formData.cost}
                onChange={handleChange}
                step="0.01"
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Saving...' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default MaintenanceForm;