import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { 
  selectUserProfile, 
  selectUserPreferences, 
  updateProfile, 
  updatePreferences 
} from '../store/slices/userSlice';
import { selectAuthUser } from '../store/slices/authSlice';
import { addNotification } from '../store/slices/uiSlice';

function UserProfile() {
  const dispatch = useDispatch();
  const authUser = useSelector(selectAuthUser);
  const userProfile = useSelector(selectUserProfile);
  const userPreferences = useSelector(selectUserPreferences);
  
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: authUser?.name || '',
    email: authUser?.email || '',
    avatar: '',
  });
  const [preferencesData, setPreferencesData] = useState({
    theme: userPreferences.theme,
    language: userPreferences.language,
    notifications: userPreferences.notifications,
  });

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePreferencesChange = (e) => {
    const { name, value, type, checked } = e.target;
    setPreferencesData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSaveProfile = () => {
    dispatch(updateProfile(profileData));
    dispatch(addNotification({
      message: 'Profile updated successfully!',
      type: 'success',
    }));
    setIsEditing(false);
  };

  const handleSavePreferences = () => {
    dispatch(updatePreferences(preferencesData));
    dispatch(addNotification({
      message: 'Preferences updated successfully!',
      type: 'success',
    }));
  };

  return (
    <div className="card">
      <h2>User Profile</h2>
      
      <div className="profile-section">
        <h3>Profile Information</h3>
        {isEditing ? (
          <div>
            <div className="form-group">
              <label htmlFor="name">Name:</label>
              <input
                type="text"
                id="name"
                name="name"
                value={profileData.name}
                onChange={handleProfileChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email:</label>
              <input
                type="email"
                id="email"
                name="email"
                value={profileData.email}
                onChange={handleProfileChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="avatar">Avatar URL:</label>
              <input
                type="url"
                id="avatar"
                name="avatar"
                value={profileData.avatar}
                onChange={handleProfileChange}
              />
            </div>
            <button onClick={handleSaveProfile} className="button">
              Save Profile
            </button>
            <button 
              onClick={() => setIsEditing(false)} 
              className="button danger"
            >
              Cancel
            </button>
          </div>
        ) : (
          <div>
            <p><strong>Name:</strong> {userProfile.name || authUser?.name}</p>
            <p><strong>Email:</strong> {userProfile.email || authUser?.email}</p>
            <p><strong>Avatar:</strong> {userProfile.avatar || 'Not set'}</p>
            <button onClick={() => setIsEditing(true)} className="button">
              Edit Profile
            </button>
          </div>
        )}
      </div>

      <div className="preferences-section">
        <h3>Preferences</h3>
        <div className="form-group">
          <label htmlFor="theme">Theme:</label>
          <select
            id="theme"
            name="theme"
            value={preferencesData.theme}
            onChange={handlePreferencesChange}
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="language">Language:</label>
          <select
            id="language"
            name="language"
            value={preferencesData.language}
            onChange={handlePreferencesChange}
          >
            <option value="en">English</option>
            <option value="es">Spanish</option>
            <option value="fr">French</option>
          </select>
        </div>
        <div className="form-group">
          <label>
            <input
              type="checkbox"
              name="notifications"
              checked={preferencesData.notifications}
              onChange={handlePreferencesChange}
            />
            Enable Notifications
          </label>
        </div>
        <button onClick={handleSavePreferences} className="button">
          Save Preferences
        </button>
      </div>
    </div>
  );
}

export default UserProfile;
