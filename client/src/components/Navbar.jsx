import React from "react";

export default function Navbar({ totalStudents, apiStatus, onRefresh, onExportCsv }) {
  const isHealthy = apiStatus.healthy;

  return (
    <header className="app-header">
      <div className="container header-inner">
        <div className="brand-block">
          <div className="brand-badge">FS</div>
          <div>
            <h1>Full Stack Student Management System</h1>
            <p className="brand-subtitle">
              React.js + Node.js + Express.js + MySQL • Codomax Week 4 Capstone
            </p>
          </div>
        </div>

        <div className="header-actions">
          <span className={`health-pill ${isHealthy ? "health-ok" : "health-down"}`}>
            <span className="health-dot" />
            {apiStatus.label}
          </span>
          <span className="count-pill">
            Records: <strong>{totalStudents}</strong>
          </span>
          <button type="button" className="btn btn-outline btn-sm" onClick={onExportCsv}>
            Export CSV
          </button>
          <button type="button" className="btn btn-outline btn-sm" onClick={onRefresh}>
            Refresh
          </button>
        </div>
      </div>
    </header>
  );
}
