import React from 'react';
import '../styles/pages.css';

const AboutPage = () => {
  return (
    <div className="about-page">
      <header className="page-header">
        <div className="container">
          <h1>Our Legacy</h1>
          <p>Defining Security Standards Since 1995</p>
        </div>
      </header>

      <main className="page-content container">
        <div className="section-grid">
          <div>
            <h2 className="section-title" style={{ textAlign: 'left' }}>Who We Are</h2>
            <p>Plexus Telesolutions Pvt. Ltd. is a premier technology integrator specializing in advanced security and telecommunication infrastructure. For nearly three decades, we have partnered with enterprises and homeowners to provide cutting-edge solutions that protect what matters most.</p>
            <div className="mt-2">
              <div className="icon-feature">
                <i className="ri-honour-line"></i>
                <div>
                  <h4>Quality Assured</h4>
                  <p>Every product we install undergoes rigorous quality checks.</p>
                </div>
              </div>
              <div className="icon-feature">
                <i className="ri-team-line"></i>
                <div>
                  <h4>Expert Engineers</h4>
                  <p>Our team consists of certified security professionals.</p>
                </div>
              </div>
            </div>
          </div>
          <div>
            <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=600" alt="About Us" className="img-responsive" style={{ borderRadius: '15px' }} />
          </div>
        </div>

        <div className="section-grid" style={{ direction: 'rtl' }}>
          <div style={{ direction: 'ltr' }}>
            <h2 className="section-title" style={{ textAlign: 'left' }}>Our Mission</h2>
            <p>To empower businesses and individuals through innovative technology, providing seamless connectivity and uncompromising security across India.</p>
            <h2 className="section-title mt-3" style={{ textAlign: 'left' }}>Our Vision</h2>
            <p>To be the most trusted name in the telecom and security industry, recognized for our commitment to excellence and customer satisfaction.</p>
          </div>
          <div>
            <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600" alt="Mission" className="img-responsive" style={{ borderRadius: '15px' }} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default AboutPage;
