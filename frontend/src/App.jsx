import React, { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import useAuthStore from './store/authStore';

// Employee Pages
import EmployeeLogin from './pages/employee/EmployeeLogin';
import EmployeeRegister from './pages/employee/EmployeeRegister';
import EmployeeDashboard from './pages/employee/EmployeeDashboard';
import MarkAttendance from './pages/employee/MarkAttendance';
import AttendanceHistory from './pages/employee/AttendanceHistory';
import EmployeeProfile from './pages/employee/EmployeeProfile';

// Manager Pages
import ManagerLogin from './pages/manager/ManagerLogin';
import ManagerDashboard from './pages/manager/ManagerDashboard';
import AllAttendance from './pages/manager/AllAttendance';
import TeamCalendar from './pages/manager/TeamCalendar';
import Reports from './pages/manager/Reports';

// Components
import PrivateRoute from './components/PrivateRoute';
import Layout from './components/Layout';

function App() {
  const { user, fetchUser } = useAuthStore();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token && !user) {
      fetchUser();
    }
  }, []);

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<EmployeeLogin />} />
      <Route path="/register" element={<EmployeeRegister />} />
      <Route path="/manager/login" element={<ManagerLogin />} />

      {/* Employee Routes */}
      <Route
        path="/employee/*"
        element={
          <PrivateRoute allowedRoles={['employee']}>
            <Layout>
              <Routes>
                <Route path="dashboard" element={<EmployeeDashboard />} />
                <Route path="attendance" element={<MarkAttendance />} />
                <Route path="history" element={<AttendanceHistory />} />
                <Route path="profile" element={<EmployeeProfile />} />
              </Routes>
            </Layout>
          </PrivateRoute>
        }
      />

      {/* Manager Routes */}
      <Route
        path="/manager/*"
        element={
          <PrivateRoute allowedRoles={['manager']}>
            <Layout>
              <Routes>
                <Route path="dashboard" element={<ManagerDashboard />} />
                <Route path="attendance" element={<AllAttendance />} />
                <Route path="calendar" element={<TeamCalendar />} />
                <Route path="reports" element={<Reports />} />
              </Routes>
            </Layout>
          </PrivateRoute>
        }
      />

      {/* Default Route */}
      <Route
        path="/"
        element={
          user ? (
            user.role === 'manager' ? (
              <Navigate to="/manager/dashboard" replace />
            ) : (
              <Navigate to="/employee/dashboard" replace />
            )
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
    </Routes>
  );
}

export default App;

