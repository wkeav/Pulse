import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <img 
            src="/BHA-Logo.png" 
            alt="Black Heart Association Logo" 
            className="navbar-logo-img"
          />
        </Link>
        
        <div className="navbar-menu">
          <Link 
            to="/" 
            className={`navbar-link ${location.pathname === '/' ? 'active' : ''}`}
          >
            Home
          </Link>
          <Link 
            to="/calendar" 
            className={`navbar-link ${location.pathname === '/calendar' ? 'active' : ''}`}
          >
            Calendar
          </Link>
          <Link 
            to="/map" 
            className={`navbar-link ${location.pathname === '/map' ? 'active' : ''}`}
          >
            Map
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
