import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="py-5 mt-auto border-top" style={{ borderColor: 'var(--border-color)', background: 'var(--bg-surface)' }}>
      <div className="container">
        <div className="row text-muted-custom">
          <div className="col-md-5 mb-4">
            <div className="d-flex align-items-center mb-3">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="me-2 text-primary">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
              <h5 className="fw-bold mb-0" style={{ color: 'var(--text-primary)', fontSize: '1.125rem', letterSpacing: '-0.02em' }}>Guy's Wallet</h5>
            </div>
            <p className="mb-4" style={{ fontSize: '0.9375rem', lineHeight: '1.7', maxWidth: '320px' }}>
              Master-level engineering for modern finance. Secure your digital assets with confidence.
            </p>
            <div className="d-flex gap-3">
              <a href="#" className="text-muted-custom" style={{ transition: 'var(--transition-fast)' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="#" className="text-muted-custom" style={{ transition: 'var(--transition-fast)' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
              <a href="#" className="text-muted-custom" style={{ transition: 'var(--transition-fast)' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
            </div>
          </div>
          <div className="col-md-2 mb-4">
            <h6 className="fw-bold mb-3" style={{ color: 'var(--text-primary)', fontSize: '0.875rem', letterSpacing: '-0.01em' }}>Product</h6>
            <ul className="list-unstyled" style={{ fontSize: '0.9375rem' }}>
              <li className="mb-2">
                <Link to="/dashboard" className="text-muted-custom" style={{ transition: 'var(--transition-fast)', textDecoration: 'none' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>
                  Wallet
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/features" className="text-muted-custom" style={{ transition: 'var(--transition-fast)', textDecoration: 'none' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>
                  Security
                </Link>
              </li>
            </ul>
          </div>
          <div className="col-md-2 mb-4">
            <h6 className="fw-bold mb-3" style={{ color: 'var(--text-primary)', fontSize: '0.875rem', letterSpacing: '-0.01em' }}>Company</h6>
            <ul className="list-unstyled" style={{ fontSize: '0.9375rem' }}>
              <li className="mb-2">
                <Link to="/about" className="text-muted-custom" style={{ transition: 'var(--transition-fast)', textDecoration: 'none' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>
                  About
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/contact" className="text-muted-custom" style={{ transition: 'var(--transition-fast)', textDecoration: 'none' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div className="col-md-3 mb-4">
            <h6 className="fw-bold mb-3" style={{ color: 'var(--text-primary)', fontSize: '0.875rem', letterSpacing: '-0.01em' }}>Stay Updated</h6>
            <p className="mb-3" style={{ fontSize: '0.875rem', lineHeight: '1.6' }}>
              Get the latest updates on security and features.
            </p>
            <div className="d-flex gap-2">
              <input 
                type="email" 
                className="form-control form-control-sm" 
                placeholder="Enter email"
                style={{ 
                  background: 'var(--bg-base)', 
                  border: '1.5px solid var(--border-color)', 
                  borderRadius: 'var(--radius-md)',
                  padding: '0.625rem 0.875rem',
                  fontSize: '0.875rem',
                  color: 'var(--text-primary)'
                }}
              />
              <button className="btn btn-fintech btn-sm" style={{ padding: '0.625rem 1rem', whiteSpace: 'nowrap' }}>
                Subscribe
              </button>
            </div>
          </div>
        </div>
        <div className="row mt-4 pt-4 border-top" style={{ borderColor: 'var(--border-color)' }}>
          <div className="col-12 text-center">
            <p className="text-muted-custom mb-0" style={{ fontSize: '0.875rem' }}>
              © {new Date().getFullYear()} Guy's Wallet. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
