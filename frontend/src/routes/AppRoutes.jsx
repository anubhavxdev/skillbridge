// src/routes/AppRoutes.jsx

import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';

// Page Imports
import Home from '../pages/Home';
import Login from '../pages/Login';
import Register from '../pages/Register';
import Courses from '../pages/Courses';
import Jobs from '../pages/Jobs';
import JobDetail from '../pages/JobDetail';

// Student Pages
import StudentDashboard from '../pages/student/Dashboard';
import SkillBuilder from '../pages/student/SkillBuilder';
import ResumeUpload from '../pages/student/ResumeUpload';
import Enrollments from '../pages/student/Enrollments';
import Recommendations from '../pages/student/Recommendations';
import SavedJobs from '../pages/student/SavedJobs';
import Applications from '../pages/student/Applications';
import Onboarding from '../pages/student/Onboarding';

// Recruiter Pages
import RecruiterDashboard from '../pages/recruiter/Dashboard';
import PostJob from '../pages/recruiter/PostJob';
import Applicants from '../pages/recruiter/Applicants';
import MyJobs from '../pages/recruiter/MyJobs';

// Admin Pages
import AdminDashboard from '../pages/admin/Dashboard';
import ManageCourses from '../pages/admin/ManageCourses';
import ManageUsers from '../pages/admin/ManageUsers';

// Role Protection Component
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#09090C] flex items-center justify-center text-[#A1A1AA] font-semibold">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 rounded-full border-4 border-t-[#3B82F6] border-r-transparent border-b-transparent border-l-transparent animate-spin" />
          <span>Authenticating...</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Role-guard redirect
    if (user.role === 'student') return <Navigate to="/student/dashboard" replace />;
    if (user.role === 'recruiter') return <Navigate to="/recruiter/dashboard" replace />;
    if (user.role === 'admin') return <Navigate to="/admin/dashboard" replace />;
    return <Navigate to="/" replace />;
  }

  return children;
};

// Layout Shell wrapper to auto-inject Navbar
const LayoutShell = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#09090C] text-[#F4F4F5] flex flex-col">
      <Navbar />
      <div className="flex-1 flex flex-col">
        {children}
      </div>
    </div>
  );
};

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/" element={<LayoutShell><Home /></LayoutShell>} />
      <Route path="/login" element={<LayoutShell><Login /></LayoutShell>} />
      <Route path="/register" element={<LayoutShell><Register /></LayoutShell>} />
      <Route path="/courses" element={<LayoutShell><Courses /></LayoutShell>} />
      <Route path="/jobs" element={<LayoutShell><Jobs /></LayoutShell>} />
      <Route path="/jobs/:id" element={<LayoutShell><JobDetail /></LayoutShell>} />

      {/* Student Portal Pages */}
      <Route
        path="/student/dashboard"
        element={
          <ProtectedRoute allowedRoles={['student']}>
            <LayoutShell>
              <StudentDashboard />
            </LayoutShell>
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/skills"
        element={
          <ProtectedRoute allowedRoles={['student']}>
            <LayoutShell>
              <SkillBuilder />
            </LayoutShell>
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/resume"
        element={
          <ProtectedRoute allowedRoles={['student']}>
            <LayoutShell>
              <ResumeUpload />
            </LayoutShell>
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/enrollments"
        element={
          <ProtectedRoute allowedRoles={['student']}>
            <LayoutShell>
              <Enrollments />
            </LayoutShell>
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/recommendations"
        element={
          <ProtectedRoute allowedRoles={['student']}>
            <LayoutShell>
              <Recommendations />
            </LayoutShell>
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/saved-jobs"
        element={
          <ProtectedRoute allowedRoles={['student']}>
            <LayoutShell>
              <SavedJobs />
            </LayoutShell>
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/applications"
        element={
          <ProtectedRoute allowedRoles={['student']}>
            <LayoutShell>
              <Applications />
            </LayoutShell>
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/onboarding"
        element={
          <ProtectedRoute allowedRoles={['student']}>
            <LayoutShell>
              <Onboarding />
            </LayoutShell>
          </ProtectedRoute>
        }
      />

      {/* Recruiter Portal Pages */}
      <Route
        path="/recruiter/dashboard"
        element={
          <ProtectedRoute allowedRoles={['recruiter']}>
            <LayoutShell>
              <RecruiterDashboard />
            </LayoutShell>
          </ProtectedRoute>
        }
      />
      <Route
        path="/recruiter/post-job"
        element={
          <ProtectedRoute allowedRoles={['recruiter']}>
            <LayoutShell>
              <PostJob />
            </LayoutShell>
          </ProtectedRoute>
        }
      />
      <Route
        path="/recruiter/applicants"
        element={
          <ProtectedRoute allowedRoles={['recruiter']}>
            <LayoutShell>
              <Applicants />
            </LayoutShell>
          </ProtectedRoute>
        }
      />
      <Route
        path="/recruiter/my-jobs"
        element={
          <ProtectedRoute allowedRoles={['recruiter']}>
            <LayoutShell>
              <MyJobs />
            </LayoutShell>
          </ProtectedRoute>
        }
      />

      {/* Admin Portal Pages */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <LayoutShell>
              <AdminDashboard />
            </LayoutShell>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/manage-courses"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <LayoutShell>
              <ManageCourses />
            </LayoutShell>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/manage-users"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <LayoutShell>
              <ManageUsers />
            </LayoutShell>
          </ProtectedRoute>
        }
      />

      {/* Wildcard Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
