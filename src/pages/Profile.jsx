import React from 'react';
import { Camera } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Profile.css';

const Profile = () => {
  const { user, logout } = useAuth();

  return (
    <div className="page-container-layout animated-page">
      <div className="profile-header-banner">
        <span>Account Settings</span>
      </div>
      
      <div className="profile-content">
        <div className="profile-user-info">
          <div className="profile-avatar-container">
            <img 
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=popx&backgroundColor=c0aede" 
              alt="Profile Avatar" 
              className="profile-avatar"
            />
            <div className="profile-camera-icon">
              <Camera size={14} color="white" />
            </div>
          </div>
          <div className="profile-details">
            <h2 className="profile-name">{user?.name}</h2>
            <p className="profile-email">{user?.email}</p>
          </div>
        </div>
        
        <div className="profile-description">
          <p>
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
          </p>
        </div>
      </div>

      <div className="profile-actions">
        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
};

export default Profile;
