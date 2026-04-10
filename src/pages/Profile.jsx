import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import './Profile.css';

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!user) return null;

  return (
    <div className="profile-container">
      <div className="profile-header">
        <div className="avatar">{user.name.charAt(0).toUpperCase()}</div>
        <div className="user-details">
          <h2>{user.name}</h2>
          <p>{user.email}</p>
        </div>
        <button onClick={handleLogout} className="btn-logout-profile">Sign Out</button>
      </div>

      <div className="history-section">
        <h3>Guidance History</h3>
        
        {user.skillHistory && user.skillHistory.length > 0 ? (
          <div className="history-grid">
            {user.skillHistory.map((item, idx) => (
              <Card key={idx} type="default">
                <div className="history-item">
                  <span className="skill-tag">{item.skill}</span>
                  <p className="suggestion-text">{item.suggestion}</p>
                  <span className="timestamp">
                    {new Date(item.date).toLocaleDateString()}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>You haven't asked for guidance yet. Head to the dashboard to start!</p>
          </div>
        )}
      </div>
    </div>
  );
}
