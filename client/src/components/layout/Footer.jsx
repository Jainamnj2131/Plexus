import React from 'react';
import { Link } from 'react-router-dom';
import './footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-col">
          <h3>PLEXUS</h3>
          <p>Complete Telecom & Security Solutions for your business and home.</p>
          <div className="social-links">
            <i className="ri-facebook-fill"></i>
            <i className="ri-twitter-fill"></i>
            <i className="ri-linkedin-fill"></i>
            <i className="ri-instagram-fill"></i>
          </div>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/products">All Products</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/careers">Careers</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/track-order">Track Order</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Categories</h4>
          <ul>
            <li><Link to="/category/cctv">CCTV Cameras</Link></li>
            <li><Link to="/category/intercom">Intercom Systems</Link></li>
            <li><Link to="/category/epabx">EPABX</Link></li>
            <li><Link to="/category/security">Security Systems</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact Us</h4>
          <p><i className="ri-map-pin-line"></i> 123, Business Park, Mumbai, India</p>
          <p><i className="ri-phone-line"></i> +91 98765 43210</p>
          <p><i className="ri-mail-line"></i> info@plexustele.com</p>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Plexus Telesolutions Pvt. Ltd. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
