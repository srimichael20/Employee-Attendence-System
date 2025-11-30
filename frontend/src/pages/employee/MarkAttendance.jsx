import React, { useEffect, useState } from 'react';
import useAttendanceStore from '../../store/attendanceStore';
import { format } from 'date-fns';

const MarkAttendance = () => {
  const { todayStatus, fetchTodayStatus, checkIn, checkOut, loading } = useAttendanceStore();
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchTodayStatus();
  }, []);

  const handleCheckIn = async () => {
    setMessage('');
    const result = await checkIn();
    if (result.success) {
      setMessage('Checked in successfully!');
      setTimeout(() => setMessage(''), 3000);
    } else {
      setMessage(result.error);
    }
  };

  const handleCheckOut = async () => {
    setMessage('');
    const result = await checkOut();
    if (result.success) {
      setMessage('Checked out successfully!');
      setTimeout(() => setMessage(''), 3000);
    } else {
      setMessage(result.error);
    }
  };

  if (loading && !todayStatus) {
    return <div className="loading"><div className="spinner"></div></div>;
  }

  return (
    <div>
      <h1 style={{ marginBottom: '20px' }}>Mark Attendance</h1>

      <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h2 style={{ marginBottom: '20px' }}>Today - {format(new Date(), 'MMMM dd, yyyy')}</h2>

        {message && (
          <div className={message.includes('successfully') ? 'success' : 'error'} style={{ marginBottom: '15px' }}>
            {message}
          </div>
        )}

        <div style={{ marginBottom: '30px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
            <strong>Status:</strong>
            <span
              style={{
                padding: '5px 15px',
                borderRadius: '5px',
                backgroundColor:
                  todayStatus?.status === 'present'
                    ? '#4caf50'
                    : todayStatus?.status === 'late'
                    ? '#ff9800'
                    : todayStatus?.status === 'absent'
                    ? '#f44336'
                    : '#9e9e9e',
                color: 'white',
              }}
            >
              {todayStatus?.status?.toUpperCase() || 'NOT CHECKED IN'}
            </span>
          </div>

          {todayStatus?.checkInTime && (
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
              <strong>Check In Time:</strong>
              <span>{format(new Date(todayStatus.checkInTime), 'hh:mm:ss a')}</span>
            </div>
          )}

          {todayStatus?.checkOutTime && (
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
              <strong>Check Out Time:</strong>
              <span>{format(new Date(todayStatus.checkOutTime), 'hh:mm:ss a')}</span>
            </div>
          )}

          {todayStatus?.totalHours > 0 && (
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
              <strong>Total Hours:</strong>
              <span>{todayStatus.totalHours} hours</span>
            </div>
          )}
        </div>

        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
          {!todayStatus?.checkedIn && (
            <button
              onClick={handleCheckIn}
              className="btn btn-primary"
              disabled={loading}
              style={{ padding: '15px 30px', fontSize: '18px' }}
            >
              {loading ? 'Processing...' : 'Check In'}
            </button>
          )}

          {todayStatus?.checkedIn && !todayStatus?.checkedOut && (
            <button
              onClick={handleCheckOut}
              className="btn btn-danger"
              disabled={loading}
              style={{ padding: '15px 30px', fontSize: '18px' }}
            >
              {loading ? 'Processing...' : 'Check Out'}
            </button>
          )}

          {todayStatus?.checkedOut && (
            <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#e8f5e9', borderRadius: '5px' }}>
              <strong>You have completed today's attendance!</strong>
            </div>
          )}
        </div>
      </div>

      <div className="card" style={{ maxWidth: '600px', margin: '20px auto 0' }}>
        <h3>Instructions</h3>
        <ul style={{ lineHeight: '1.8' }}>
          <li>Click "Check In" when you arrive at work</li>
          <li>Click "Check Out" when you leave work</li>
          <li>You can only check in once per day</li>
          <li>You can only check out after checking in</li>
          <li>Arriving after 9:00 AM will be marked as "Late"</li>
        </ul>
      </div>
    </div>
  );
};

export default MarkAttendance;

