import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FiPlus, FiEdit2, FiTrash2, FiSearch } from 'react-icons/fi';
import MaintenanceForm from './MaintenanceForm';
import './Maintenance.css';

function MaintenanceList() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchRecords();
  }, []);

  const fetchRecords = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const response = await axios.get('/api/maintenance', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setRecords(response.data.data);
      setError('');
    } catch (err) {
      setError('Failed to load maintenance records');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this record?')) {
      return;
    }

    try {
      const token = localStorage.getItem('token');
      await axios.delete(`/api/maintenance/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setRecords(records.filter(r => r.id !== id));
    } catch (err) {
      setError('Failed to delete record');
    }
  };

  const filteredRecords = records.filter(r =>
    (r.machine_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.maintenance_type?.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  if (loading) return <div className="maintenance-container loading">Loading...</div>;

  return (
    <div className="maintenance-container">
      <div className="maintenance-header">
        <h1>Maintenance Records</h1>
        <button className="btn-primary" onClick={() => setShowForm(true)}>
          <FiPlus /> New Record
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="search-box">
        <FiSearch className="search-icon" />
        <input
          type="text"
          placeholder="Search records..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {showForm && (
        <MaintenanceForm
          onClose={() => {
            setShowForm(false);
            setEditingId(null);
            fetchRecords();
          }}
          recordId={editingId}
        />
      )}

      <div className="maintenance-table-wrapper">
        <table className="maintenance-table">
          <thead>
            <tr>
              <th>Machine</th>
              <th>Type</th>
              <th>Start Date</th>
              <th>Status</th>
              <th>Technician</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredRecords.length > 0 ? (
              filteredRecords.map(record => (
                <tr key={record.id}>
                  <td className="record-machine">{record.machine_name}</td>
                  <td>{record.maintenance_type}</td>
                  <td>{new Date(record.start_date).toLocaleDateString()}</td>
                  <td>
                    <span className={`status-badge ${record.status}`}>
                      {record.status}
                    </span>
                  </td>
                  <td>{record.technician_name || '-'}</td>
                  <td className="actions">
                    <button
                      className="btn-icon edit"
                      onClick={() => {
                        setEditingId(record.id);
                        setShowForm(true);
                      }}
                      title="Edit"
                    >
                      <FiEdit2 />
                    </button>
                    <button
                      className="btn-icon delete"
                      onClick={() => handleDelete(record.id)}
                      title="Delete"
                    >
                      <FiTrash2 />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="empty-state">
                  No maintenance records found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default MaintenanceList;