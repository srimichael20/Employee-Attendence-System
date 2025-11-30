import React from 'react';
import useAuthStore from '../../store/authStore';

const EmployeeProfile = () => {
  const { user } = useAuthStore();

  return (
    <div>
      <h1 style={{ marginBottom: '20px' }}>My Profile</h1>
      <div className="card" style={{ maxWidth: '600px' }}>
        <h2>Personal Information</h2>
        <div style={{ marginTop: '20px' }}>
          <div style={{ marginBottom: '15px', paddingBottom: '15px', borderBottom: '1px solid #ddd' }}>
            <strong>Name:</strong>
            <div style={{ marginTop: '5px', fontSize: '18px' }}>{user?.name}</div>
          </div>
          <div style={{ marginBottom: '15px', paddingBottom: '15px', borderBottom: '1px solid #ddd' }}>
            <strong>Email:</strong>
            <div style={{ marginTop: '5px', fontSize: '18px' }}>{user?.email}</div>
          </div>
          <div style={{ marginBottom: '15px', paddingBottom: '15px', borderBottom: '1px solid #ddd' }}>
            <strong>Employee ID:</strong>
            <div style={{ marginTop: '5px', fontSize: '18px' }}>{user?.employeeId}</div>
          </div>
          <div style={{ marginBottom: '15px', paddingBottom: '15px', borderBottom: '1px solid #ddd' }}>
            <strong>Department:</strong>
            <div style={{ marginTop: '5px', fontSize: '18px' }}>{user?.department}</div>
          </div>
          <div style={{ marginBottom: '15px' }}>
            <strong>Role:</strong>
            <div style={{ marginTop: '5px', fontSize: '18px' }}>
              <span
                style={{
                  padding: '5px 15px',
                  borderRadius: '5px',
                  backgroundColor: '#2196f3',
                  color: 'white',
                }}
              >
                {user?.role?.toUpperCase()}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeProfile;

