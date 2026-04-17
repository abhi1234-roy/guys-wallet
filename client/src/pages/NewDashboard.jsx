import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import DashboardTransactions from './DashboardTransactions';
import DashboardSettings from './DashboardSettings';

const NewDashboard = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [activePage, setActivePage] = useState('portfolio');
  const [wallets, setWallets] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [selectedWallet, setSelectedWallet] = useState(null);
  const [showSendModal, setShowSendModal] = useState(false);
  const [showReceiveModal, setShowReceiveModal] = useState(false);
  const [loadingData, setLoadingData] = useState(true);
  const [error, setError] = useState('');

  const [sendForm, setSendForm] = useState({
    toAddress: '',
    amount: '',
    description: ''
  });

  const [receiveForm, setReceiveForm] = useState({
    fromAddress: '',
    amount: '',
    description: ''
  });

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login');
    } else if (user) {
      fetchWallets();
      fetchTransactions();
    }
  }, [user, loading, navigate]);

  const fetchWallets = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/wallets');
      setWallets(response.data);
      if (response.data.length > 0) {
        setSelectedWallet(response.data[0]);
      }
      setLoadingData(false);
    } catch (error) {
      console.error('Error fetching wallets:', error);
      setError('Failed to load wallets');
      setLoadingData(false);
    }
  };

  const fetchTransactions = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/transactions');
      setTransactions(response.data);
    } catch (error) {
      console.error('Error fetching transactions:', error);
    }
  };

  const handleSend = async (e) => {
    e.preventDefault();
    setError('');

    if (!selectedWallet) {
      setError('Please select a wallet');
      return;
    }

    try {
      const response = await axios.post('http://localhost:5000/api/transactions/send', {
        walletId: selectedWallet._id,
        toAddress: sendForm.toAddress,
        amount: parseFloat(sendForm.amount),
        description: sendForm.description
      });

      setWallets(wallets.map(w => 
        w._id === selectedWallet._id ? response.data.wallet : w
      ));
      setSelectedWallet(response.data.wallet);
      setTransactions([response.data.transaction, ...transactions]);
      setShowSendModal(false);
      setSendForm({ toAddress: '', amount: '', description: '' });
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to send transaction');
    }
  };

  const handleReceive = async (e) => {
    e.preventDefault();
    setError('');

    if (!selectedWallet) {
      setError('Please select a wallet');
      return;
    }

    try {
      const response = await axios.post('http://localhost:5000/api/transactions/receive', {
        walletId: selectedWallet._id,
        fromAddress: receiveForm.fromAddress,
        amount: parseFloat(receiveForm.amount),
        description: receiveForm.description
      });

      setWallets(wallets.map(w => 
        w._id === selectedWallet._id ? response.data.wallet : w
      ));
      setSelectedWallet(response.data.wallet);
      setTransactions([response.data.transaction, ...transactions]);
      setShowReceiveModal(false);
      setReceiveForm({ fromAddress: '', amount: '', description: '' });
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to receive transaction');
    }
  };

  const getTotalBalance = () => {
    return wallets.reduce((sum, wallet) => sum + wallet.balance, 0);
  };

  const formatDate = (date) => {
    const d = new Date(date);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (d.toDateString() === today.toDateString()) {
      return `Today, ${d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`;
    } else if (d.toDateString() === yesterday.toDateString()) {
      return `Yesterday, ${d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`;
    } else {
      return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    }
  };

  if (loading || loadingData) {
    return (
      <div className="container mt-5 pt-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid p-0" style={{ marginTop: '80px' }}>
      <div className="row g-0">
        {/* Sidebar */}
        <div className="col-auto col-md-3 col-xl-2 px-sm-2 px-0 d-none d-md-block" style={{ 
          height: 'calc(100vh - 80px)', 
          position: 'sticky', 
          top: '80px', 
          borderRight: '1px solid var(--border-color)', 
          background: 'var(--bg-surface)',
          boxShadow: 'var(--shadow-xs)'
        }}>
          <div className="d-flex flex-column align-items-center align-items-sm-start px-4 py-4 min-vh-100">
            <a href="/" className="d-flex align-items-center pb-4 mb-4 text-decoration-none border-bottom w-100" style={{ borderColor: 'var(--border-color)' }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="me-2 text-primary">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
              <span className="fs-6 fw-bold d-none d-sm-inline" style={{ color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>Guy's Wallet</span>
            </a>
            <ul className="nav nav-pills flex-column mb-sm-auto mb-0 align-items-center align-items-sm-start w-100" id="menu">
              <li className="nav-item w-100 mb-2">
                <button onClick={() => setActivePage('portfolio')} className="nav-link text-decoration-none d-flex align-items-center w-100" style={{ 
                  color: activePage === 'portfolio' ? 'var(--highlight)' : 'var(--text-secondary)', 
                  padding: '0.875rem 1rem', 
                  borderRadius: 'var(--radius-lg)', 
                  background: activePage === 'portfolio' ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
                  fontWeight: activePage === 'portfolio' ? '600' : '500',
                  fontSize: '0.9375rem',
                  letterSpacing: '-0.01em',
                  transition: 'var(--transition-fast)',
                  border: 'none',
                  cursor: 'pointer'
                }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="me-2">
                    <rect x="3" y="3" width="7" height="7"></rect>
                    <rect x="14" y="3" width="7" height="7"></rect>
                    <rect x="14" y="14" width="7" height="7"></rect>
                    <rect x="3" y="14" width="7" height="7"></rect>
                  </svg>
                  <span className="d-none d-sm-inline">Portfolio</span>
                </button>
              </li>
              <li className="nav-item w-100 mb-2">
                <button onClick={() => setActivePage('transactions')} className="nav-link text-decoration-none d-flex align-items-center w-100" style={{ 
                  color: activePage === 'transactions' ? 'var(--highlight)' : 'var(--text-secondary)', 
                  padding: '0.875rem 1rem', 
                  borderRadius: 'var(--radius-lg)',
                  background: activePage === 'transactions' ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
                  fontWeight: activePage === 'transactions' ? '600' : '500',
                  fontSize: '0.9375rem',
                  letterSpacing: '-0.01em',
                  transition: 'var(--transition-fast)',
                  border: 'none',
                  cursor: 'pointer'
                }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="me-2">
                    <line x1="12" y1="1" x2="12" y2="23"></line>
                    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                  </svg>
                  <span className="d-none d-sm-inline">Transactions</span>
                </button>
              </li>
              <li className="nav-item w-100 mb-2">
                <button onClick={() => setActivePage('settings')} className="nav-link text-decoration-none d-flex align-items-center w-100" style={{ 
                  color: activePage === 'settings' ? 'var(--highlight)' : 'var(--text-secondary)', 
                  padding: '0.875rem 1rem', 
                  borderRadius: 'var(--radius-lg)',
                  background: activePage === 'settings' ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
                  fontWeight: activePage === 'settings' ? '600' : '500',
                  fontSize: '0.9375rem',
                  letterSpacing: '-0.01em',
                  transition: 'var(--transition-fast)',
                  border: 'none',
                  cursor: 'pointer'
                }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="me-2">
                    <circle cx="12" cy="12" r="3"></circle>
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                  </svg>
                  <span className="d-none d-sm-inline">Settings</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Main Content */}
        <div className="col py-5 px-4 px-md-5" style={{ background: 'var(--bg-base)', minHeight: 'calc(100vh - 80px)' }}>
          {error && (
            <div className="alert alert-danger alert-dismissible fade show mb-4" role="alert">
              {error}
              <button type="button" className="btn-close" onClick={() => setError('')}></button>
            </div>
          )}

          {/* Render different pages based on activePage */}
          {activePage === 'portfolio' && (
            <>
              <header className="d-flex justify-content-between align-items-start mb-5 animate-fade-in flex-wrap gap-3">
                <div>
                  <h2 className="h2 fw-bold mb-2" style={{ letterSpacing: '-0.03em', fontSize: '2rem' }}>Portfolio Overview</h2>
                  <p className="text-muted-custom mb-0 d-flex align-items-center gap-2" style={{ fontSize: '0.9375rem' }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10"></circle>
                      <polyline points="12 6 12 12 16 14"></polyline>
                    </svg>
                    Last updated: {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
                <button className="btn btn-fintech d-flex align-items-center" style={{ padding: '0.875rem 1.75rem', whiteSpace: 'nowrap' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="me-2">
                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                  </svg>
                  Connect Hardware Wallet
                </button>
              </header>

              {/* Quick Stats */}
          <div className="row g-3 mb-5 animate-fade-in stagger-1">
            <div className="col-6 col-md-3">
              <div className="surface-card p-4" style={{ background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.05), rgba(59, 130, 246, 0.02))' }}>
                <div className="d-flex align-items-center justify-content-between mb-2">
                  <p className="text-muted-custom mb-0 text-uppercase" style={{ fontSize: '0.6875rem', fontWeight: '700', letterSpacing: '0.05em' }}>Wallets</p>
                  <div className="rounded-circle d-flex align-items-center justify-content-center" style={{ width: '32px', height: '32px', background: 'rgba(59, 130, 246, 0.1)' }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--highlight)' }}>
                      <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                    </svg>
                  </div>
                </div>
                <h4 className="h3 fw-bold mb-0 mono-num" style={{ color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>{wallets.length}</h4>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="surface-card p-4" style={{ background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.05), rgba(16, 185, 129, 0.02))' }}>
                <div className="d-flex align-items-center justify-content-between mb-2">
                  <p className="text-muted-custom mb-0 text-uppercase" style={{ fontSize: '0.6875rem', fontWeight: '700', letterSpacing: '0.05em' }}>Total Txns</p>
                  <div className="rounded-circle d-flex align-items-center justify-content-center" style={{ width: '32px', height: '32px', background: 'rgba(16, 185, 129, 0.1)' }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--success)' }}>
                      <line x1="12" y1="1" x2="12" y2="23"></line>
                      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                    </svg>
                  </div>
                </div>
                <h4 className="h3 fw-bold mb-0 mono-num" style={{ color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>{transactions.length}</h4>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="surface-card p-4" style={{ background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.05), rgba(245, 158, 11, 0.02))' }}>
                <div className="d-flex align-items-center justify-content-between mb-2">
                  <p className="text-muted-custom mb-0 text-uppercase" style={{ fontSize: '0.6875rem', fontWeight: '700', letterSpacing: '0.05em' }}>BTC Price</p>
                  <div className="rounded-circle d-flex align-items-center justify-content-center" style={{ width: '32px', height: '32px', background: 'rgba(245, 158, 11, 0.1)' }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#F59E0B' }}>
                      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                      <polyline points="17 6 23 6 23 12"></polyline>
                    </svg>
                  </div>
                </div>
                <h4 className="h3 fw-bold mb-0 mono-num" style={{ color: 'var(--text-primary)', letterSpacing: '-0.02em', fontSize: '1.5rem' }}>$58K</h4>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="surface-card p-4" style={{ background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.05), rgba(139, 92, 246, 0.02))' }}>
                <div className="d-flex align-items-center justify-content-between mb-2">
                  <p className="text-muted-custom mb-0 text-uppercase" style={{ fontSize: '0.6875rem', fontWeight: '700', letterSpacing: '0.05em' }}>24h Change</p>
                  <div className="rounded-circle d-flex align-items-center justify-content-center" style={{ width: '32px', height: '32px', background: 'rgba(139, 92, 246, 0.1)' }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#8B5CF6' }}>
                      <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                    </svg>
                  </div>
                </div>
                <h4 className="h3 fw-bold mb-0 mono-num text-success-custom" style={{ letterSpacing: '-0.02em' }}>+2.4%</h4>
              </div>
            </div>
          </div>

          <div className="row g-4 mb-5">
            {/* Total Balance Card */}
            <div className="col-12 col-lg-8 animate-fade-in-scale stagger-1">
              <div className="surface-card p-5 h-100">
                <div className="d-flex justify-content-between align-items-start mb-4">
                  <div>
                    <p className="text-muted-custom mb-2 text-uppercase" style={{ fontSize: '0.75rem', fontWeight: '700', letterSpacing: '0.05em' }}>Total Balance</p>
                    <h3 className="display-4 fw-bold mono-num mb-0" style={{ letterSpacing: '-0.02em' }}>
                      ${(getTotalBalance() * 58000).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </h3>
                  </div>
                  <div className="badge bg-success bg-opacity-10 text-success px-3 py-2" style={{ fontSize: '0.875rem', fontWeight: '600', borderRadius: 'var(--radius-md)' }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="me-1" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
                      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                      <polyline points="17 6 23 6 23 12"></polyline>
                    </svg>
                    +2.4%
                  </div>
                </div>
                
                <div className="w-100 rounded-3 mt-4 p-3" style={{ 
                  height: '140px', 
                  background: 'linear-gradient(180deg, rgba(59,130,246,0.08) 0%, rgba(59,130,246,0) 100%)', 
                  border: '1px solid rgba(59,130,246,0.1)',
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  <svg className="w-100 h-100" style={{ position: 'absolute', bottom: 0, left: 0 }} preserveAspectRatio="none" viewBox="0 0 100 100">
                    <defs>
                      <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" style={{ stopColor: 'var(--highlight)', stopOpacity: 0.3 }} />
                        <stop offset="100%" style={{ stopColor: 'var(--highlight)', stopOpacity: 0 }} />
                      </linearGradient>
                    </defs>
                    <path d="M0 100 L 0 50 Q 25 30 50 60 T 100 20 L 100 100 Z" fill="url(#chartGradient)"></path>
                    <path d="M0 50 Q 25 30 50 60 T 100 20" fill="none" stroke="var(--highlight)" strokeWidth="2.5" strokeLinecap="round"></path>
                  </svg>
                </div>
              </div>
            </div>

            {/* Wallet Card */}
            <div className="col-12 col-lg-4 animate-fade-in-scale stagger-2">
              <div className="surface-card p-5 h-100 d-flex flex-column justify-content-between">
                {selectedWallet ? (
                  <>
                    <div>
                      <p className="text-muted-custom mb-3 text-uppercase" style={{ fontSize: '0.75rem', fontWeight: '700', letterSpacing: '0.05em' }}>
                        {selectedWallet.name} ({selectedWallet.currency})
                      </p>
                      <h4 className="h2 fw-bold mono-num mb-2" style={{ letterSpacing: '-0.02em' }}>{selectedWallet.balance.toFixed(4)} {selectedWallet.currency}</h4>
                      <p className="text-muted-custom mono-num mb-3" style={{ fontSize: '0.9375rem' }}>
                        ≈ ${(selectedWallet.balance * 58000).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </p>
                      <div className="p-3 rounded-3" style={{ background: 'var(--bg-base)', border: '1px solid var(--border-color)' }}>
                        <small className="text-muted-custom d-block" style={{ fontSize: '0.6875rem', wordBreak: 'break-all', fontFamily: 'monospace', lineHeight: '1.5' }}>
                          {selectedWallet.address}
                        </small>
                      </div>
                    </div>
                    <div className="d-flex gap-2 mt-4">
                      <button 
                        className="btn btn-fintech flex-grow-1"
                        onClick={() => setShowReceiveModal(true)}
                        style={{ padding: '0.75rem 1rem' }}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="me-1" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
                          <path d="M12 5v14M19 12l-7 7-7-7"/>
                        </svg>
                        Receive
                      </button>
                      <button 
                        className="btn btn-fintech btn-fintech-outline flex-grow-1"
                        onClick={() => setShowSendModal(true)}
                        style={{ padding: '0.75rem 1rem' }}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="me-1" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
                          <path d="M12 19V5M5 12l7-7 7 7"/>
                        </svg>
                        Send
                      </button>
                    </div>
                  </>
                ) : (
                  <p className="text-muted-custom">No wallet available</p>
                )}
              </div>
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="d-flex justify-content-between align-items-center mb-4 animate-fade-in stagger-3">
            <h5 className="fw-bold mb-0" style={{ fontSize: '1.25rem', letterSpacing: '-0.02em' }}>Recent Transactions</h5>
            <button className="btn btn-sm" style={{ color: 'var(--highlight)', background: 'transparent', border: 'none', fontWeight: '600', fontSize: '0.875rem' }}>
              View All
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ms-1" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
          </div>
          <div className="surface-card p-0 overflow-hidden animate-fade-in-scale stagger-3">
            {transactions.length > 0 ? (
              transactions.map((tx, index) => (
                <div 
                  key={tx._id} 
                  className="d-flex justify-content-between align-items-center p-4" 
                  style={{ 
                    borderBottom: index < transactions.length - 1 ? '1px solid var(--border-color)' : 'none',
                    transition: 'var(--transition-fast)',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'var(--bg-base)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  <div className="d-flex align-items-center gap-3">
                    <div className={`rounded-circle d-flex align-items-center justify-content-center ${tx.type === 'receive' ? 'bg-success bg-opacity-10 text-success' : 'bg-secondary bg-opacity-10 text-secondary'}`} style={{ width: '48px', height: '48px' }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        {tx.type === 'receive' ? (
                          <path d="M12 19V5M5 12l7-7 7 7"/>
                        ) : (
                          <path d="M12 5v14M19 12l-7 7-7-7"/>
                        )}
                      </svg>
                    </div>
                    <div>
                      <p className="mb-1 fw-bold" style={{ fontSize: '0.9375rem', letterSpacing: '-0.01em' }}>{tx.description}</p>
                      <small className="text-muted-custom mono-num" style={{ fontSize: '0.8125rem' }}>{formatDate(tx.createdAt)}</small>
                    </div>
                  </div>
                  <div className="text-end">
                    <p className={`mb-1 fw-bold mono-num ${tx.type === 'receive' ? 'text-success-custom' : ''}`} style={{ color: tx.type === 'send' ? 'var(--text-primary)' : '', fontSize: '0.9375rem', letterSpacing: '-0.01em' }}>
                      {tx.type === 'receive' ? '+' : '-'}{tx.amount.toFixed(4)} {tx.currency}
                    </p>
                    <small className="text-muted-custom mono-num" style={{ fontSize: '0.8125rem' }}>
                      <span className={`badge ${tx.status === 'completed' ? 'bg-success' : 'bg-warning'} bg-opacity-10`} style={{ fontSize: '0.75rem', fontWeight: '600', padding: '0.25rem 0.5rem', borderRadius: 'var(--radius-sm)', color: tx.status === 'completed' ? 'var(--success)' : '#F59E0B' }}>
                        {tx.status}
                      </span>
                    </small>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-5 text-center">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-muted-custom mb-3" style={{ opacity: 0.5 }}>
                  <line x1="12" y1="1" x2="12" y2="23"></line>
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                </svg>
                <p className="text-muted-custom mb-0" style={{ fontSize: '0.9375rem' }}>No transactions yet</p>
              </div>
            )}
          </div>
            </>
          )}

          {/* Transactions Page */}
          {activePage === 'transactions' && (
            <DashboardTransactions transactions={transactions} formatDate={formatDate} />
          )}

          {/* Settings Page */}
          {activePage === 'settings' && (
            <DashboardSettings wallets={wallets} />
          )}
        </div>
      </div>

      {/* Send Modal */}
      {showSendModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content" style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-color)' }}>
              <div className="modal-header" style={{ borderColor: 'var(--border-color)' }}>
                <h5 className="modal-title" style={{ color: 'var(--text-primary)' }}>Send Crypto</h5>
                <button type="button" className="btn-close" onClick={() => setShowSendModal(false)}></button>
              </div>
              <form onSubmit={handleSend}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label" style={{ color: 'var(--text-primary)' }}>To Address</label>
                    <input
                      type="text"
                      className="form-control"
                      value={sendForm.toAddress}
                      onChange={(e) => setSendForm({ ...sendForm, toAddress: e.target.value })}
                      required
                      placeholder="Enter recipient address"
                      style={{ backgroundColor: 'transparent', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label" style={{ color: 'var(--text-primary)' }}>Amount ({selectedWallet?.currency})</label>
                    <input
                      type="number"
                      step="0.0001"
                      className="form-control"
                      value={sendForm.amount}
                      onChange={(e) => setSendForm({ ...sendForm, amount: e.target.value })}
                      required
                      placeholder="0.0000"
                      style={{ backgroundColor: 'transparent', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                    />
                    <small className="text-muted-custom">Available: {selectedWallet?.balance.toFixed(4)} {selectedWallet?.currency}</small>
                  </div>
                  <div className="mb-3">
                    <label className="form-label" style={{ color: 'var(--text-primary)' }}>Description (Optional)</label>
                    <input
                      type="text"
                      className="form-control"
                      value={sendForm.description}
                      onChange={(e) => setSendForm({ ...sendForm, description: e.target.value })}
                      placeholder="What's this for?"
                      style={{ backgroundColor: 'transparent', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                    />
                  </div>
                </div>
                <div className="modal-footer" style={{ borderColor: 'var(--border-color)' }}>
                  <button type="button" className="btn btn-fintech btn-fintech-outline" onClick={() => setShowSendModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-fintech">Send</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Receive Modal */}
      {showReceiveModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content" style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-color)' }}>
              <div className="modal-header" style={{ borderColor: 'var(--border-color)' }}>
                <h5 className="modal-title" style={{ color: 'var(--text-primary)' }}>Receive Crypto</h5>
                <button type="button" className="btn-close" onClick={() => setShowReceiveModal(false)}></button>
              </div>
              <form onSubmit={handleReceive}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label" style={{ color: 'var(--text-primary)' }}>Your Address</label>
                    <div className="input-group">
                      <input
                        type="text"
                        className="form-control"
                        value={selectedWallet?.address}
                        readOnly
                        style={{ backgroundColor: 'var(--bg-base)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                      />
                      <button 
                        className="btn btn-fintech-outline" 
                        type="button"
                        onClick={() => navigator.clipboard.writeText(selectedWallet?.address)}
                      >
                        Copy
                      </button>
                    </div>
                  </div>
                  <div className="mb-3">
                    <label className="form-label" style={{ color: 'var(--text-primary)' }}>From Address (Optional)</label>
                    <input
                      type="text"
                      className="form-control"
                      value={receiveForm.fromAddress}
                      onChange={(e) => setReceiveForm({ ...receiveForm, fromAddress: e.target.value })}
                      placeholder="Sender's address"
                      style={{ backgroundColor: 'transparent', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label" style={{ color: 'var(--text-primary)' }}>Amount ({selectedWallet?.currency})</label>
                    <input
                      type="number"
                      step="0.0001"
                      className="form-control"
                      value={receiveForm.amount}
                      onChange={(e) => setReceiveForm({ ...receiveForm, amount: e.target.value })}
                      required
                      placeholder="0.0000"
                      style={{ backgroundColor: 'transparent', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label" style={{ color: 'var(--text-primary)' }}>Description (Optional)</label>
                    <input
                      type="text"
                      className="form-control"
                      value={receiveForm.description}
                      onChange={(e) => setReceiveForm({ ...receiveForm, description: e.target.value })}
                      placeholder="What's this for?"
                      style={{ backgroundColor: 'transparent', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                    />
                  </div>
                </div>
                <div className="modal-footer" style={{ borderColor: 'var(--border-color)' }}>
                  <button type="button" className="btn btn-fintech btn-fintech-outline" onClick={() => setShowReceiveModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-fintech">Confirm Receipt</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NewDashboard;
