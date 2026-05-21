import React from 'react';
import { FiLogOut, FiUser } from 'react-icons/fi';
import './Layout.css';

function Header({ user, onLogout }) {
  return (
    <header className="header">
      <div className="header-left">
        <h1 className="header-title">Smart Factory</h1>
        <p className="header-subtitle">Maintenance System</p>
      </div>
      
      <div className="header-right">
        <div className="user-info">
          <FiUser className="user-icon" />
          <div>
            <p className="user-name">{user?.full_name || user?.username}</p>
            <p className="user-role">{user?.role}</p>
          </div>
        </div>
        
        <button className="logout-button" onClick={onLogout}>
          <FiLogOut /> Logout
        </button>
      </div>
    </header>
  );
}

export default Header;