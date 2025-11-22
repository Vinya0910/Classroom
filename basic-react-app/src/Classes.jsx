import React from "react";
import "./Classes.css";

const Classes = () => {
  const classes = [
    { id: 1, name: "Class 10A", subject: "Mathematics", students: 35 },
    { id: 2, name: "Class 9B", subject: "Science", students: 32 },
    { id: 3, name: "Class 8C", subject: "English", students: 30 },
    { id: 1, name: "Class 10A", subject: "Mathematics", students: 35 },
    { id: 2, name: "Class 9B", subject: "Science", students: 32 },
    { id: 3, name: "Class 8C", subject: "English", students: 30 },
  ];

  return (
    <div className="classes-container">
      <div className="classes-header">
        <h2>My Classes</h2>
        <button className="add-class-btn">+ Add Class</button>
      </div>

      <div className="classes-grid">
        {classes.map((cls) => (
          <div key={cls.id} className="class-card">
            <h3>{cls.name}</h3>
            <p><strong>Subject:</strong> {cls.subject}</p>
            <p><strong>Students:</strong> {cls.students}</p>
            <button className="view-btn">View Details</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Classes;