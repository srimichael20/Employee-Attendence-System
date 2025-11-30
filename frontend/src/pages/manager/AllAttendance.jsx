import React, { useEffect, useState } from 'react';
import useAttendanceStore from '../../store/attendanceStore';
import { format } from 'date-fns';
import axios from 'axios';

const AllAttendance = () => {
  const { allAttendance, fetchAllAttendance, loading } = useAttendanceStore();
  const [filters, setFilters] = useState({
    employeeId: '',
    startDate: '',
    endDate: '',
    status: '',
  });
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    fetchAllAttendance();
    // Fetch employees list
    const fetchEmployees = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/attendance/today-status');
        const uniqueEmployees = [...new Map(response.data.map(e => [e.employeeId, e])).values()];
        setEmployees(uniqueEmployees);
      } catch (error) {
        console.error('Failed to fetch employees');
      }
    };
    fetchEmployees();
  }, []);

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleApplyFilters = () => {
    fetchAllAttendance(filters);
  };

  const handleClearFilters = () => {
    const cleared = { employeeId: '', startDate: '', endDate: '', status: '' };
    setFilters(cleared);
    fetchAllAttendance();
  };

  return (
    <div>
      <h1 style={{ marginBottom: '20px' }}>All Employees Attendance</h1>

      {/* Filters */}
      <div className="card">
        <h2>Filters</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginTop: '15px' }}>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>Employee ID</label>
            <select name="employeeId" value={filters.employeeId} onChange={handleFilterChange}>
              <option value="">All Employees</option>
              {employees.map((emp) => (
                <option key={emp.employeeId} value={emp.employeeId}>
                  {emp.employeeId} - {emp.name}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>Start Date</label>
            <input
              type="date"
              name="startDate"
              value={filters.startDate}
              onChange={handleFilterChange}
            />
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>End Date</label>
            <input
              type="date"
              name="endDate"
              value={filters.endDate}
              onChange={handleFilterChange}
            />
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>Status</label>
            <select name="status" value={filters.status} onChange={handleFilterChange}>
              <option value="">All Status</option>
              <option value="present">Present</option>
              <option value="absent">Absent</option>
              <option value="late">Late</option>
              <option value="half-day">Half Day</option>
            </select>
          </div>
        </div>
        <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
          <button onClick={handleApplyFilters} className="btn btn-primary">
            Apply Filters
          </button>
          <button onClick={handleClearFilters} className="btn btn-secondary">
            Clear Filters
          </button>
        </div>
      </div>

      {/* Attendance Table */}
      <div className="card">
        <h2>Attendance Records ({allAttendance?.length || 0} records)</h2>
        {loading ? (
          <div className="loading"><div className="spinner"></div></div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '15px' }}>
            <thead>
              <tr style={{ backgroundColor: '#f5f5f5' }}>
                <th style={{ padding: '10px', textAlign: 'left' }}>Date</th>
                <th style={{ padding: '10px', textAlign: 'left' }}>Employee ID</th>
                <th style={{ padding: '10px', textAlign: 'left' }}>Name</th>
                <th style={{ padding: '10px', textAlign: 'left' }}>Department</th>
                <th style={{ padding: '10px', textAlign: 'left' }}>Check In</th>
                <th style={{ padding: '10px', textAlign: 'left' }}>Check Out</th>
                <th style={{ padding: '10px', textAlign: 'left' }}>Status</th>
                <th style={{ padding: '10px', textAlign: 'left' }}>Hours</th>
              </tr>
            </thead>
            <tbody>
              {allAttendance && allAttendance.length > 0 ? (
                allAttendance.map((att, idx) => (
                  <tr key={idx} style={{ borderTop: '1px solid #ddd' }}>
                    <td style={{ padding: '10px' }}>
                      {att.date ? format(new Date(att.date), 'MMM dd, yyyy') : '-'}
                    </td>
                    <td style={{ padding: '10px' }}>
                      {att.userId?.employeeId || 'N/A'}
                    </td>
                    <td style={{ padding: '10px' }}>
                      {att.userId?.name || 'N/A'}
                    </td>
                    <td style={{ padding: '10px' }}>
                      {att.userId?.department || 'N/A'}
                    </td>
                    <td style={{ padding: '10px' }}>
                      {att.checkInTime ? format(new Date(att.checkInTime), 'hh:mm a') : '-'}
                    </td>
                    <td style={{ padding: '10px' }}>
                      {att.checkOutTime ? format(new Date(att.checkOutTime), 'hh:mm a') : '-'}
                    </td>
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
                              : '#fbc02d',
                          color: 'white',
                          fontSize: '12px',
                        }}
                      >
                        {att.status}
                      </span>
                    </td>
                    <td style={{ padding: '10px' }}>{att.totalHours || 0}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" style={{ padding: '20px', textAlign: 'center', color: '#999' }}>
                    No attendance records found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AllAttendance;

