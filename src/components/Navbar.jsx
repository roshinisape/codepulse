import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  FiMenu, FiX, FiLogOut, FiUser, FiSettings, 
  FiSearch, FiBell, FiHome, FiCpu
} from 'react-icons/fi';
import { BsLightningChargeFill } from 'react-icons/bs';
import './Navbar.css';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const dropdownRef = useRef(null);

  const handleLogout = async () => {
    await logout();
    setIsOpen(false);
    setDropdownOpen(false);
    navigate('/');
  };

  const closeMenu = () => {
    setIsOpen(false);
    setDropdownOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar-futuristic">
      {/* Animated Flowing Background Overlay */}
      <div className="navbar-bg-glow"></div>

      {/* LEFT: Logo & Status */}
      <div className="nav-left">
        <Link to="/" onClick={closeMenu} className="brand-logo">
          <div className="logo-icon-wrapper">
            <BsLightningChargeFill className="glow-icon" /> 
          </div>
          <span className="brand-text">CodePulse</span>
        </Link>
        <div className="ai-status-badge hide-mobile">
          <span className="pulse-dot"></span>
          <span className="status-text">AI Online</span>
        </div>
      </div>

      {/* Hamburger Toggle (Mobile) */}
      <div className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <FiX size={28} /> : <FiMenu size={28} />}
      </div>

      {/* CENTER & RIGHT (Desktop and Mobile Wrap) */}
      <div className={`nav-menu-wrapper ${isOpen ? 'open' : ''}`}>
        
        {/* CENTER: Navigation Links */}
        <div className="nav-center">
          <Link to="/" onClick={closeMenu} className={`nav-link ${isActive('/') ? 'active' : ''}`}>
            <FiHome className="nav-icon" /> Home
          </Link>
          {user && (
            <>
              <Link to="/dashboard" onClick={closeMenu} className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}>
                <FiCpu className="nav-icon" /> Dashboard
              </Link>
              <Link to="/profile" onClick={closeMenu} className={`nav-link ${isActive('/profile') ? 'active' : ''}`}>
                <FiUser className="nav-icon" /> Profile
              </Link>
            </>
          )}
          {!user && (
            <Link to="/signup" onClick={closeMenu} className={`nav-link ${isActive('/signup') ? 'active' : ''}`}>Sign Up</Link>
          )}
        </div>

        {/* RIGHT: Search, Notifications, Avatar */}
        <div className="nav-right">
          
          <div className={`search-container ${searchFocused ? 'focused' : ''} hide-mobile`}>
            <FiSearch className="search-icon" />
            <input 
              type="text" 
              placeholder="Ask AI or Search..." 
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
            />
          </div>

          {user ? (
            <>
              <button className="icon-btn hide-mobile">
                <FiBell />
                <span className="notification-badge">3</span>
              </button>

              <div className="profile-section" ref={dropdownRef}>
                <div className="avatar-btn" onClick={() => setDropdownOpen(!dropdownOpen)}>
                  {user.photoURL ? (
                    <img src={user.photoURL} alt="Profile" className="avatar-img" />
                  ) : (
                    <div className="avatar-placeholder">
                      {user.name ? user.name.charAt(0).toUpperCase() : <FiUser />}
                    </div>
                  )}
                </div>
                
                <div className={`profile-dropdown ${dropdownOpen ? 'show' : ''}`}>
                  <div className="dropdown-header">
                    <p className="user-name-title">{user.name || 'Developer'}</p>
                    <p className="user-email-subtitle">{user.email || 'user@codepulse.ai'}</p>
                  </div>
                  <div className="dropdown-divider"></div>
                  <Link to="/profile" onClick={closeMenu} className="dropdown-item">
                    <FiUser /> My Profile
                  </Link>
                  <Link to="/profile" onClick={closeMenu} className="dropdown-item">
                    <FiSettings /> Settings
                  </Link>
                  <div className="dropdown-divider"></div>
                  <button onClick={handleLogout} className="dropdown-item logout-btn">
                    <FiLogOut /> Disconnect
                  </button>
                </div>
              </div>
            </>
          ) : (
            <Link to="/login" onClick={closeMenu} className="btn-login-cyber">Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
}