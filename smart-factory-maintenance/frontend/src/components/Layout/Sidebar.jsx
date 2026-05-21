import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiHome, FiTool, FiClipboard, FiFileText, FiChevronDown } from 'react-icons/fi';
import './Layout.css';

function Sidebar() {
  const location = useLocation();
  const [expanded, setExpanded] = useState(true);

  const menuItems = [
    { path: '/', label: 'Dashboard', icon: FiHome },
    { path: '/machines', label: 'Machines', icon: FiTool },
    { path: '/maintenance', label: 'Maintenance', icon: FiClipboard },
    { path: '/reports', label: 'Reports', icon: FiFileText }
  ];

  return (
    <aside className={`sidebar ${expanded ? 'expanded' : 'collapsed'}`}>
      <button 
        className="sidebar-toggle"
        onClick={() => setExpanded(!expanded)}
      >
        <FiChevronDown />
      </button>

      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-item ${isActive ? 'active' : ''}`}
              title={item.label}
            >
              <Icon className="nav-icon" />
              {expanded && <span className="nav-label">{item.label}</span>}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;