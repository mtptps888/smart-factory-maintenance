import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FiDownload, FiEye } from 'react-icons/fi';
import './Reports.css';

function Reports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedReport, setSelectedReport] = useState(null);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const response = await axios.get('/api/reports', {
        headers: { Authorization: `Bearer ${token}` }
      });
      // ป้องกัน Error หาก data.data เป็น null/undefined
      setReports(response.data?.data || []);
      setError('');
    } catch (err) {
      setError('Failed to load reports. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async (reportId) => {
    try {
      const token = localStorage.getItem('token');
      // ตัวอย่างการทำดาวน์โหลดไฟล์จริงผ่าน API บ๊อบบี้แบบ Blob
      const response = await axios.get(`/api/reports/${reportId}/download`, {
        headers: { Authorization: `Bearer ${token}` },
        responseType: 'blob' 
      });

      // ดาวน์โหลดไฟล์อัตโนมัติบนบราวเซอร์
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `report-${reportId}.pdf`); // หรือตามประเภทไฟล์จริง
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      alert('Could not download the file.');
      console.error(err);
    }
  };

  // ฟังก์ชันช่วยจัดการแสดงผลวันที่แบบปลอดภัย
  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return isNaN(date.getTime()) ? '-' : date.toLocaleDateString();
  };

  return (
    <div className="reports-container">
      <h1>Reports</h1>

      {error && <div className="error-message">{error}</div>}

      {/* ปรับมาแสดง Loading ด้านในเพื่อให้ UI หลักยังอยู่คงเดิม */}
      {loading ? (
        <div className="loading-spinner">Loading reports...</div>
      ) : (
        <div className="reports-grid">
          {Array.isArray(reports) && reports.length > 0 ? (
            reports.map(report => (
              <div key={report.id} className="report-card">
                <div className="report-header">
                  <h3>{report.title}</h3>
                  <span className="report-type">{report.type}</span>
                </div>
                
                <p className="report-meta">
                  Created by: {report.created_by_name || 'Unknown'}<br />
                  Date: {formatDate(report.created_at)}
                </p>

                <p className="report-content">
                  {report.content ? `${report.content.substring(0, 100)}...` : 'No content available'}
                </p>

                <div className="report-actions">
                  <button
                    className="btn-icon"
                    onClick={() => setSelectedReport(report)}
                    title="View"
                  >
                    <FiEye /> View
                  </button>
                  <button
                    className="btn-icon"
                    onClick={() => handleDownload(report.id)}
                    title="Download"
                  >
                    <FiDownload /> Download
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="empty-state">No reports available</div>
          )}
        </div>
      )}

      {/* Modal Overlay */}
      {selectedReport && (
        <div className="modal-overlay" onClick={() => setSelectedReport(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>{selectedReport.title}</h2>
            <div className="modal-meta">
              <small>Type: {selectedReport.type} | Date: {formatDate(selectedReport.created_at)}</small>
            </div>
            <p className="modal-body-text">{selectedReport.content || 'No content'}</p>
            <button className="btn-secondary" onClick={() => setSelectedReport(null)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Reports;