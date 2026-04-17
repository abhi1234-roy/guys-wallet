import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

const Dashboard = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login');
    }
  }, [user, loading, navigate]);

  if (loading) {
    return <div className="container mt-5 pt-5 text-center">Loading...</div>;
  }

  return (
    <div className="container-fluid p-0">
      <div className="row g-0">
        <div className="col-auto col-md-3 col-xl-2 px-sm-2 px-0 d-none d-md-block" style={{ 
          height: '100vh', 
          position: 'sticky', 
          top: 0, 
          borderRight: '1px solid var(--border-color)', 
          background: 'var(--bg-surface)' 
        }}>
          <div className="d-flex flex-column align-items-center align-items-sm-start px-3 pt-4 min-vh-100">
            <a href="/" className="d-flex align-items-center pb-3 mb-4 text-decoration-none border-bottom w-100" style={{ borderColor: 'var(--border-color)' }}>
              <span className="fs-5 fw-bold d-none d-sm-inline" style={{ color: 'var(--text-primary)' }}>Guy's Wallet</span>
            </a>
            <ul className="nav nav-pills flex-column mb-sm-auto mb-0 align-items-center align-items-sm-start w-100" id="menu">
              <li className="nav-item w-100 mb-2">
                <a href="#" className="nav-link active text-decoration-none" style={{ 
                  color: 'var(--highlight)', 
                  padding: '0.75rem 1rem', 
                  borderRadius: 'var(--radius-md)', 
                  background: 'rgba(59, 130, 246, 0.1)' 
                }}>
                  <span className="ms-1 d-none d-sm-inline">Portfolio</span>
                </a>
              </li>
              <li className="nav-item w-100 mb-2">
                <a href="#" className="nav-link text-decoration-none" style={{ 
                  color: 'var(--text-secondary)', 
                  padding: '0.75rem 1rem', 
                  borderRadius: 'var(--radius-md)' 
                }}>
                  <span className="ms-1 d-none d-sm-inline">Send/Receive</span>
                </a>
              </li>
              <li className="nav-item w-100 mb-2">
                <a href="#" className="nav-link text-decoration-none" style={{ 
                  color: 'var(--text-secondary)', 
                  padding: '0.75rem 1rem', 
                  borderRadius: 'var(--radius-md)' 
                }}>
                  <span className="ms-1 d-none d-sm-inline">Settings</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="col py-4 px-4 px-md-5">
          <header className="d-flex justify-content-between align-items-center mb-5">
            <h2 className="h3 fw-bold mb-0">Portfolio</h2>
            <button className="btn btn-fintech">Connect Hardware Wallet</button>
          </header>

          <div className="row g-4 mb-5">
            <div className="col-12 col-lg-8">
              <div className="surface-card p-4 h-100">
                <p className="text-muted-custom mb-1 text-uppercase small fw-bold">Total Balance</p>
                <h3 className="display-4 fw-bold mono-num mb-3">
                  $142,500.00 <span className="fs-5 text-success-custom">+2.4%</span>
                </h3>
                
                <div className="w-100 rounded mt-4" style={{ 
                  height: '120px', 
                  background: 'linear-gradient(180deg, rgba(59,130,246,0.1) 0%, rgba(59,130,246,0) 100%)', 
                  borderBottom: '2px solid var(--highlight)', 
                  position: 'relative' 
                }}>
                  <svg className="w-100 h-100" style={{ position: 'absolute', bottom: 0, left: 0 }} preserveAspectRatio="none" viewBox="0 0 100 100">
                    <path d="M0 100 L 0 50 Q 25 30 50 60 T 100 20 L 100 100 Z" fill="rgba(59,130,246,0.2)"></path>
                    <path d="M0 50 Q 25 30 50 60 T 100 20" fill="none" stroke="var(--highlight)" strokeWidth="2"></path>
                  </svg>
                </div>
              </div>
            </div>
            <div className="col-12 col-lg-4">
              <div className="surface-card p-4 h-100 d-flex flex-column justify-content-between">
                <div>
                  <p className="text-muted-custom mb-1 text-uppercase small fw-bold">Bitcoin (BTC)</p>
                  <h4 className="h2 fw-bold mono-num">2.4501 BTC</h4>
                  <p className="text-muted-custom mono-num">≈ $142,500.00</p>
                </div>
                <div className="d-flex gap-2 mt-4">
                  <button className="btn btn-fintech flex-grow-1 py-2">Receive</button>
                  <button className="btn btn-fintech btn-fintech-outline flex-grow-1 py-2">Send</button>
                </div>
              </div>
            </div>
          </div>

          <h5 className="fw-bold mb-4">Recent Transactions</h5>
          <div className="surface-card p-0 overflow-hidden">
            <div className="d-flex justify-content-between align-items-center p-4" style={{ borderBottom: '1px solid var(--border-color)' }}>
              <div className="d-flex align-items-center gap-3">
                <div className="rounded-circle bg-success bg-opacity-10 text-success p-2">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 19V5M5 12l7-7 7 7"/>
                  </svg>
                </div>
                <div>
                  <p className="mb-0 fw-bold">Received BTC</p>
                  <small className="text-muted-custom mono-num">Today, 14:32 PM</small>
                </div>
              </div>
              <div className="text-end">
                <p className="mb-0 fw-bold text-success-custom mono-num">+0.05 BTC</p>
                <small className="text-muted-custom mono-num">Confirmed</small>
              </div>
            </div>
            <div className="d-flex justify-content-between align-items-center p-4">
              <div className="d-flex align-items-center gap-3">
                <div className="rounded-circle bg-secondary bg-opacity-10 text-secondary p-2">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 5v14M19 12l-7 7-7-7"/>
                  </svg>
                </div>
                <div>
                  <p className="mb-0 fw-bold">Sent to Vault</p>
                  <small className="text-muted-custom mono-num">Yesterday, 09:15 AM</small>
                </div>
              </div>
              <div className="text-end">
                <p className="mb-0 fw-bold mono-num" style={{ color: 'var(--text-primary)' }}>-0.12 BTC</p>
                <small className="text-muted-custom mono-num">Confirmed</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
