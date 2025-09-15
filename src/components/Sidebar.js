import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectNotifications, removeNotification } from '../store/slices/uiSlice';
import { selectIsAuthenticated, selectAuthUser } from '../store/slices/authSlice';

function Sidebar({ isOpen }) {
  const dispatch = useDispatch();
  const notifications = useSelector(selectNotifications);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const authUser = useSelector(selectAuthUser);

  const handleRemoveNotification = (notificationId) => {
    dispatch(removeNotification(notificationId));
  };

  if (!isOpen) return null;

  return (
    <div className="sidebar" style={{
      width: '250px',
      height: '100vh',
      backgroundColor: '#f8f9fa',
      borderRight: '1px solid #dee2e6',
      padding: '1rem',
      position: 'fixed',
      left: 0,
      top: '80px',
      zIndex: 1000,
      overflowY: 'auto'
    }}>
      <h3>Sidebar</h3>
      
      {isAuthenticated && (
        <div style={{ marginBottom: '2rem' }}>
          <h4>User Info</h4>
          <p><strong>Name:</strong> {authUser?.name}</p>
          <p><strong>Email:</strong> {authUser?.email}</p>
        </div>
      )}

      <div>
        <h4>Notifications ({notifications.length})</h4>
        {notifications.length === 0 ? (
          <p style={{ color: '#666', fontSize: '0.9rem' }}>No notifications</p>
        ) : (
          <div>
            {notifications.map(notification => (
              <div 
                key={notification.id} 
                className={`notification ${notification.type === 'error' ? 'error' : ''}`}
                style={{ 
                  marginBottom: '0.5rem',
                  padding: '0.5rem',
                  borderRadius: '4px',
                  fontSize: '0.9rem'
                }}
              >
                <span>{notification.message}</span>
                <button
                  onClick={() => handleRemoveNotification(notification.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'inherit',
                    cursor: 'pointer',
                    fontSize: '1.2rem',
                    padding: '0',
                    marginLeft: '0.5rem'
                  }}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={{ marginTop: '2rem' }}>
        <h4>Redux DevTools</h4>
        <p style={{ fontSize: '0.9rem', color: '#666' }}>
          Open your browser's developer tools and look for the Redux tab to see the state changes in real-time.
        </p>
      </div>
    </div>
  );
}

export default Sidebar;
