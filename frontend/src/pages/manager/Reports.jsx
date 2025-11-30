import React, { useState } from 'react';
import useAttendanceStore from '../../store/attendanceStore';
import { format } from 'date-fns';

const Reports = () => {
  const { allAttendance, fetchAllAttendance, exportCSV, loading } = useAttendanceStore();
  const [filters, setFilters] = useState({
    employeeId: '',
    startDate: '',
    endDate: '',
  });
  const [exporting, setExporting] = useState(false);

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleGenerateReport = () => {
    fetchAllAttendance(filters);
  };

  const handleExportCSV = async () => {
    setExporting(true);
    await exportCSV(filters);
    setExporting(false);
  };

  return (
    <div>
      <h1 style={{ marginBottom: '20px' }}>Attendance Reports</h1>

      {/* Filters */}
      <div className="card">
        <h2>Report Filters</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginTop: '15px' }}>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>Employee ID (Optional)</label>
            <input
              type="text"
              name="employeeId"
              value={filters.employeeId}
              onChange={handleFilterChange}
              placeholder="e.g., EMP1001"
            />
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>Start Date</label>
            <input
              type="date"
              name="startDate"
              value={filters.startDate}
              onChange={handleFilterChange}
              required
            />
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>End Date</label>
            <input
              type="date"
              name="endDate"
              value={filters.endDate}
              onChange={handleFilterChange}
              required
            />
          </div>
        </div>
        <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
          <button onClick={handleGenerateReport} className="btn btn-primary" disabled={!filters.startDate || !filters.endDate}>
            Generate Report
          </button>
          <button
            onClick={handleExportCSV}
            className="btn btn-secondary"
            disabled={!filters.startDate || !filters.endDate || exporting || !allAttendance || allAttendance.length === 0}
          >
            {exporting ? 'Exporting...' : 'Export CSV'}
          </button>
        </div>
      </div>

      {/* Report Table */}
      <div className="card">
        <h2>Report Data ({allAttendance?.length || 0} records)</h2>
        {loading ? (
          <div className="loading"><div className="spinner"></div></div>
        ) : allAttendance && allAttendance.length > 0 ? (
          <>
            <div style={{ marginBottom: '15px', padding: '10px', backgroundColor: '#e3f2fd', borderRadius: '5px' }}>
              <strong>Date Range:</strong>{' '}
              {filters.startDate && filters.endDate
                ? `${format(new Date(filters.startDate), 'MMM dd, yyyy')} - ${format(new Date(filters.endDate), 'MMM dd, yyyy')}`
                : 'Select date range'}
            </div>
            <div style={{ overflowX: 'auto' }}>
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
                  {allAttendance.map((att, idx) => (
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
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <div style={{ padding: '20px', textAlign: 'center', color: '#999' }}>
            {filters.startDate && filters.endDate
              ? 'No attendance records found for the selected date range'
              : 'Please select a date range and generate report'}
          </div>
        )}
      </div>
    </div>
  );
};

export default Reports;

