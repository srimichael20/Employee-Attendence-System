import React, { useEffect } from 'react';
import useDashboardStore from '../../store/dashboardStore';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const ManagerDashboard = () => {
  const { managerDashboard, fetchManagerDashboard, loading } = useDashboardStore();

  useEffect(() => {
    fetchManagerDashboard();
  }, []);

  if (loading && !managerDashboard) {
    return <div className="loading"><div className="spinner"></div></div>;
  }

  return (
    <div>
      <h1 style={{ marginBottom: '20px' }}>Manager Dashboard</h1>

      {/* Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '20px' }}>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#2196f3' }}>
            {managerDashboard?.totalEmployees || 0}
          </div>
          <div>Total Employees</div>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#4caf50' }}>
            {managerDashboard?.todayStats?.present || 0}
          </div>
          <div>Present Today</div>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#f44336' }}>
            {managerDashboard?.todayStats?.absent || 0}
          </div>
          <div>Absent Today</div>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#ff9800' }}>
            {managerDashboard?.todayStats?.late || 0}
          </div>
          <div>Late Today</div>
        </div>
      </div>

      {/* Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
        {/* Weekly Trend */}
        {managerDashboard?.weeklyTrend && (
          <div className="card">
            <h2>Weekly Attendance Trend</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={managerDashboard.weeklyTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="present" stroke="#4caf50" strokeWidth={2} name="Present" />
                <Line type="monotone" dataKey="absent" stroke="#f44336" strokeWidth={2} name="Absent" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Department Stats */}
        {managerDashboard?.departmentStats && (
          <div className="card">
            <h2>Department-wise Attendance</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={managerDashboard.departmentStats}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="department" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="present" fill="#4caf50" name="Present" />
                <Bar dataKey="absent" fill="#f44336" name="Absent" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Absent Employees Today */}
      <div className="card">
        <h2>Today's Absent Employees</h2>
        {managerDashboard?.absentEmployees && managerDashboard.absentEmployees.length > 0 ? (
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '15px' }}>
            <thead>
              <tr style={{ backgroundColor: '#f5f5f5' }}>
                <th style={{ padding: '10px', textAlign: 'left' }}>Employee ID</th>
                <th style={{ padding: '10px', textAlign: 'left' }}>Name</th>
                <th style={{ padding: '10px', textAlign: 'left' }}>Department</th>
                <th style={{ padding: '10px', textAlign: 'left' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {managerDashboard.absentEmployees.map((emp, idx) => (
                <tr key={idx} style={{ borderTop: '1px solid #ddd' }}>
                  <td style={{ padding: '10px' }}>{emp.employeeId}</td>
                  <td style={{ padding: '10px' }}>{emp.name}</td>
                  <td style={{ padding: '10px' }}>{emp.department}</td>
                  <td style={{ padding: '10px' }}>
                    <span
                      style={{
                        padding: '3px 10px',
                        borderRadius: '3px',
                        backgroundColor: '#f44336',
                        color: 'white',
                        fontSize: '12px',
                      }}
                    >
                      ABSENT
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div style={{ padding: '20px', textAlign: 'center', color: '#999' }}>
            All employees are present today! 🎉
          </div>
        )}
      </div>
    </div>
  );
};

export default ManagerDashboard;

