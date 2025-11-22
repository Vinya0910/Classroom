import React, { useState } from "react";
import Login from "./Login";
import TeacherDashboard from "./TeacherDashboard";
import StudentDashboard from "./StudentDashboard";

function App() {
  const [userRole, setUserRole] = useState(null);

  const handleLogin = (role) => {
    setUserRole(role);
  };

  const handleLogout = () => {
    setUserRole(null);
  };

  return (
    <div>
      {!userRole && <Login onLogin={handleLogin} />}
      {userRole === "teacher" && <TeacherDashboard onLogout={handleLogout} />}
      {userRole === "student" && <StudentDashboard onLogout={handleLogout} />}
    </div>
  );
}

export default App;

