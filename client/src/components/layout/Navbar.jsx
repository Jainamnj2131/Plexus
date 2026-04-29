import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import './navbar.css';

const Navbar = () => {
  const { cartItems } = useCart();
  const { userInfo, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo">
          <h1>PLEXUS</h1>
        </Link>

        <div className="navbar-links">
          <Link to="/products">Products</Link>
          <Link to="/about">About</Link>
          <Link to="/alliances">Alliances</Link>
          <Link to="/careers">Careers</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="navbar-actions">
          <Link to="/search"><i className="ri-search-line"></i></Link>
          <Link to="/cart" className="cart-icon">
            <i className="ri-shopping-bag-3-line"></i>
            {cartItems.length > 0 && (
              <span className="cart-count">{cartItems.length}</span>
            )}
          </Link>
          
          {userInfo ? (
            <div className="user-menu">
              <span className="user-name">
                <i className="ri-user-3-line"></i> {userInfo.name.split(' ')[0]}
              </span>
              <div className="user-dropdown">
                <Link to="/profile">My Profile</Link>
                <Link to="/my-orders">My Orders</Link>
                {userInfo.isAdmin && <Link to="/admin/dashboard">Admin Panel</Link>}
                <button onClick={handleLogout} className="logout-btn">Logout</button>
              </div>
            </div>
          ) : (
            <Link to="/login" title="Login">
              <i className="ri-user-line"></i>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
