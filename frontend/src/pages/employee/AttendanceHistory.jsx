import React, { useEffect, useState } from 'react';
import Calendar from 'react-calendar';
import useAttendanceStore from '../../store/attendanceStore';
import { format } from 'date-fns';

const AttendanceHistory = () => {
  const { attendanceHistory, fetchHistory, fetchMonthlySummary, monthlySummary, loading } = useAttendanceStore();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

  useEffect(() => {
    fetchHistory(selectedMonth, selectedYear);
    fetchMonthlySummary(selectedMonth, selectedYear);
  }, [selectedMonth, selectedYear]);

  const getTileClassName = ({ date, view }) => {
    if (view === 'month') {
      const dateStr = format(date, 'yyyy-MM-dd');
      const record = attendanceHistory?.find((att) => format(new Date(att.date), 'yyyy-MM-dd') === dateStr);
      
      if (record) {
        if (record.status === 'present') return 'present-day';
        if (record.status === 'late') return 'late-day';
        if (record.status === 'absent') return 'absent-day';
        if (record.status === 'half-day') return 'halfday-day';
      }
    }
    return null;
  };

  const getSelectedDateDetails = () => {
    const dateStr = format(selectedDate, 'yyyy-MM-dd');
    return attendanceHistory?.find((att) => format(new Date(att.date), 'yyyy-MM-dd') === dateStr);
  };

  if (loading && !attendanceHistory) {
    return <div className="loading"><div className="spinner"></div></div>;
  }

  const selectedRecord = getSelectedDateDetails();

  return (
    <div>
      <h1 style={{ marginBottom: '20px' }}>Attendance History</h1>

      {/* Monthly Summary */}
      {monthlySummary && (
        <div className="card">
          <h2>Monthly Summary - {format(new Date(selectedYear, selectedMonth - 1, 1), 'MMMM yyyy')}</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '20px', marginTop: '15px' }}>
            <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#e8f5e9', borderRadius: '5px' }}>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#4caf50' }}>{monthlySummary.present}</div>
              <div>Present</div>
            </div>
            <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#ffebee', borderRadius: '5px' }}>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#f44336' }}>{monthlySummary.absent}</div>
              <div>Absent</div>
            </div>
            <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#fff3e0', borderRadius: '5px' }}>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#ff9800' }}>{monthlySummary.late}</div>
              <div>Late</div>
            </div>
            <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#fff9c4', borderRadius: '5px' }}>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#fbc02d' }}>{monthlySummary.halfDay}</div>
              <div>Half Day</div>
            </div>
            <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#e3f2fd', borderRadius: '5px' }}>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#2196f3' }}>{monthlySummary.totalHours}</div>
              <div>Total Hours</div>
            </div>
          </div>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        {/* Calendar */}
        <div className="card">
          <div style={{ marginBottom: '15px', display: 'flex', gap: '10px', alignItems: 'center' }}>
            <label>Month:</label>
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
              style={{ padding: '5px 10px', borderRadius: '5px', border: '1px solid #ddd' }}
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((m) => (
                <option key={m} value={m}>
                  {format(new Date(2024, m - 1, 1), 'MMMM')}
                </option>
              ))}
            </select>
            <label>Year:</label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(parseInt(e.target.value))}
              style={{ padding: '5px 10px', borderRadius: '5px', border: '1px solid #ddd' }}
            >
              {[2020, 2021, 2022, 2023, 2024, 2025].map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>
          <Calendar
            onChange={setSelectedDate}
            value={selectedDate}
            tileClassName={getTileClassName}
            calendarType="US"
          />
          <div style={{ marginTop: '15px', fontSize: '14px' }}>
            <div style={{ display: 'flex', gap: '15px', alignItems: 'center', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <div style={{ width: '20px', height: '20px', backgroundColor: '#4caf50', borderRadius: '3px' }}></div>
                <span>Present</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <div style={{ width: '20px', height: '20px', backgroundColor: '#f44336', borderRadius: '3px' }}></div>
                <span>Absent</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <div style={{ width: '20px', height: '20px', backgroundColor: '#ff9800', borderRadius: '3px' }}></div>
                <span>Late</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <div style={{ width: '20px', height: '20px', backgroundColor: '#fbc02d', borderRadius: '3px' }}></div>
                <span>Half Day</span>
              </div>
            </div>
          </div>
        </div>

        {/* Selected Date Details */}
        <div className="card">
          <h2>Details for {format(selectedDate, 'MMMM dd, yyyy')}</h2>
          {selectedRecord ? (
            <div style={{ marginTop: '15px' }}>
              <div style={{ marginBottom: '10px' }}>
                <strong>Status:</strong>{' '}
                <span
                  style={{
                    padding: '5px 15px',
                    borderRadius: '5px',
                    backgroundColor:
                      selectedRecord.status === 'present'
                        ? '#4caf50'
                        : selectedRecord.status === 'late'
                        ? '#ff9800'
                        : selectedRecord.status === 'absent'
                        ? '#f44336'
                        : '#fbc02d',
                    color: 'white',
                  }}
                >
                  {selectedRecord.status.toUpperCase()}
                </span>
              </div>
              {selectedRecord.checkInTime && (
                <div style={{ marginBottom: '10px' }}>
                  <strong>Check In:</strong> {format(new Date(selectedRecord.checkInTime), 'hh:mm:ss a')}
                </div>
              )}
              {selectedRecord.checkOutTime && (
                <div style={{ marginBottom: '10px' }}>
                  <strong>Check Out:</strong> {format(new Date(selectedRecord.checkOutTime), 'hh:mm:ss a')}
                </div>
              )}
              {selectedRecord.totalHours > 0 && (
                <div style={{ marginBottom: '10px' }}>
                  <strong>Total Hours:</strong> {selectedRecord.totalHours} hours
                </div>
              )}
            </div>
          ) : (
            <div style={{ marginTop: '15px', color: '#999' }}>No attendance record for this date</div>
          )}
        </div>
      </div>

      {/* History Table */}
      <div className="card">
        <h2>Attendance Records</h2>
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
            {attendanceHistory?.length > 0 ? (
              attendanceHistory.map((att, idx) => (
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
                            : '#fbc02d',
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
              ))
            ) : (
              <tr>
                <td colSpan="5" style={{ padding: '20px', textAlign: 'center', color: '#999' }}>
                  No attendance records found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <style>{`
        .present-day {
          background-color: #4caf50 !important;
          color: white !important;
        }
        .absent-day {
          background-color: #f44336 !important;
          color: white !important;
        }
        .late-day {
          background-color: #ff9800 !important;
          color: white !important;
        }
        .halfday-day {
          background-color: #fbc02d !important;
          color: white !important;
        }
      `}</style>
    </div>
  );
};

export default AttendanceHistory;

