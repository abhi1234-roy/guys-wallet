import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: 'Wallet Recovery',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Message sent! (This is a demo)');
    setFormData({ name: '', email: '', topic: 'Wallet Recovery', message: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <main className="mt-5 pt-5 animate-fade-in">
      <section className="py-5">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-7">
              <div className="surface-card p-4 p-md-5">
                <h2 className="fw-bold mb-4">Get in touch</h2>
                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <div className="form-floating">
                        <input 
                          type="text" 
                          className="form-control" 
                          id="nameInput" 
                          name="name"
                          placeholder="John Doe" 
                          value={formData.name}
                          onChange={handleChange}
                          required 
                          style={{ backgroundColor: 'transparent', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                        />
                        <label htmlFor="nameInput" style={{ color: 'var(--text-secondary)' }}>Full Name</label>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-floating">
                        <input 
                          type="email" 
                          className="form-control" 
                          id="emailInput" 
                          name="email"
                          placeholder="name@example.com" 
                          value={formData.email}
                          onChange={handleChange}
                          required 
                          style={{ backgroundColor: 'transparent', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                        />
                        <label htmlFor="emailInput" style={{ color: 'var(--text-secondary)' }}>Email address</label>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="form-floating">
                        <select 
                          className="form-control form-select" 
                          id="topicSelect" 
                          name="topic"
                          value={formData.topic}
                          onChange={handleChange}
                          aria-label="Support Topic"
                          style={{ backgroundColor: 'transparent', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                        >
                          <option>Wallet Recovery</option>
                          <option>Bug Report</option>
                          <option>Partnership Inquiry</option>
                          <option>Other</option>
                        </select>
                        <label htmlFor="topicSelect" style={{ color: 'var(--text-secondary)' }}>How can we help?</label>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="form-floating">
                        <textarea 
                          className="form-control" 
                          placeholder="Leave a message here" 
                          id="messageTextarea" 
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          style={{ height: '150px', backgroundColor: 'transparent', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }} 
                          required
                        ></textarea>
                        <label htmlFor="messageTextarea" style={{ color: 'var(--text-secondary)' }}>Message</label>
                      </div>
                    </div>
                    <div className="col-12 mt-4">
                      <button className="btn btn-fintech w-100 py-3" type="submit">Send Message</button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
            
            <div className="col-lg-5">
              <div className="ps-lg-4">
                <h3 className="fw-bold mb-4">Support Hours</h3>
                <p className="text-muted-custom mb-5">
                  Our engineering and support teams operate globally. For urgent security issues regarding compromised keys, please use our PGP encrypted channel.
                </p>
                
                <div className="mb-4 d-flex align-items-start gap-3">
                  <div className="text-primary mt-1">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                      <polyline points="22,6 12,13 2,6"></polyline>
                    </svg>
                  </div>
                  <div>
                    <h5 className="fw-bold mb-1">Email Support</h5>
                    <p className="text-muted-custom mb-0">support@guyswallet.io</p>
                  </div>
                </div>

                <div className="mb-4 d-flex align-items-start gap-3">
                  <div className="text-primary mt-1">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
                      <line x1="12" y1="18" x2="12.01" y2="18"></line>
                    </svg>
                  </div>
                  <div>
                    <h5 className="fw-bold mb-1">Developer API Status</h5>
                    <p className="text-success-custom mb-0 fw-bold mono-num">● All Systems Operational</p>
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

export default Contact;
