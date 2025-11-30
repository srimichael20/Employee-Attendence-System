import React, { useEffect, useState } from 'react';
import Calendar from 'react-calendar';
import useAttendanceStore from '../../store/attendanceStore';
import { format } from 'date-fns';
import axios from 'axios';

const TeamCalendar = () => {
  const { allAttendance, fetchAllAttendance, loading } = useAttendanceStore();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

  useEffect(() => {
    const startDate = new Date(selectedYear, selectedMonth - 1, 1);
    const endDate = new Date(selectedYear, selectedMonth, 0);
    fetchAllAttendance({
      startDate: startDate.toISOString().split('T')[0],
      endDate: endDate.toISOString().split('T')[0],
    });
  }, [selectedMonth, selectedYear]);

  const getTileClassName = ({ date, view }) => {
    if (view === 'month') {
      const dateStr = format(date, 'yyyy-MM-dd');
      const records = allAttendance?.filter((att) => {
        if (!att.date) return false;
        return format(new Date(att.date), 'yyyy-MM-dd') === dateStr;
      });

      if (records && records.length > 0) {
        const presentCount = records.filter((r) => r.status === 'present' || r.status === 'late').length;
        const totalCount = records.length;
        const ratio = presentCount / totalCount;

        if (ratio === 1) return 'all-present';
        if (ratio >= 0.7) return 'mostly-present';
        if (ratio >= 0.4) return 'mixed';
        return 'mostly-absent';
      }
    }
    return null;
  };

  const getSelectedDateDetails = () => {
    const dateStr = format(selectedDate, 'yyyy-MM-dd');
    return allAttendance?.filter((att) => {
      if (!att.date) return false;
      return format(new Date(att.date), 'yyyy-MM-dd') === dateStr;
    }) || [];
  };

  const selectedRecords = getSelectedDateDetails();
  const presentCount = selectedRecords.filter((r) => r.status === 'present' || r.status === 'late').length;
  const absentCount = selectedRecords.length - presentCount;

  return (
    <div>
      <h1 style={{ marginBottom: '20px' }}>Team Calendar</h1>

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
                <span>All Present</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <div style={{ width: '20px', height: '20px', backgroundColor: '#8bc34a', borderRadius: '3px' }}></div>
                <span>Mostly Present</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <div style={{ width: '20px', height: '20px', backgroundColor: '#ff9800', borderRadius: '3px' }}></div>
                <span>Mixed</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <div style={{ width: '20px', height: '20px', backgroundColor: '#f44336', borderRadius: '3px' }}></div>
                <span>Mostly Absent</span>
              </div>
            </div>
          </div>
        </div>

        {/* Selected Date Details */}
        <div className="card">
          <h2>Details for {format(selectedDate, 'MMMM dd, yyyy')}</h2>
          <div style={{ marginTop: '15px' }}>
            <div style={{ marginBottom: '15px', padding: '15px', backgroundColor: '#e8f5e9', borderRadius: '5px' }}>
              <strong>Present:</strong> {presentCount} employees
            </div>
            <div style={{ marginBottom: '15px', padding: '15px', backgroundColor: '#ffebee', borderRadius: '5px' }}>
              <strong>Absent:</strong> {absentCount} employees
            </div>
          </div>
          {selectedRecords.length > 0 ? (
            <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '15px' }}>
                <thead>
                  <tr style={{ backgroundColor: '#f5f5f5' }}>
                    <th style={{ padding: '8px', textAlign: 'left', fontSize: '12px' }}>Employee</th>
                    <th style={{ padding: '8px', textAlign: 'left', fontSize: '12px' }}>Status</th>
                    <th style={{ padding: '8px', textAlign: 'left', fontSize: '12px' }}>Check In</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedRecords.map((att, idx) => (
                    <tr key={idx} style={{ borderTop: '1px solid #ddd' }}>
                      <td style={{ padding: '8px', fontSize: '12px' }}>
                        {att.userId?.employeeId} - {att.userId?.name}
                      </td>
                      <td style={{ padding: '8px' }}>
                        <span
                          style={{
                            padding: '2px 8px',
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
                            fontSize: '11px',
                          }}
                        >
                          {att.status}
                        </span>
                      </td>
                      <td style={{ padding: '8px', fontSize: '12px' }}>
                        {att.checkInTime ? format(new Date(att.checkInTime), 'hh:mm a') : '-'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div style={{ marginTop: '15px', color: '#999' }}>No attendance records for this date</div>
          )}
        </div>
      </div>

      <style>{`
        .all-present {
          background-color: #4caf50 !important;
          color: white !important;
        }
        .mostly-present {
          background-color: #8bc34a !important;
          color: white !important;
        }
        .mixed {
          background-color: #ff9800 !important;
          color: white !important;
        }
        .mostly-absent {
          background-color: #f44336 !important;
          color: white !important;
        }
      `}</style>
    </div>
  );
};

export default TeamCalendar;

