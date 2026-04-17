import { useState } from 'react';

const DashboardTransactions = ({ transactions, formatDate }) => {
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTransactions = transactions.filter(tx => {
    const matchesFilter = filter === 'all' || tx.type === filter;
    const matchesSearch = tx.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tx.currency.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getTransactionStats = () => {
    const sent = transactions.filter(tx => tx.type === 'send').length;
    const received = transactions.filter(tx => tx.type === 'receive').length;
    const totalVolume = transactions.reduce((sum, tx) => sum + tx.amount, 0);
    return { sent, received, totalVolume };
  };

  const stats = getTransactionStats();

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="mb-5">
        <h2 className="h2 fw-bold mb-2" style={{ letterSpacing: '-0.03em', fontSize: '2rem' }}>Transaction History</h2>
        <p className="text-muted-custom mb-0" style={{ fontSize: '0.9375rem' }}>
          View and manage all your cryptocurrency transactions
        </p>
      </div>

      {/* Stats Cards */}
      <div className="row g-3 mb-5">
        <div className="col-md-4">
          <div className="surface-card p-4" style={{ background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.05), rgba(59, 130, 246, 0.02))' }}>
            <div className="d-flex align-items-center justify-content-between mb-3">
              <div>
                <p className="text-muted-custom mb-1 text-uppercase" style={{ fontSize: '0.6875rem', fontWeight: '700', letterSpacing: '0.05em' }}>Total Transactions</p>
                <h3 className="h2 fw-bold mb-0 mono-num" style={{ letterSpacing: '-0.02em' }}>{transactions.length}</h3>
              </div>
              <div className="rounded-circle d-flex align-items-center justify-content-center" style={{ width: '48px', height: '48px', background: 'rgba(59, 130, 246, 0.1)' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--highlight)' }}>
                  <line x1="12" y1="1" x2="12" y2="23"></line>
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="surface-card p-4" style={{ background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.05), rgba(16, 185, 129, 0.02))' }}>
            <div className="d-flex align-items-center justify-content-between mb-3">
              <div>
                <p className="text-muted-custom mb-1 text-uppercase" style={{ fontSize: '0.6875rem', fontWeight: '700', letterSpacing: '0.05em' }}>Received</p>
                <h3 className="h2 fw-bold mb-0 mono-num text-success-custom" style={{ letterSpacing: '-0.02em' }}>{stats.received}</h3>
              </div>
              <div className="rounded-circle d-flex align-items-center justify-content-center" style={{ width: '48px', height: '48px', background: 'rgba(16, 185, 129, 0.1)' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--success)' }}>
                  <path d="M12 19V5M5 12l7-7 7 7"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="surface-card p-4" style={{ background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.05), rgba(239, 68, 68, 0.02))' }}>
            <div className="d-flex align-items-center justify-content-between mb-3">
              <div>
                <p className="text-muted-custom mb-1 text-uppercase" style={{ fontSize: '0.6875rem', fontWeight: '700', letterSpacing: '0.05em' }}>Sent</p>
                <h3 className="h2 fw-bold mb-0 mono-num" style={{ letterSpacing: '-0.02em', color: 'var(--danger)' }}>{stats.sent}</h3>
              </div>
              <div className="rounded-circle d-flex align-items-center justify-content-center" style={{ width: '48px', height: '48px', background: 'rgba(239, 68, 68, 0.1)' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--danger)' }}>
                  <path d="M12 5v14M19 12l-7 7-7-7"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="surface-card p-4 mb-4">
        <div className="row g-3 align-items-center">
          <div className="col-md-6">
            <div className="input-group">
              <span className="input-group-text" style={{ background: 'var(--bg-base)', border: '1.5px solid var(--border-color)', borderRight: 'none' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"></circle>
                  <path d="m21 21-4.35-4.35"></path>
                </svg>
              </span>
              <input
                type="text"
                className="form-control"
                placeholder="Search transactions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  background: 'var(--bg-base)',
                  border: '1.5px solid var(--border-color)',
                  borderLeft: 'none',
                  color: 'var(--text-primary)',
                  padding: '0.75rem 1rem'
                }}
              />
            </div>
          </div>
          <div className="col-md-6">
            <div className="d-flex gap-2 justify-content-md-end">
              <button
                className={`btn ${filter === 'all' ? 'btn-fintech' : 'btn-fintech-outline'}`}
                onClick={() => setFilter('all')}
                style={{ padding: '0.75rem 1.5rem' }}
              >
                All
              </button>
              <button
                className={`btn ${filter === 'receive' ? 'btn-fintech' : 'btn-fintech-outline'}`}
                onClick={() => setFilter('receive')}
                style={{ padding: '0.75rem 1.5rem' }}
              >
                Received
              </button>
              <button
                className={`btn ${filter === 'send' ? 'btn-fintech' : 'btn-fintech-outline'}`}
                onClick={() => setFilter('send')}
                style={{ padding: '0.75rem 1.5rem' }}
              >
                Sent
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Transactions List */}
      <div className="surface-card p-0 overflow-hidden">
        {filteredTransactions.length > 0 ? (
          filteredTransactions.map((tx, index) => (
            <div
              key={tx._id}
              className="d-flex justify-content-between align-items-center p-4"
              style={{
                borderBottom: index < filteredTransactions.length - 1 ? '1px solid var(--border-color)' : 'none',
                transition: 'var(--transition-fast)',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = 'var(--bg-base)'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
            >
              <div className="d-flex align-items-center gap-3">
                <div className={`rounded-circle d-flex align-items-center justify-content-center ${tx.type === 'receive' ? 'bg-success bg-opacity-10 text-success' : 'bg-danger bg-opacity-10'}`} style={{ width: '48px', height: '48px', color: tx.type === 'send' ? 'var(--danger)' : '' }}>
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
                <p className={`mb-1 fw-bold mono-num ${tx.type === 'receive' ? 'text-success-custom' : ''}`} style={{ color: tx.type === 'send' ? 'var(--danger)' : '', fontSize: '0.9375rem', letterSpacing: '-0.01em' }}>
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
            <p className="text-muted-custom mb-0" style={{ fontSize: '0.9375rem' }}>
              {searchTerm || filter !== 'all' ? 'No transactions match your filters' : 'No transactions yet'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardTransactions;
