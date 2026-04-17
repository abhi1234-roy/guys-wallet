import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <main>
      <section className="py-5 mt-5">
        <div className="container mt-5 pt-5 text-center">
          <span className="badge rounded-pill bg-primary bg-opacity-10 text-primary mb-4 px-4 py-2 border border-primary-subtle animate-fade-in" style={{ fontSize: '0.875rem', fontWeight: '600', letterSpacing: '-0.01em' }}>
            🎉 Guy's Wallet is now live
          </span>
          <h1 className="display-3 fw-bold mb-4 animate-fade-in stagger-1" style={{ lineHeight: '1.1', letterSpacing: '-0.03em' }}>
            Self-custody made <br />
            <span className="text-primary" style={{ background: 'linear-gradient(135deg, #3B82F6, #2563EB)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              intelligently simple.
            </span>
          </h1>
          <p className="lead text-muted-custom mx-auto mb-5 animate-fade-in stagger-2" style={{ maxWidth: '640px', fontSize: '1.25rem', lineHeight: '1.7' }}>
            Secure your digital assets with institutional-grade multisig protection, wrapped in a beautiful, everyday interface.
          </p>
          <div className="d-flex justify-content-center gap-3 flex-wrap animate-fade-in stagger-3">
            <Link to="/dashboard" className="btn btn-fintech btn-lg px-4 py-3" style={{ fontSize: '1rem' }}>
              Get Started
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="ms-2" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
            <Link to="/features" className="btn btn-fintech btn-fintech-outline btn-lg px-4 py-3" style={{ fontSize: '1rem' }}>
              View Security
            </Link>
          </div>
        </div>
      </section>

      <section className="py-5 mt-5 mb-5">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-4 animate-fade-in-scale stagger-1">
              <div className="surface-card surface-card--hoverable p-5 h-100">
                <div className="card-icon-wrapper">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                  </svg>
                </div>
                <h3 className="h5 fw-bold mb-3" style={{ fontSize: '1.25rem', letterSpacing: '-0.02em' }}>Cold Storage Ready</h3>
                <p className="text-muted-custom mb-0" style={{ lineHeight: '1.7', fontSize: '0.9375rem' }}>
                  Seamlessly integrate with hardware wallets like Ledger and Trezor without exposing private keys.
                </p>
              </div>
            </div>
            <div className="col-md-4 animate-fade-in-scale stagger-2">
              <div className="surface-card surface-card--hoverable p-5 h-100">
                <div className="card-icon-wrapper">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                  </svg>
                </div>
                <h3 className="h5 fw-bold mb-3" style={{ fontSize: '1.25rem', letterSpacing: '-0.02em' }}>Time-Locked Recovery</h3>
                <p className="text-muted-custom mb-0" style={{ lineHeight: '1.7', fontSize: '0.9375rem' }}>
                  Ensure inheritance and prevent loss of funds with advanced on-chain time-locking mechanics.
                </p>
              </div>
            </div>
            <div className="col-md-4 animate-fade-in-scale stagger-3">
              <div className="surface-card surface-card--hoverable p-5 h-100">
                <div className="card-icon-wrapper">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                  </svg>
                </div>
                <h3 className="h5 fw-bold mb-3" style={{ fontSize: '1.25rem', letterSpacing: '-0.02em' }}>Fee Optimization</h3>
                <p className="text-muted-custom mb-0" style={{ lineHeight: '1.7', fontSize: '0.9375rem' }}>
                  Smart algorithms batch transactions and suggest optimal network fees to save you money.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
