import React from 'react';
import '../styles/pages.css';

const ContactPage = () => {
  return (
    <div className="contact-page">
      <header className="page-header">
        <div className="container">
          <h1>Contact Us</h1>
          <p>We are here to help you with your security needs</p>
        </div>
      </header>

      <main className="page-content container">
        <div className="contact-container">
          <div className="contact-form-card">
            <h3>Send Us A Message</h3>
            <p className="mb-2">Fill out the form below and our team will get back to you within 24 hours.</p>
            <form>
              <div className="grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
                <div className="form-group">
                  <label>Full Name</label>
                  <input type="text" placeholder="John Doe" required />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" placeholder="john@example.com" required />
                </div>
              </div>
              <div className="form-group">
                <label>Subject</label>
                <input type="text" placeholder="Inquiry about CCTV" required />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea rows="5" placeholder="How can we help you?" required></textarea>
              </div>
              <button type="submit" className="btn btn-primary">Send Message</button>
            </form>
          </div>

          <div className="contact-info-sidebar">
            <div className="info-box mb-2">
              <h4>Headquarters</h4>
              <p><i className="ri-map-pin-line text-primary"></i> 123, Telecom Tower, Mumbai, MH, India</p>
              <p><i className="ri-phone-line text-primary"></i> +91 98765 43210</p>
              <p><i className="ri-mail-line text-primary"></i> info@plexus.com</p>
            </div>
            
            <div className="info-box">
              <h4>Working Hours</h4>
              <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
              <p>Saturday: 10:00 AM - 4:00 PM</p>
              <p>Sunday: Closed</p>
            </div>

            <div className="mt-2">
              <h4>Follow Us</h4>
              <div className="flex gap-1 mt-1">
                <i className="ri-linkedin-box-fill text-primary" style={{ fontSize: '1.5rem' }}></i>
                <i className="ri-facebook-box-fill text-primary" style={{ fontSize: '1.5rem' }}></i>
                <i className="ri-twitter-fill text-primary" style={{ fontSize: '1.5rem' }}></i>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-3">
          <h2 className="section-title">Find Us On Map</h2>
          <div className="map-container" style={{ height: '400px', backgroundColor: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <p>Google Maps Embed Area</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ContactPage;
