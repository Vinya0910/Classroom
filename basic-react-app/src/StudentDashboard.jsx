import React from "react";
import "./StudentDashboard.css";

const StudentDashboard = ({ onLogout }) => {
  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2 className="logo">A</h2>
        <ul>
          <li>🏠 Home / Overview</li>
          <li>📘 My Classes</li>
          <li>🗓️ Attendance Record</li>
          <li>📚 Study Materials</li>
          <li>🧮 Quizzes & Assignments</li>
          <li>🤖 AI Doubt Solver</li>
          <li>💬 Communication</li>
          <li>⚙️ Settings</li>
        </ul>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <h1>Student Dashboard</h1>
          <div className="top-right">
            <button>Profile</button>
            <button onClick={onLogout}>Logout</button>
          </div>
        </header>

        <section className="overview">
          <h3>Hi Jane, here’s your today’s overview</h3>
        </section>

        <section className="cards">
          <div className="card">Attendance Status <h3>90%</h3></div>
          <div className="card">Upcoming Classes <h3>Math, History</h3></div>
          <div className="card">Quiz Performance <h3> Improving</h3></div>
        </section>

        <section className="widgets">
          <div className="widget">
            <h3>Recent Materials</h3>
            <ul className="list">
              <li>Lecture Slides</li>
              <li>Assignment 1</li>
            </ul>
          </div>
          <div className="widget">
            <h3>Attendance</h3>
            <button className="primary">See Attendance</button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default StudentDashboard;
