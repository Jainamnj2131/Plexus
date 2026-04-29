import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/product/ProductCard';
import './homepage.css';

const HomePage = () => {
  const featuredProducts = [
    { _id: '1', name: 'HD Dome Security Camera', slug: 'hd-dome-camera', price: 2500, image: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=300', category: 'CCTV', countInStock: 10 },
    { _id: '2', name: 'Digital Intercom System', slug: 'digital-intercom', price: 4500, image: 'https://images.unsplash.com/photo-1587574293340-e0011c4e8ef9?auto=format&fit=crop&w=300', category: 'Intercom', countInStock: 5 },
    { _id: '3', name: 'IP PBX System', slug: 'ip-pbx-system', price: 12000, image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=300', category: 'EPABX', countInStock: 0 },
    { _id: '4', name: 'Biometric Reader', slug: 'biometric-reader', price: 8500, image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=300', category: 'Security', countInStock: 8 },
  ];

  return (
    <div className="homepage">
      {/* 2. Hero Section */}
      <section className="hero-section">
        <div className="container flex">
          <div className="hero-content">
            <span className="badge">Plexus Telesolutions Pvt. Ltd.</span>
            <h1>Securing Your Future With <span className="text-primary">Intelligence</span></h1>
            <p>India's leading provider of advanced telecom and security solutions. We design, install, and maintain state-of-the-art systems for your safety.</p>
            <div className="hero-actions">
              <Link to="/products" className="btn btn-primary">Shop Products</Link>
              <Link to="/contact" className="btn btn-outline ml-1">Get Free Quote</Link>
            </div>
          </div>
          <div className="hero-image">
            <img src="https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=800" alt="Security Camera" />
          </div>
        </div>
      </section>

      {/* 3. Brand Alliance Strip */}
      <section className="alliance-strip">
        <div className="container">
          <div className="alliance-logos">
            <i className="ri-shield-check-fill" title="Partner 1"></i>
            <i className="ri-broadcast-line" title="Partner 2"></i>
            <i className="ri-vidicon-line" title="Partner 3"></i>
            <i className="ri-base-station-line" title="Partner 4"></i>
            <i className="ri-router-line" title="Partner 5"></i>
          </div>
        </div>
      </section>

      {/* 4. Stats Bar */}
      <section className="stats-bar">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <h2>29+</h2>
              <p>Years Experience</p>
            </div>
            <div className="stat-item">
              <h2>5000+</h2>
              <p>Happy Clients</p>
            </div>
            <div className="stat-item">
              <h2>150+</h2>
              <p>Security Experts</p>
            </div>
            <div className="stat-item">
              <h2>24/7</h2>
              <p>Tech Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Categories Grid */}
      <section className="categories-section">
        <div className="container">
          <h2 className="section-title">Our Specializations</h2>
          <div className="category-grid">
            {[
              { name: 'CCTV Cameras', img: 'https://images.unsplash.com/photo-1521110604736-9643644f9a58?auto=format&fit=crop&w=400' },
              { name: 'Intercom Systems', img: 'https://images.unsplash.com/photo-1587574293340-e0011c4e8ef9?auto=format&fit=crop&w=400' },
              { name: 'EPABX Systems', img: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=400' },
              { name: 'Access Control', img: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=400' },
            ].map((cat, i) => (
              <div className="category-card" key={i}>
                <img src={cat.img} alt={cat.name} />
                <div className="category-overlay">
                  <h3>{cat.name}</h3>
                  <Link to="/products">Explore <i className="ri-arrow-right-line"></i></Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Featured Products */}
      <section className="featured-section">
        <div className="container">
          <h2 className="section-title">Best Selling Products</h2>
          <div className="featured-grid">
            {featuredProducts.map(product => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
          <div className="center-btn">
            <Link to="/products" className="btn btn-outline">View All Products</Link>
          </div>
        </div>
      </section>

      {/* 7. How It Works */}
      <section className="how-it-works">
        <div className="container">
          <h2 className="section-title">Seamless Integration Process</h2>
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-icon"><i className="ri-chat-voice-line"></i></div>
              <h3>Consultation</h3>
              <p>We analyze your security needs and site layout professionally.</p>
            </div>
            <div className="step-card">
              <div className="step-icon"><i className="ri-settings-5-line"></i></div>
              <h3>Custom Design</h3>
              <p>Our engineers design a bespoke system tailored to your budget.</p>
            </div>
            <div className="step-card">
              <div className="step-icon"><i className="ri-tools-line"></i></div>
              <h3>Installation</h3>
              <p>Expert installation with complete setup and testing.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. About Section */}
      <section className="about-home section">
        <div className="container flex align-center">
          <div className="half">
            <img src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=600" alt="Office" style={{ borderRadius: '15px' }} />
          </div>
          <div className="half pl-3">
            <h2 className="section-title" style={{ textAlign: 'left' }}>Legacy of Trust</h2>
            <p>Founded in 1995, Plexus Telesolutions has been at the forefront of the security revolution in India. We don't just sell products; we provide peace of mind.</p>
            <ul className="list-check mt-1">
              <li><i className="ri-checkbox-circle-fill text-primary"></i> Govt. Certified Installers</li>
              <li><i className="ri-checkbox-circle-fill text-primary"></i> 100% Genuine Brands</li>
              <li><i className="ri-checkbox-circle-fill text-primary"></i> On-site Warranty Support</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 9. Testimonials */}
      <section className="testimonials-section section-bg">
        <div className="container">
          <h2 className="section-title">What Our Clients Say</h2>
          <div className="testimonial-grid">
            {[
              { name: 'Amit Sharma', role: 'IT Manager', text: 'Plexus transformed our office security. Their IP cameras are top-notch!' },
              { name: 'Rajesh Gupta', role: 'Hotel Owner', text: 'The intercom system they installed is reliable and very easy to use.' },
              { name: 'Sneha Patel', role: 'Home Owner', text: 'Professional service and very neat installation. Highly recommended.' },
            ].map((t, i) => (
              <div className="testimonial-card" key={i}>
                <i className="ri-double-quotes-l text-primary" style={{ fontSize: '2rem' }}></i>
                <p>{t.text}</p>
                <div className="user-info">
                  <div>
                    <h4>{t.name}</h4>
                    <small>{t.role}</small>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Why Choose Us */}
      <section className="why-choose-us section">
        <div className="container">
          <h2 className="section-title">Why Choose Plexus?</h2>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
            <div className="card center p-2">
              <i className="ri-award-line text-primary" style={{ fontSize: '2.5rem' }}></i>
              <h3>Award Winning</h3>
            </div>
            <div className="card center p-2">
              <i className="ri-customer-service-2-line text-primary" style={{ fontSize: '2.5rem' }}></i>
              <h3>Expert Support</h3>
            </div>
            <div className="card center p-2">
              <i className="ri-price-tag-3-line text-primary" style={{ fontSize: '2.5rem' }}></i>
              <h3>Best Pricing</h3>
            </div>
            <div className="card center p-2">
              <i className="ri-shield-star-line text-primary" style={{ fontSize: '2.5rem' }}></i>
              <h3>Trusted Quality</h3>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Map + Contact */}
      <section className="contact-map-section container">
        <div className="contact-info">
          <h2 className="section-title" style={{ textAlign: 'left' }}>Visit Our Office</h2>
          <p>Have questions? Drop by our headquarters or send us a message.</p>
          <div className="contact-details mt-2">
            <p><i className="ri-map-pin-line"></i> 123, Telecom Tower, Mumbai, India</p>
            <p><i className="ri-phone-line"></i> +91 98765 43210</p>
            <p><i className="ri-mail-line"></i> info@plexus.com</p>
          </div>
        </div>
        <div className="map-container">
          {/* Placeholder for Map */}
          <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f0f0f0' }}>
            <p>Google Maps Embed Area</p>
          </div>
        </div>
      </section>

      {/* 12. CTA Banner */}
      <section className="cta-banner">
        <div className="container">
          <h2>Ready to Secure Your Premises?</h2>
          <p>Get a customized security plan within 24 hours.</p>
          <div className="cta-buttons">
            <Link to="/contact" className="btn btn-secondary">Request A Quote</Link>
            <a href="https://wa.me/919876543210" className="btn whatsapp-btn">
              <i className="ri-whatsapp-line"></i> Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
