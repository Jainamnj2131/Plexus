import React from 'react';
import '../styles/pages.css';

const AlliancesPage = () => {
  const partners = [
    'Hikvision', 'Dahua', 'CP Plus', 'Panasonic', 
    'Cisco', 'Matrix', 'NEC', 'Bosch', 
    'Honeywell', 'Samsung', 'Sony', 'Grandstream'
  ];

  return (
    <div className="alliances-page">
      <header className="page-header">
        <div className="container">
          <h1>Global Alliances</h1>
          <p>Partnering with the world's leading technology brands</p>
        </div>
      </header>

      <main className="page-content container">
        <div className="center mb-3">
          <h2 className="section-title">Trusted By Industry Giants</h2>
          <p style={{ maxWidth: '700px', margin: '0 auto' }}>We maintain strong partnerships with global leaders in security and telecommunications to ensure our clients always receive genuine, state-of-the-art products.</p>
        </div>

        <div className="alliance-grid">
          {partners.map((partner, index) => (
            <div key={index} className="brand-card">
              <h3 style={{ opacity: 0.7 }}>{partner}</h3>
            </div>
          ))}
        </div>

        <div className="info-box mt-3">
          <h3>Why Partner With Us?</h3>
          <div className="grid mt-2" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
            <div>
              <i className="ri-medal-line text-primary" style={{ fontSize: '2rem' }}></i>
              <h4>Authorized Dealer</h4>
              <p>Genuine products with full manufacturer warranty.</p>
            </div>
            <div>
              <i className="ri-settings-line text-primary" style={{ fontSize: '2rem' }}></i>
              <h4>Technical Training</h4>
              <p>Direct access to manufacturer support and training.</p>
            </div>
            <div>
              <i className="ri-global-line text-primary" style={{ fontSize: '2rem' }}></i>
              <h4>Global Standards</h4>
              <p>Compliance with international security protocols.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AlliancesPage;
