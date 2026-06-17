import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { Search, MapPin, User, LogOut, Ticket, ChevronDown } from 'lucide-react';

export default function Navbar() {
  const {
    currentUser,
    selectedCity,
    CITIES,
    searchQuery,
    isAuthModalOpen,
    setSelectedCity,
    setSearchQuery,
    setIsAuthModalOpen,
    login,
    logout,
    navigateTo
  } = useContext(AppContext);

  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [showCityDropdown, setShowCityDropdown] = useState(false);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (email.trim() && name.trim()) {
      login(email, name);
      setEmail('');
      setName('');
    } else {
      alert('Please fill out all fields.');
    }
  };

  return (
    <>
      <nav className="navbar">
        <div className="nav-container container">
          {/* Logo */}
          <div className="nav-logo" onClick={() => navigateTo('home')}>
            <span className="logo-icon">🍿</span>
            <span className="logo-text">SHOW<span className="logo-accent">TIME</span></span>
          </div>

          {/* Search Bar */}
          <div className="nav-search-container">
            <Search className="search-icon" size={18} />
            <input
              type="text"
              placeholder="Search for Movies, Plays, Sports or Events..."
              className="nav-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onClick={() => navigateTo('home')}
            />
          </div>

          {/* Right Section */}
          <div className="nav-right">
            {/* City Selector */}
            <div className="city-selector-container">
              <button 
                className="city-selector-btn"
                onClick={() => setShowCityDropdown(!showCityDropdown)}
              >
                <MapPin size={16} className="pin-icon" />
                <span>{selectedCity}</span>
                <ChevronDown size={14} />
              </button>

              {showCityDropdown && (
                <div className="city-dropdown">
                  {CITIES.map((city) => (
                    <div
                      key={city}
                      className={`city-option ${selectedCity === city ? 'active' : ''}`}
                      onClick={() => {
                        setSelectedCity(city);
                        setShowCityDropdown(false);
                      }}
                    >
                      {city}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* User Profile / Login */}
            {currentUser ? (
              <div className="user-profile-menu">
                <button 
                  className="user-btn"
                  onClick={() => navigateTo('dashboard')}
                >
                  <User size={16} />
                  <span>Hi, {currentUser.name.split(' ')[0]}</span>
                </button>
                <div className="profile-dropdown">
                  <div className="profile-dropdown-item" onClick={() => navigateTo('dashboard')}>
                    <Ticket size={16} />
                    <span>My Bookings</span>
                  </div>
                  <div className="profile-dropdown-item logout" onClick={logout}>
                    <LogOut size={16} />
                    <span>Logout</span>
                  </div>
                </div>
              </div>
            ) : (
              <button 
                className="login-btn"
                onClick={() => setIsAuthModalOpen(true)}
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Auth Modal */}
      {isAuthModalOpen && (
        <div className="modal-backdrop">
          <div className="auth-modal fade-in">
            <div className="auth-header">
              <h2>Welcome to ShowTime</h2>
              <p>Simulating JWT User Authentication Service</p>
              <button 
                className="close-modal-btn"
                onClick={() => setIsAuthModalOpen(false)}
              >
                &times;
              </button>
            </div>
            <form onSubmit={handleLoginSubmit} className="auth-form">
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="john.doe@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="auth-info-alert">
                <strong>🔧 System Details:</strong> Submitting this form will query our simulated Auth Service, create a secure JWT validation token, and log the SQL queries in PostgreSQL.
              </div>
              <button type="submit" className="auth-submit-btn">
                Authorize & Register
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
