import React from "react";
import "./Analytics.css";

const Analytics = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h2>Analytics Dashboard</h2>
        <button className="add-btn">Refresh Data</button>
      </div>

      <div className="page-content">
        <p>Analytics data will appear here.</p>
      </div>
    </div>
  );
};

export default Analytics;