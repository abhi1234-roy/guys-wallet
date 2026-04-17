import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

const DashboardSettings = ({ wallets }) => {
  const { theme, toggleTheme } = useTheme();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('general');

  const [generalSettings, setGeneralSettings] = useState({
    notifications: true,
    emailAlerts: false,
    twoFactorAuth: false,
    autoLock: '15'
  });

  const [securitySettings, setSecuritySettings] = useState({
    biometric: false,
    sessionTimeout: '30',
    ipWhitelist: false
  });

  const handleGeneralChange = (key, value) => {
    setGeneralSettings({ ...generalSettings, [key]: value });
  };

  const handleSecurityChange = (key, value) => {
    setSecuritySettings({ ...securitySettings, [key]: value });
  };

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="mb-5">
        <h2 className="h2 fw-bold mb-2" style={{ letterSpacing: '-0.03em', fontSize: '2rem' }}>Settings</h2>
        <p className="text-muted-custom mb-0" style={{ fontSize: '0.9375rem' }}>
          Manage your account preferences and security settings
        </p>
      </div>

      <div className="row g-4">
        {/* Sidebar Tabs */}
        <div className="col-lg-3">
          <div className="surface-card p-3">
            <nav className="nav flex-column gap-1">
              <button
                className={`nav-link text-start d-flex align-items-center ${activeTab === 'general' ? 'active' : ''}`}
                onClick={() => setActiveTab('general')}
                style={{
                  color: activeTab === 'general' ? 'var(--highlight)' : 'var(--text-secondary)',
                  background: activeTab === 'general' ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
                  border: 'none',
                  padding: '0.875rem 1rem',
                  borderRadius: 'var(--radius-lg)',
                  fontWeight: activeTab === 'general' ? '600' : '500',
                  fontSize: '0.9375rem',
                  transition: 'var(--transition-fast)'
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="me-2">
                  <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>
                General
              </button>
              <button
                className={`nav-link text-start d-flex align-items-center ${activeTab === 'security' ? 'active' : ''}`}
                onClick={() => setActiveTab('security')}
                style={{
                  color: activeTab === 'security' ? 'var(--highlight)' : 'var(--text-secondary)',
                  background: activeTab === 'security' ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
                  border: 'none',
                  padding: '0.875rem 1rem',
                  borderRadius: 'var(--radius-lg)',
                  fontWeight: activeTab === 'security' ? '600' : '500',
                  fontSize: '0.9375rem',
                  transition: 'var(--transition-fast)'
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="me-2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
                Security
              </button>
              <button
                className={`nav-link text-start d-flex align-items-center ${activeTab === 'wallets' ? 'active' : ''}`}
                onClick={() => setActiveTab('wallets')}
                style={{
                  color: activeTab === 'wallets' ? 'var(--highlight)' : 'var(--text-secondary)',
                  background: activeTab === 'wallets' ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
                  border: 'none',
                  padding: '0.875rem 1rem',
                  borderRadius: 'var(--radius-lg)',
                  fontWeight: activeTab === 'wallets' ? '600' : '500',
                  fontSize: '0.9375rem',
                  transition: 'var(--transition-fast)'
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="me-2">
                  <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                </svg>
                Wallets
              </button>
              <button
                className={`nav-link text-start d-flex align-items-center ${activeTab === 'appearance' ? 'active' : ''}`}
                onClick={() => setActiveTab('appearance')}
                style={{
                  color: activeTab === 'appearance' ? 'var(--highlight)' : 'var(--text-secondary)',
                  background: activeTab === 'appearance' ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
                  border: 'none',
                  padding: '0.875rem 1rem',
                  borderRadius: 'var(--radius-lg)',
                  fontWeight: activeTab === 'appearance' ? '600' : '500',
                  fontSize: '0.9375rem',
                  transition: 'var(--transition-fast)'
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="me-2">
                  <circle cx="12" cy="12" r="3"></circle>
                  <path d="M12 1v6M12 17v6M4.22 4.22l4.24 4.24M15.54 15.54l4.24 4.24M1 12h6M17 12h6M4.22 19.78l4.24-4.24M15.54 8.46l4.24-4.24"></path>
                </svg>
                Appearance
              </button>
            </nav>
          </div>
        </div>

        {/* Content Area */}
        <div className="col-lg-9">
          {activeTab === 'general' && (
            <div className="surface-card p-5">
              <h4 className="h5 fw-bold mb-4" style={{ letterSpacing: '-0.02em' }}>General Settings</h4>
              
              {/* Account Info */}
              <div className="mb-5 pb-4 border-bottom" style={{ borderColor: 'var(--border-color)' }}>
                <h5 className="h6 fw-bold mb-3" style={{ fontSize: '0.9375rem' }}>Account Information</h5>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label text-muted-custom" style={{ fontSize: '0.875rem', fontWeight: '600' }}>Email Address</label>
                    <input type="email" className="form-control" value={user?.email || 'user@example.com'} readOnly style={{ background: 'var(--bg-base)', border: '1.5px solid var(--border-color)', color: 'var(--text-primary)', padding: '0.75rem 1rem' }} />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label text-muted-custom" style={{ fontSize: '0.875rem', fontWeight: '600' }}>Username</label>
                    <input type="text" className="form-control" value={user?.name || 'User'} readOnly style={{ background: 'var(--bg-base)', border: '1.5px solid var(--border-color)', color: 'var(--text-primary)', padding: '0.75rem 1rem' }} />
                  </div>
                </div>
              </div>

              {/* Notifications */}
              <div className="mb-5 pb-4 border-bottom" style={{ borderColor: 'var(--border-color)' }}>
                <h5 className="h6 fw-bold mb-3" style={{ fontSize: '0.9375rem' }}>Notifications</h5>
                <div className="d-flex justify-content-between align-items-center mb-3 p-3 rounded-3" style={{ background: 'var(--bg-base)' }}>
                  <div>
                    <p className="mb-1 fw-bold" style={{ fontSize: '0.9375rem' }}>Push Notifications</p>
                    <small className="text-muted-custom">Receive notifications for transactions</small>
                  </div>
                  <div className="form-check form-switch">
                    <input className="form-check-input" type="checkbox" checked={generalSettings.notifications} onChange={(e) => handleGeneralChange('notifications', e.target.checked)} style={{ width: '48px', height: '24px', cursor: 'pointer' }} />
                  </div>
                </div>
                <div className="d-flex justify-content-between align-items-center p-3 rounded-3" style={{ background: 'var(--bg-base)' }}>
                  <div>
                    <p className="mb-1 fw-bold" style={{ fontSize: '0.9375rem' }}>Email Alerts</p>
                    <small className="text-muted-custom">Get email alerts for important events</small>
                  </div>
                  <div className="form-check form-switch">
                    <input className="form-check-input" type="checkbox" checked={generalSettings.emailAlerts} onChange={(e) => handleGeneralChange('emailAlerts', e.target.checked)} style={{ width: '48px', height: '24px', cursor: 'pointer' }} />
                  </div>
                </div>
              </div>

              {/* Auto Lock */}
              <div>
                <h5 className="h6 fw-bold mb-3" style={{ fontSize: '0.9375rem' }}>Auto Lock</h5>
                <div className="p-3 rounded-3" style={{ background: 'var(--bg-base)' }}>
                  <label className="form-label text-muted-custom mb-2" style={{ fontSize: '0.875rem', fontWeight: '600' }}>Lock wallet after inactivity</label>
                  <select className="form-select" value={generalSettings.autoLock} onChange={(e) => handleGeneralChange('autoLock', e.target.value)} style={{ background: 'var(--bg-surface)', border: '1.5px solid var(--border-color)', color: 'var(--text-primary)', padding: '0.75rem 1rem' }}>
                    <option value="5">5 minutes</option>
                    <option value="15">15 minutes</option>
                    <option value="30">30 minutes</option>
                    <option value="60">1 hour</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="surface-card p-5">
              <h4 className="h5 fw-bold mb-4" style={{ letterSpacing: '-0.02em' }}>Security Settings</h4>
              
              {/* Two-Factor Authentication */}
              <div className="mb-5 pb-4 border-bottom" style={{ borderColor: 'var(--border-color)' }}>
                <h5 className="h6 fw-bold mb-3" style={{ fontSize: '0.9375rem' }}>Two-Factor Authentication</h5>
                <div className="d-flex justify-content-between align-items-center p-4 rounded-3" style={{ background: 'var(--bg-base)' }}>
                  <div>
                    <p className="mb-1 fw-bold" style={{ fontSize: '0.9375rem' }}>Enable 2FA</p>
                    <small className="text-muted-custom">Add an extra layer of security to your account</small>
                  </div>
                  <button className="btn btn-fintech" style={{ padding: '0.625rem 1.5rem' }}>
                    Enable
                  </button>
                </div>
              </div>

              {/* Biometric */}
              <div className="mb-5 pb-4 border-bottom" style={{ borderColor: 'var(--border-color)' }}>
                <h5 className="h6 fw-bold mb-3" style={{ fontSize: '0.9375rem' }}>Biometric Authentication</h5>
                <div className="d-flex justify-content-between align-items-center p-3 rounded-3" style={{ background: 'var(--bg-base)' }}>
                  <div>
                    <p className="mb-1 fw-bold" style={{ fontSize: '0.9375rem' }}>Fingerprint/Face ID</p>
                    <small className="text-muted-custom">Use biometric authentication for quick access</small>
                  </div>
                  <div className="form-check form-switch">
                    <input className="form-check-input" type="checkbox" checked={securitySettings.biometric} onChange={(e) => handleSecurityChange('biometric', e.target.checked)} style={{ width: '48px', height: '24px', cursor: 'pointer' }} />
                  </div>
                </div>
              </div>

              {/* Session Timeout */}
              <div className="mb-5 pb-4 border-bottom" style={{ borderColor: 'var(--border-color)' }}>
                <h5 className="h6 fw-bold mb-3" style={{ fontSize: '0.9375rem' }}>Session Timeout</h5>
                <div className="p-3 rounded-3" style={{ background: 'var(--bg-base)' }}>
                  <label className="form-label text-muted-custom mb-2" style={{ fontSize: '0.875rem', fontWeight: '600' }}>Automatically log out after</label>
                  <select className="form-select" value={securitySettings.sessionTimeout} onChange={(e) => handleSecurityChange('sessionTimeout', e.target.value)} style={{ background: 'var(--bg-surface)', border: '1.5px solid var(--border-color)', color: 'var(--text-primary)', padding: '0.75rem 1rem' }}>
                    <option value="15">15 minutes</option>
                    <option value="30">30 minutes</option>
                    <option value="60">1 hour</option>
                    <option value="120">2 hours</option>
                  </select>
                </div>
              </div>

              {/* Change Password */}
              <div>
                <h5 className="h6 fw-bold mb-3" style={{ fontSize: '0.9375rem' }}>Change Password</h5>
                <div className="p-4 rounded-3" style={{ background: 'var(--bg-base)' }}>
                  <p className="text-muted-custom mb-3" style={{ fontSize: '0.875rem' }}>Update your password to keep your account secure</p>
                  <button className="btn btn-fintech" style={{ padding: '0.75rem 1.75rem' }}>
                    Change Password
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'wallets' && (
            <div className="surface-card p-5">
              <h4 className="h5 fw-bold mb-4" style={{ letterSpacing: '-0.02em' }}>Wallet Management</h4>
              
              <div className="mb-4">
                <button className="btn btn-fintech d-flex align-items-center" style={{ padding: '0.875rem 1.75rem' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="me-2">
                    <line x1="12" y1="5" x2="12" y2="19"></line>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                  </svg>
                  Add New Wallet
                </button>
              </div>

              {wallets.length > 0 ? (
                wallets.map((wallet, index) => (
                  <div key={wallet._id} className="p-4 mb-3 rounded-3" style={{ background: 'var(--bg-base)', border: '1px solid var(--border-color)' }}>
                    <div className="d-flex justify-content-between align-items-start">
                      <div className="flex-grow-1">
                        <div className="d-flex align-items-center gap-2 mb-2">
                          <h5 className="h6 fw-bold mb-0" style={{ fontSize: '1rem' }}>{wallet.name}</h5>
                          <span className="badge bg-primary bg-opacity-10 text-primary" style={{ fontSize: '0.75rem', fontWeight: '600', padding: '0.25rem 0.625rem' }}>{wallet.currency}</span>
                        </div>
                        <p className="text-muted-custom mb-2 mono-num" style={{ fontSize: '0.875rem' }}>
                          Balance: {wallet.balance.toFixed(4)} {wallet.currency}
                        </p>
                        <small className="text-muted-custom d-block" style={{ fontSize: '0.75rem', wordBreak: 'break-all', fontFamily: 'monospace' }}>
                          {wallet.address}
                        </small>
                      </div>
                      <div className="d-flex gap-2">
                        <button className="btn btn-sm btn-fintech-outline" style={{ padding: '0.5rem 1rem' }}>
                          Edit
                        </button>
                        <button className="btn btn-sm" style={{ padding: '0.5rem 1rem', background: 'transparent', border: '1.5px solid var(--danger)', color: 'var(--danger)' }}>
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-5">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-muted-custom mb-3" style={{ opacity: 0.5 }}>
                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                  </svg>
                  <p className="text-muted-custom mb-0">No wallets configured</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'appearance' && (
            <div className="surface-card p-5">
              <h4 className="h5 fw-bold mb-4" style={{ letterSpacing: '-0.02em' }}>Appearance Settings</h4>
              
              <div className="mb-5 pb-4 border-bottom" style={{ borderColor: 'var(--border-color)' }}>
                <h5 className="h6 fw-bold mb-3" style={{ fontSize: '0.9375rem' }}>Theme</h5>
                <div className="d-flex justify-content-between align-items-center p-4 rounded-3" style={{ background: 'var(--bg-base)' }}>
                  <div>
                    <p className="mb-1 fw-bold" style={{ fontSize: '0.9375rem' }}>Dark Mode</p>
                    <small className="text-muted-custom">Currently using {theme === 'dark' ? 'dark' : 'light'} theme</small>
                  </div>
                  <button onClick={toggleTheme} className="btn btn-fintech" style={{ padding: '0.75rem 1.5rem' }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="me-2" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
                      {theme === 'dark' ? (
                        <>
                          <circle cx="12" cy="12" r="5"></circle>
                          <line x1="12" y1="1" x2="12" y2="3"></line>
                          <line x1="12" y1="21" x2="12" y2="23"></line>
                          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                          <line x1="1" y1="12" x2="3" y2="12"></line>
                          <line x1="21" y1="12" x2="23" y2="12"></line>
                          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                        </>
                      ) : (
                        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                      )}
                    </svg>
                    Switch to {theme === 'dark' ? 'Light' : 'Dark'}
                  </button>
                </div>
              </div>

              <div>
                <h5 className="h6 fw-bold mb-3" style={{ fontSize: '0.9375rem' }}>Display Options</h5>
                <div className="p-3 rounded-3 mb-3" style={{ background: 'var(--bg-base)' }}>
                  <label className="form-label text-muted-custom mb-2" style={{ fontSize: '0.875rem', fontWeight: '600' }}>Currency Display</label>
                  <select className="form-select" style={{ background: 'var(--bg-surface)', border: '1.5px solid var(--border-color)', color: 'var(--text-primary)', padding: '0.75rem 1rem' }}>
                    <option value="usd">USD ($)</option>
                    <option value="eur">EUR (€)</option>
                    <option value="gbp">GBP (£)</option>
                    <option value="btc">BTC (₿)</option>
                  </select>
                </div>
                <div className="p-3 rounded-3" style={{ background: 'var(--bg-base)' }}>
                  <label className="form-label text-muted-custom mb-2" style={{ fontSize: '0.875rem', fontWeight: '600' }}>Language</label>
                  <select className="form-select" style={{ background: 'var(--bg-surface)', border: '1.5px solid var(--border-color)', color: 'var(--text-primary)', padding: '0.75rem 1rem' }}>
                    <option value="en">English</option>
                    <option value="es">Spanish</option>
                    <option value="fr">French</option>
                    <option value="de">German</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardSettings;
