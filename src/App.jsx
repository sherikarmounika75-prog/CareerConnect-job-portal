
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { AuthProvider } from ".../Context/AuthContext";

import Navbar from ".../Components/Navbar";
import Footer from ".../Components/Footer";
import ProtectedRoute from ".../Components/ProtectedRoute";

import Home from ".../Pages/Home";
import Login from ".../Pages/Login";
import Register from ".../Pages/Register";
import Jobs from ".../Pages/Jobs";
import JobDetails from ".../Pages/JobDetails";
import Dashboard from ".../Pages/Dashboard";
import MyApplications from ".../Pages/MyApplications";
import PostJob from ".../Pages/PostJob";
import Profile from ".../Pages/Profile";

import ".../Styles/global.css";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>

        <Navbar />

        <Routes>

          {/* Registration */}
          <Route path="/register" element={<Register />} />

          {/* Login */}
          <Route path="/login" element={<Login />} />

          {/* Home */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />

          {/* Jobs */}
          <Route
            path="/jobs"
            element={
              <ProtectedRoute>
                <Jobs />
              </ProtectedRoute>
            }
          />

          <Route
            path="/jobs/:id"
            element={
              <ProtectedRoute>
                <JobDetails />
              </ProtectedRoute>
            }
          />

          {/* Dashboard */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* Applications */}
          <Route
            path="/applications"
            element={
              <ProtectedRoute role="seeker">
                <MyApplications />
              </ProtectedRoute>
            }
          />

          {/* Recruiter */}
          <Route
            path="/post-job"
            element={
              <ProtectedRoute role="recruiter">
                <PostJob />
              </ProtectedRoute>
            }
          />

          {/* Profile */}
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />

        </Routes>

        <Footer />

      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
