import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './cart.css';

const CartPage = () => {
  const { 
    cartItems, 
    incrementCartQty, 
    decrementCartQty, 
    removeFromCart, 
    clearCart,
    itemsPrice, 
    taxPrice, 
    shippingPrice, 
    totalPrice 
  } = useCart();
  const navigate = useNavigate();

  const checkoutHandler = () => {
    navigate('/login?redirect=checkout');
  };

  return (
    <div className="cart-page">
      <div className="container">
        <div className="flex justify-between align-center mb-2">
          <h2 className="section-title" style={{ margin: 0 }}>Shopping Cart</h2>
          {cartItems.length > 0 && (
            <button className="text-btn text-danger" onClick={clearCart}>
              <i className="ri-delete-bin-7-line"></i> Clear Cart
            </button>
          )}
        </div>
        
        {cartItems.length === 0 ? (
          <div className="empty-cart card">
            <i className="ri-shopping-bag-3-line"></i>
            <h3>Your cart is empty</h3>
            <Link to="/products" className="btn btn-primary">Go Shopping</Link>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-items">
              {cartItems.map((item) => (
                <div key={item._id} className="cart-item card">
                  <div className="item-image">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="item-details">
                    <Link to={`/product/${item.slug}`}>{item.name}</Link>
                    <span className="item-category">{item.category}</span>
                  </div>
                  <div className="item-price">₹{item.price.toLocaleString()}</div>
                  <div className="item-qty">
                    <div className="qty-selector">
                      <button onClick={() => decrementCartQty(item._id)}>-</button>
                      <span>{item.qty}</span>
                      <button onClick={() => incrementCartQty(item._id)}>+</button>
                    </div>
                  </div>
                  <button className="remove-btn" onClick={() => removeFromCart(item._id)} title="Remove item">
                    <i className="ri-close-line"></i>
                  </button>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <div className="card summary-card">
                <h3>Order Summary</h3>
                <div className="summary-row">
                  <span>Items ({cartItems.reduce((acc, item) => acc + Number(item.qty), 0)})</span>
                  <span>₹{itemsPrice.toLocaleString()}</span>
                </div>
                <div className="summary-row">
                  <span>Shipping</span>
                  <span>₹{shippingPrice}</span>
                </div>
                <div className="summary-row">
                  <span>GST (18%)</span>
                  <span>₹{taxPrice.toLocaleString()}</span>
                </div>
                <div className="summary-row total">
                  <span>Total</span>
                  <span>₹{totalPrice.toLocaleString()}</span>
                </div>
                <button 
                  className="btn btn-primary btn-block"
                  onClick={checkoutHandler}
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
