import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';
import '../styles/pages.css';

const ContactPage = () => {
  const location = useLocation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const product = params.get('product');
    if (product) {
      setFormData(prev => ({ ...prev, subject: `Inquiry about ${product}` }));
    }
  }, [location]);
  const [status, setStatus] = useState({ loading: false, success: false, error: null });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setStatus({ loading: true, success: false, error: null });
      await axios.post('/api/misc/quotes', {
        ...formData,
        phone: 'Not provided', // Contact form doesn't have phone, model might require it
      });
      setStatus({ loading: false, success: true, error: null });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus({ loading: false, success: false, error: err.response?.data?.message || err.message });
    }
  };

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
            {status.success && <p className="text-success mb-2">Message sent successfully! We will contact you soon.</p>}
            {status.error && <p className="text-danger mb-2">Error: {status.error}</p>}
            
            <form onSubmit={handleSubmit}>
              <div className="grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
                <div className="form-group">
                  <label>Full Name</label>
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe" 
                    required 
                  />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com" 
                    required 
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Subject</label>
                <input 
                  type="text" 
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Inquiry about CCTV" 
                  required 
                />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5" 
                  placeholder="How can we help you?" 
                  required
                ></textarea>
              </div>
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={status.loading}
              >
                {status.loading ? 'Sending...' : 'Send Message'}
              </button>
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
          <div className="map-container" style={{ height: '400px' }}>
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d120612.30870956428!2d72.8021021276063!3d19.145564415849504!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1714394000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0, borderRadius: '8px' }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Plexus Office Location"
            ></iframe>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ContactPage;
