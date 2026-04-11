import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import AppNavbar from "./components/Navbar";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import StartInterview from "./pages/StartInterview";
import InterviewResult from "./pages/InterviewResult";
import MentorDashboard from "./pages/MentorDashboard";

function App() {
  return (
    <div className="page-shell">
      <AppNavbar />
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/start-interview" element={<StartInterview />} />
        <Route path="/result" element={<InterviewResult />} />
        <Route path="/mentor-dashboard" element={<MentorDashboard />} />
      </Routes>
    </div>
  );
}

export default App;
