import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useUser } from '../../contexts/UserContext';
import Login from '../../pages/Login';

// Import pages
import StudentDashboard from '../../pages/student/StudentDashboard';
import StudentGrades from '../../pages/student/StudentGrades';
import StudentSchedule from '../../pages/student/StudentSchedule';
import AdminDashboard from '../../pages/admin/AdminDashboard';
import TeacherDashboard from '../../pages/teacher/TeacherDashboard';

const AppRouter = () => {
  const { isAuthenticated, user, loading } = useUser();

  if (loading) {
    return <div className="loading">Chargement...</div>;
  }

  return (
    <Router>
      <Routes>
        {/* Public routes */}
        <Route
          path="/login"
          element={!isAuthenticated ? <Login /> : <Navigate to="/dashboard" />}
        />

        {/* Protected routes */}
        {isAuthenticated ? (
          <>
            <Route
              path="/dashboard"
              element={
                user?.role === 'student' ? <StudentDashboard /> :
                user?.role === 'admin' ? <AdminDashboard /> :
                user?.role === 'teacher' ? <TeacherDashboard /> :
                <Navigate to="/login" />
              }
            />

            {/* Student routes */}
            {user?.role === 'student' && (
              <>
                <Route path="/grades" element={<StudentGrades />} />
                <Route path="/schedule" element={<StudentSchedule />} />
                <Route path="/student/*" element={<StudentDashboard />} />
              </>
            )}

            {/* Admin routes */}
            {user?.role === 'admin' && (
              <>
                <Route path="/admin/*" element={<AdminDashboard />} />
              </>
            )}

            {/* Teacher routes */}
            {user?.role === 'teacher' && (
              <>
                <Route path="/teacher/*" element={<TeacherDashboard />} />
              </>
            )}

            {/* Redirect root to dashboard */}
            <Route path="/" element={<Navigate to="/dashboard" />} />

            {/* Catch all - redirect to dashboard */}
            <Route path="*" element={<Navigate to="/dashboard" />} />
          </>
        ) : (
          /* Redirect to login if not authenticated */
          <Route path="*" element={<Navigate to="/login" />} />
        )}
      </Routes>
    </Router>
  );
};

export default AppRouter;
