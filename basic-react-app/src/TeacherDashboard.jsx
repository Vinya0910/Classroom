import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./TeacherDashboard.css";
import Classes from "./Classes.jsx";
import Content from "./Content.jsx";
import Quiz from "./Quiz.jsx";
import Communication from "./Communication.jsx";
import Analytics from "./Analytics.jsx";

const TeacherDashboard = ({ onLogout }) => {
  return (
    <Router>
      <div className="dashboard">
        <aside className="sidebar">
          <h2 className="logo">A</h2>
          <ul>
            <li><Link to="/classes" className="link">My Classes</Link></li>
            <li><Link to="/communication" className="link">Communication</Link></li>
            <li><Link to="/quiz" className="link">Quiz</Link></li>
            <li><Link to="/content" className="link">Content</Link></li>
            <li><Link to="/analytics" className="link">Analytics</Link></li>
          </ul>
        </aside>

        <main className="main-content">
          <header className="topbar">
            <h1>Teacher Dashboard</h1>
            <div className="top-right">
              <button>Settings</button>
              <button onClick={onLogout}>Logout</button>
            </div>
          </header>

          <Routes>
            <Route path="/classes" element={<Classes />} />
            <Route path="/communication" element={<Communication />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/content" element={<Content />} />
            <Route path="/analytics" element={<Analytics />} />

            {/* Default dashboard content (when no route selected) */}
            <Route
              path="/"
              element={
                <>
                  <section className="cards">
                    <div className="card">Total Students <h3>35</h3></div>
                    <div className="card">Upcoming Classes <h3>4</h3></div>
                    <div className="card">Pending Quizzes to Grade <h3>2</h3></div>
                    <div className="card">Active Discussions <h3>5</h3></div>
                  </section>

                  <section className="widgets">
                    <div className="widget">
                      <h3>Attendance</h3>
                      <button>Mark attendance</button>
                    </div>
                    <div className="widget">
                      <h3>Recent Uploads</h3>
                      <ul className="list">
                        <li>Lecture Slides — 10:32 AM</li>
                        <li>Assignment 1 — 9:15 AM</li>
                        <li>Reading Material — 2:48 PM</li>
                      </ul>
                    </div>
                    <div className="widget">
                      <h3>Announcements</h3>
                      <button className="primary">+ New Announcement</button>
                    </div>
                  </section>
                </>
              }
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default TeacherDashboard;