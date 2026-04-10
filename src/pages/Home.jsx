import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

export default function Home() {
  return (
    <div className="home-container">
      <div className="home-content">
        <div className="home-badge">Welcome to the Future</div>
        <h1 className="home-title">CodePulse <span className="text-gradient">⚡</span></h1>
        <p className="home-tagline">
          Enter your skills and get guided for your future. The ultimate chatbot-based developer platform.
        </p>
        
        <div className="home-actions">
          <Link to="/signup" className="home-btn-primary">Get Started</Link>
          <Link to="/login" className="home-btn-secondary">Login to Dashboard</Link>
        </div>
      </div>
      
      <div className="home-graphic">
        <div className="glow-orb"></div>
      </div>
    </div>
  );
}