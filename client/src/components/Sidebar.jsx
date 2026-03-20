import React from 'react';
import { NOTE_COLORS } from '../constants';
import '../styles/sidebar.css';

function Sidebar({ activeTab, onChangeTab, currentFilter, onSelectColor }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo-icon">✦</div>
        <h1 className="logo-text">Noteflow</h1>
      </div>

      <nav className="nav-menu">
        <button 
          className={`nav-item ${activeTab === 'all' && !currentFilter ? 'active' : ''}`}
          onClick={() => onChangeTab('all')}
        >
          All Notes
        </button>
        <button 
          className={`nav-item ${activeTab === 'pinned' ? 'active' : ''}`}
          onClick={() => onChangeTab('pinned')}
        >
          Pinned
        </button>
        <button 
          className={`nav-item ${activeTab === 'archived' ? 'active' : ''}`}
          onClick={() => onChangeTab('archived')}
        >
          Archive
        </button>
      </nav>

      <div className="color-filters">
        <h3 className="section-title">Color Labels</h3>
        <ul className="color-list">
          {Object.entries(NOTE_COLORS).map(([key, config]) => (
            <li key={key}>
              <button 
                className={`color-filter-btn ${currentFilter === key ? 'active' : ''}`}
                onClick={() => onSelectColor(currentFilter === key ? '' : key)}
              >
                <span 
                  className="color-dot" 
                  style={{ backgroundColor: config.text }}
                ></span>
                {config.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="sidebar-footer">
        <span className="version-tag">v1.0</span>
      </div>
    </aside>
  );
}

export default Sidebar;
