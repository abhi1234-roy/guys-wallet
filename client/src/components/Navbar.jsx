import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar navbar-expand-lg fixed-top nav-glass" aria-label="Main Navigation" style={{ padding: '1rem 0' }}>
      <div className="container">
        <Link className="navbar-brand fw-bold d-flex align-items-center" to="/" style={{ fontSize: '1.125rem', letterSpacing: '-0.02em', transition: 'var(--transition-fast)' }}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="me-2 text-primary">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
          Guy's Wallet
        </Link>
        <button 
          className="navbar-toggler border-0" 
          type="button" 
          onClick={() => setIsOpen(!isOpen)}
          aria-controls="navbarNav" 
          aria-expanded={isOpen} 
          aria-label="Toggle navigation"
          style={{ padding: '0.5rem' }}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`} id="navbarNav">
          <ul className="navbar-nav mx-auto" style={{ gap: '0.5rem' }}>
            <li className="nav-item">
              <Link 
                className={`nav-link ${isActive('/') ? 'active' : ''}`} 
                to="/"
                style={{ 
                  fontWeight: isActive('/') ? '600' : '500',
                  color: isActive('/') ? 'var(--text-primary)' : 'var(--text-secondary)',
                  padding: '0.5rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  transition: 'var(--transition-fast)',
                  position: 'relative'
                }}
              >
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                className={`nav-link ${isActive('/features') ? 'active' : ''}`} 
                to="/features"
                style={{ 
                  fontWeight: isActive('/features') ? '600' : '500',
                  color: isActive('/features') ? 'var(--text-primary)' : 'var(--text-secondary)',
                  padding: '0.5rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  transition: 'var(--transition-fast)'
                }}
              >
                Features
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                className={`nav-link ${isActive('/about') ? 'active' : ''}`} 
                to="/about"
                style={{ 
                  fontWeight: isActive('/about') ? '600' : '500',
                  color: isActive('/about') ? 'var(--text-primary)' : 'var(--text-secondary)',
                  padding: '0.5rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  transition: 'var(--transition-fast)'
                }}
              >
                About
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                className={`nav-link ${isActive('/contact') ? 'active' : ''}`} 
                to="/contact"
                style={{ 
                  fontWeight: isActive('/contact') ? '600' : '500',
                  color: isActive('/contact') ? 'var(--text-primary)' : 'var(--text-secondary)',
                  padding: '0.5rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  transition: 'var(--transition-fast)'
                }}
              >
                Contact
              </Link>
            </li>
          </ul>
          <div className="d-flex align-items-center gap-3">
            <button 
              onClick={toggleTheme} 
              className="btn p-2 d-flex align-items-center justify-content-center" 
              aria-label="Toggle Dark Mode"
              style={{ 
                background: 'transparent',
                border: '1.5px solid var(--border-color)',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                transition: 'var(--transition-fast)',
                color: 'var(--text-primary)'
              }}
            >
              {theme === 'dark' ? (
                <svg id="sunIcon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="5"></circle>
                  <line x1="12" y1="1" x2="12" y2="3"></line>
                  <line x1="12" y1="21" x2="12" y2="23"></line>
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                  <line x1="1" y1="12" x2="3" y2="12"></line>
                  <line x1="21" y1="12" x2="23" y2="12"></line>
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                </svg>
              ) : (
                <svg id="moonIcon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                </svg>
              )}
            </button>
            {user ? (
              <>
                <Link to="/dashboard" className="btn btn-fintech" style={{ padding: '0.625rem 1.5rem' }}>Dashboard</Link>
                <button onClick={logout} className="btn btn-fintech btn-fintech-outline" style={{ padding: '0.625rem 1.5rem' }}>Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-fintech btn-fintech-outline" style={{ padding: '0.625rem 1.5rem' }}>Login</Link>
                <Link to="/signup" className="btn btn-fintech" style={{ padding: '0.625rem 1.5rem' }}>Sign Up</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
