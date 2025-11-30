import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import useDashboardStore from '../../store/dashboardStore';
import useAttendanceStore from '../../store/attendanceStore';
import { format } from 'date-fns';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const EmployeeDashboard = () => {
  const { employeeDashboard, fetchEmployeeDashboard, loading } = useDashboardStore();
  const { todayStatus, fetchTodayStatus } = useAttendanceStore();
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchEmployeeDashboard();
    fetchTodayStatus();
  }, []);

  if (loading && !employeeDashboard) {
    return <div className="loading"><div className="spinner"></div></div>;
  }

  const data = employeeDashboard?.recentAttendance?.map((att) => ({
    date: format(new Date(att.date), 'MMM dd'),
    hours: parseFloat(att.totalHours || 0),
  })) || [];

  return (
    <div>
      <h1 style={{ marginBottom: '20px' }}>Employee Dashboard</h1>

      {/* Today Status Card */}
      <div className="card">
        <h2>Today's Status</h2>
        {todayStatus && (
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center', marginTop: '15px' }}>
            <div>
              <strong>Status:</strong>{' '}
              <span
                style={{
                  padding: '5px 15px',
                  borderRadius: '5px',
                  backgroundColor:
                    todayStatus.status === 'present'
                      ? '#4caf50'
                      : todayStatus.status === 'late'
                      ? '#ff9800'
                      : todayStatus.status === 'absent'
                      ? '#f44336'
                      : '#ff9800',
                  color: 'white',
                }}
              >
                {todayStatus.status.toUpperCase()}
              </span>
            </div>
            {todayStatus.checkInTime && (
              <div>
                <strong>Check In:</strong> {format(new Date(todayStatus.checkInTime), 'hh:mm a')}
              </div>
            )}
            {todayStatus.checkOutTime && (
              <div>
                <strong>Check Out:</strong> {format(new Date(todayStatus.checkOutTime), 'hh:mm a')}
              </div>
            )}
            {todayStatus.totalHours > 0 && (
              <div>
                <strong>Hours:</strong> {todayStatus.totalHours}
              </div>
            )}
          </div>
        )}
        <div style={{ marginTop: '20px' }}>
          <Link to="/employee/attendance" className="btn btn-primary">
            Mark Attendance
          </Link>
        </div>
      </div>

      {/* Monthly Summary */}
      <div className="card">
        <h2>Monthly Summary</h2>
        {employeeDashboard?.monthlySummary && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '20px', marginTop: '15px' }}>
            <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#e8f5e9', borderRadius: '5px' }}>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#4caf50' }}>
                {employeeDashboard.monthlySummary.present}
              </div>
              <div>Present Days</div>
            </div>
            <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#ffebee', borderRadius: '5px' }}>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#f44336' }}>
                {employeeDashboard.monthlySummary.absent}
              </div>
              <div>Absent Days</div>
            </div>
            <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#fff3e0', borderRadius: '5px' }}>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#ff9800' }}>
                {employeeDashboard.monthlySummary.late}
              </div>
              <div>Late Days</div>
            </div>
            <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#e3f2fd', borderRadius: '5px' }}>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#2196f3' }}>
                {employeeDashboard.monthlySummary.totalHours}
              </div>
              <div>Total Hours</div>
            </div>
          </div>
        )}
      </div>

      {/* Recent Attendance Chart */}
      {data.length > 0 && (
        <div className="card">
          <h2>Recent 7 Days Attendance</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="hours" stroke="#2196f3" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Recent Attendance Table */}
      <div className="card">
        <h2>Recent Attendance</h2>
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '15px' }}>
          <thead>
            <tr style={{ backgroundColor: '#f5f5f5' }}>
              <th style={{ padding: '10px', textAlign: 'left' }}>Date</th>
              <th style={{ padding: '10px', textAlign: 'left' }}>Status</th>
              <th style={{ padding: '10px', textAlign: 'left' }}>Check In</th>
              <th style={{ padding: '10px', textAlign: 'left' }}>Check Out</th>
              <th style={{ padding: '10px', textAlign: 'left' }}>Hours</th>
            </tr>
          </thead>
          <tbody>
            {employeeDashboard?.recentAttendance?.map((att, idx) => (
              <tr key={idx} style={{ borderTop: '1px solid #ddd' }}>
                <td style={{ padding: '10px' }}>{format(new Date(att.date), 'MMM dd, yyyy')}</td>
                <td style={{ padding: '10px' }}>
                  <span
                    style={{
                      padding: '3px 10px',
                      borderRadius: '3px',
                      backgroundColor:
                        att.status === 'present'
                          ? '#4caf50'
                          : att.status === 'late'
                          ? '#ff9800'
                          : att.status === 'absent'
                          ? '#f44336'
                          : '#ff9800',
                      color: 'white',
                      fontSize: '12px',
                    }}
                  >
                    {att.status}
                  </span>
                </td>
                <td style={{ padding: '10px' }}>
                  {att.checkInTime ? format(new Date(att.checkInTime), 'hh:mm a') : '-'}
                </td>
                <td style={{ padding: '10px' }}>
                  {att.checkOutTime ? format(new Date(att.checkOutTime), 'hh:mm a') : '-'}
                </td>
                <td style={{ padding: '10px' }}>{att.totalHours || 0}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EmployeeDashboard;

