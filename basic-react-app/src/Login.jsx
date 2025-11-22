import React, { useState } from "react";
import "./Login.css";

const Login = ({ onLogin }) => {
  const [role, setRole] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (role) onLogin(role);
    else alert("Please select a role!");
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Welcome</h2>
        <p>Select your role to continue</p>
        <form onSubmit={handleSubmit}>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="">-- Choose Role --</option>
            <option value="teacher">Teacher</option>
            <option value="student">Student</option>
          </select>
          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
};

export default Login;
