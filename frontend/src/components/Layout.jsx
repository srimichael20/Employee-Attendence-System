import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import useAuthStore from '../store/authStore';

const Layout = ({ children }) => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isEmployee = user?.role === 'employee';
  const isManager = user?.role === 'manager';

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <nav
        style={{
          backgroundColor: '#2196f3',
          color: 'white',
          padding: '15px 0',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        }}
      >
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <Link to="/" style={{ color: 'white', textDecoration: 'none', fontSize: '20px', fontWeight: 'bold' }}>
              Attendance System
            </Link>
            {isEmployee && (
              <>
                <Link
                  to="/employee/dashboard"
                  style={{
                    color: 'white',
                    textDecoration: 'none',
                    padding: '5px 10px',
                    borderRadius: '5px',
                    backgroundColor: location.pathname === '/employee/dashboard' ? 'rgba(255,255,255,0.2)' : 'transparent',
                  }}
                >
                  Dashboard
                </Link>
                <Link
                  to="/employee/attendance"
                  style={{
                    color: 'white',
                    textDecoration: 'none',
                    padding: '5px 10px',
                    borderRadius: '5px',
                    backgroundColor: location.pathname === '/employee/attendance' ? 'rgba(255,255,255,0.2)' : 'transparent',
                  }}
                >
                  Mark Attendance
                </Link>
                <Link
                  to="/employee/history"
                  style={{
                    color: 'white',
                    textDecoration: 'none',
                    padding: '5px 10px',
                    borderRadius: '5px',
                    backgroundColor: location.pathname === '/employee/history' ? 'rgba(255,255,255,0.2)' : 'transparent',
                  }}
                >
                  History
                </Link>
                <Link
                  to="/employee/profile"
                  style={{
                    color: 'white',
                    textDecoration: 'none',
                    padding: '5px 10px',
                    borderRadius: '5px',
                    backgroundColor: location.pathname === '/employee/profile' ? 'rgba(255,255,255,0.2)' : 'transparent',
                  }}
                >
                  Profile
                </Link>
              </>
            )}
            {isManager && (
              <>
                <Link
                  to="/manager/dashboard"
                  style={{
                    color: 'white',
                    textDecoration: 'none',
                    padding: '5px 10px',
                    borderRadius: '5px',
                    backgroundColor: location.pathname === '/manager/dashboard' ? 'rgba(255,255,255,0.2)' : 'transparent',
                  }}
                >
                  Dashboard
                </Link>
                <Link
                  to="/manager/attendance"
                  style={{
                    color: 'white',
                    textDecoration: 'none',
                    padding: '5px 10px',
                    borderRadius: '5px',
                    backgroundColor: location.pathname === '/manager/attendance' ? 'rgba(255,255,255,0.2)' : 'transparent',
                  }}
                >
                  All Attendance
                </Link>
                <Link
                  to="/manager/calendar"
                  style={{
                    color: 'white',
                    textDecoration: 'none',
                    padding: '5px 10px',
                    borderRadius: '5px',
                    backgroundColor: location.pathname === '/manager/calendar' ? 'rgba(255,255,255,0.2)' : 'transparent',
                  }}
                >
                  Calendar
                </Link>
                <Link
                  to="/manager/reports"
                  style={{
                    color: 'white',
                    textDecoration: 'none',
                    padding: '5px 10px',
                    borderRadius: '5px',
                    backgroundColor: location.pathname === '/manager/reports' ? 'rgba(255,255,255,0.2)' : 'transparent',
                  }}
                >
                  Reports
                </Link>
              </>
            )}
          </div>
          <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
            <span style={{ fontSize: '14px' }}>{user?.name} ({user?.employeeId})</span>
            <button
              onClick={handleLogout}
              style={{
                backgroundColor: 'rgba(255,255,255,0.2)',
                color: 'white',
                border: '1px solid white',
                padding: '5px 15px',
                borderRadius: '5px',
                cursor: 'pointer',
              }}
            >
              Logout
            </button>
          </div>
        </div>
      </nav>
      <main style={{ padding: '20px 0' }}>
        <div className="container">{children}</div>
      </main>
    </div>
  );
};

export default Layout;

