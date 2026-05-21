import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FiTool, FiClipboard, FiFileText, FiAlertCircle } from 'react-icons/fi';
import './Dashboard.css';

function Dashboard() {
  const [stats, setStats] = useState({
    totalMachines: 0,
    activeMaintenance: 0,
    totalReports: 0,
    pendingTasks: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem('token');
      const headers = { Authorization: `Bearer ${token}` };

      const [machinesRes, maintenanceRes, reportsRes] = await Promise.all([
        axios.get('/api/machines', { headers }),
        axios.get('/api/maintenance', { headers }),
        axios.get('/api/reports', { headers })
      ]);

      const pendingMaintenance = maintenanceRes.data.data.filter(m => m.status === 'pending').length;

      setStats({
        totalMachines: machinesRes.data.data.length,
        activeMaintenance: maintenanceRes.data.data.length,
        totalReports: reportsRes.data.data.length,
        pendingTasks: pendingMaintenance
      });
    } catch (err) {
      setError('Failed to load dashboard data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="dashboard loading">Loading...</div>;
  }

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      
      {error && <div className="error-message">{error}</div>}

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon machines">
            <FiTool />
          </div>
          <div className="stat-content">
            <h3>Total Machines</h3>
            <p className="stat-value">{stats.totalMachines}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon maintenance">
            <FiClipboard />
          </div>
          <div className="stat-content">
            <h3>Active Maintenance</h3>
            <p className="stat-value">{stats.activeMaintenance}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon reports">
            <FiFileText />
          </div>
          <div className="stat-content">
            <h3>Total Reports</h3>
            <p className="stat-value">{stats.totalReports}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon pending">
            <FiAlertCircle />
          </div>
          <div className="stat-content">
            <h3>Pending Tasks</h3>
            <p className="stat-value">{stats.pendingTasks}</p>
          </div>
        </div>
      </div>

      <div className="dashboard-section">
        <h2>Welcome to Smart Factory</h2>
        <p>This is your maintenance management dashboard. Use the menu on the left to navigate through different sections.</p>
      </div>
    </div>
  );
}

export default Dashboard;