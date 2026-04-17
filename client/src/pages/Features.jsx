import { Link } from 'react-router-dom';
import { useState } from 'react';

const Features = () => {
  const [openFaq, setOpenFaq] = useState('faq1');

  return (
    <main className="mt-5 pt-5">
      <section className="py-5 text-center animate-fade-in">
        <div className="container">
          <h1 className="display-4 fw-bold mb-3">
            Engineered for absolute <span className="text-primary">control.</span>
          </h1>
          <p className="lead text-muted-custom mx-auto" style={{ maxWidth: '700px' }}>
            We don't compromise on security. Explore the underlying cryptography and user-centric features that make Guy's Wallet the industry standard.
          </p>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="row align-items-center mb-5 pb-5">
            <div className="col-md-6 mb-4 mb-md-0">
              <div className="surface-card p-5 h-100 d-flex align-items-center justify-content-center" style={{ minHeight: '300px' }}>
                <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="var(--highlight)" strokeWidth="1" className="opacity-75">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
              </div>
            </div>
            <div className="col-md-5 offset-md-1">
              <span className="text-primary fw-bold text-uppercase small tracking-wide">Multisig Infrastructure</span>
              <h2 className="fw-bold mt-2 mb-4">You hold the keys. Always.</h2>
              <p className="text-muted-custom mb-4">
                Utilize a 2-of-3 multisig setup by default. Keep one key on your hardware wallet, one on your mobile device, and let us hold a heavily encrypted backup key that can only be unlocked with your strict verification.
              </p>
              <ul className="list-unstyled text-muted-custom">
                <li className="mb-2">✓ Compatible with Ledger & Trezor</li>
                <li className="mb-2">✓ Open-source key generation</li>
                <li>✓ No single point of failure</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5" style={{ backgroundColor: 'rgba(0,0,0,0.02)' }}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Frequently Asked Questions</h2>
          </div>
          <div className="row justify-content-center">
            <div className="col-md-8">
              <div className="accordion surface-card overflow-hidden" id="faqAccordion">
                <div className="accordion-item border-0 border-bottom">
                  <h2 className="accordion-header">
                    <button 
                      className={`accordion-button ${openFaq !== 'faq1' ? 'collapsed' : ''}`}
                      type="button" 
                      onClick={() => setOpenFaq(openFaq === 'faq1' ? '' : 'faq1')}
                      style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)' }}
                    >
                      What happens if I lose my hardware wallet?
                    </button>
                  </h2>
                  <div className={`accordion-collapse collapse ${openFaq === 'faq1' ? 'show' : ''}`}>
                    <div className="accordion-body" style={{ color: 'var(--text-secondary)' }}>
                      Because Guy's Wallet utilizes a 2-of-3 multisig structure, losing one key (your hardware wallet) does not result in a loss of funds. You can initiate a recovery protocol using your mobile key and the encrypted backup key we hold.
                    </div>
                  </div>
                </div>
                <div className="accordion-item border-0 border-bottom">
                  <h2 className="accordion-header">
                    <button 
                      className={`accordion-button ${openFaq !== 'faq2' ? 'collapsed' : ''}`}
                      type="button" 
                      onClick={() => setOpenFaq(openFaq === 'faq2' ? '' : 'faq2')}
                      style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)' }}
                    >
                      Are there any fees to use the wallet?
                    </button>
                  </h2>
                  <div className={`accordion-collapse collapse ${openFaq === 'faq2' ? 'show' : ''}`}>
                    <div className="accordion-body" style={{ color: 'var(--text-secondary)' }}>
                      The core wallet software is completely free and open-source. You only pay the standard network (miner) fees when sending transactions. We offer a premium subscription for advanced routing and priority customer support.
                    </div>
                  </div>
                </div>
                <div className="accordion-item border-0">
                  <h2 className="accordion-header">
                    <button 
                      className={`accordion-button ${openFaq !== 'faq3' ? 'collapsed' : ''}`}
                      type="button" 
                      onClick={() => setOpenFaq(openFaq === 'faq3' ? '' : 'faq3')}
                      style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)' }}
                    >
                      Is my personal data tied to my wallet?
                    </button>
                  </h2>
                  <div className={`accordion-collapse collapse ${openFaq === 'faq3' ? 'show' : ''}`}>
                    <div className="accordion-body" style={{ color: 'var(--text-secondary)' }}>
                      No. Guy's Wallet is a non-custodial, zero-knowledge platform. We do not require KYC (Know Your Customer) to download or use the software, ensuring your financial privacy remains intact.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Features;
