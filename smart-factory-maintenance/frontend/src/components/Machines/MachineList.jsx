import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FiPlus, FiEdit2, FiTrash2, FiSearch } from 'react-icons/fi';
import MachineForm from './MachineForm';
import './Machines.css';

function MachineList() {
  const [machines, setMachines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchMachines();
  }, []);

  const fetchMachines = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const response = await axios.get('/api/machines', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMachines(response.data.data);
      setError('');
    } catch (err) {
      setError('Failed to load machines');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this machine?')) {
      return;
    }

    try {
      const token = localStorage.getItem('token');
      await axios.delete(`/api/machines/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMachines(machines.filter(m => m.id !== id));
    } catch (err) {
      setError('Failed to delete machine');
    }
  };

  const filteredMachines = machines.filter(m =>
    m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div className="machines-container loading">Loading...</div>;

  return (
    <div className="machines-container">
      <div className="machines-header">
        <h1>Machines</h1>
        <button className="btn-primary" onClick={() => setShowForm(true)}>
          <FiPlus /> Add Machine
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="search-box">
        <FiSearch className="search-icon" />
        <input
          type="text"
          placeholder="Search machines..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {showForm && (
        <MachineForm
          onClose={() => {
            setShowForm(false);
            setEditingId(null);
            fetchMachines();
          }}
          machineId={editingId}
        />
      )}

      <div className="machines-table-wrapper">
        <table className="machines-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Code</th>
              <th>Type</th>
              <th>Location</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredMachines.length > 0 ? (
              filteredMachines.map(machine => (
                <tr key={machine.id}>
                  <td className="machine-name">{machine.name}</td>
                  <td>{machine.code}</td>
                  <td>{machine.type}</td>
                  <td>{machine.location || '-'}</td>
                  <td>
                    <span className={`status-badge ${machine.status}`}>
                      {machine.status}
                    </span>
                  </td>
                  <td className="actions">
                    <button
                      className="btn-icon edit"
                      onClick={() => {
                        setEditingId(machine.id);
                        setShowForm(true);
                      }}
                      title="Edit"
                    >
                      <FiEdit2 />
                    </button>
                    <button
                      className="btn-icon delete"
                      onClick={() => handleDelete(machine.id)}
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
                  No machines found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default MachineList;