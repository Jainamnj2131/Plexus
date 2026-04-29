import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './checkout.css';

const CheckoutPage = () => {
  const { cartItems, totalPrice, itemsPrice, shippingPrice, taxPrice, clearCart } = useCart();
  const { userInfo } = useAuth();
  const navigate = useNavigate();

  const [shippingAddress, setShippingAddress] = useState({
    address: '',
    city: '',
    postalCode: '',
    country: 'India',
  });

  const [paymentMethod, setPaymentMethod] = useState('Razorpay');

  const placeOrderHandler = async (e) => {
    e.preventDefault();
    try {
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${userInfo.token}`,
        },
      };

      const { data } = await axios.post(
        'http://127.0.0.1:5000/api/orders',
        {
          orderItems: cartItems,
          shippingAddress,
          paymentMethod,
          itemsPrice,
          shippingPrice,
          taxPrice,
          totalPrice,
        },
        config
      );

      clearCart();
      navigate(`/order/${data._id}`);
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to place order');
    }
  };

  return (
    <div className="checkout-page">
      <div className="container">
        <h2 className="section-title">Checkout</h2>
        <div className="checkout-layout">
          <div className="shipping-form card">
            <h3>Shipping Address</h3>
            <form onSubmit={placeOrderHandler}>
              <div className="form-group">
                <label>Address</label>
                <input 
                  type="text" 
                  placeholder="Street name, house no." 
                  value={shippingAddress.address} 
                  onChange={(e) => setShippingAddress({ ...shippingAddress, address: e.target.value })} 
                  required 
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>City</label>
                  <input 
                    type="text" 
                    placeholder="City" 
                    value={shippingAddress.city} 
                    onChange={(e) => setShippingAddress({ ...shippingAddress, city: e.target.value })} 
                    required 
                  />
                </div>
                <div className="form-group">
                  <label>Postal Code</label>
                  <input 
                    type="text" 
                    placeholder="Postal Code" 
                    value={shippingAddress.postalCode} 
                    onChange={(e) => setShippingAddress({ ...shippingAddress, postalCode: e.target.value })} 
                    required 
                  />
                </div>
              </div>
              <button type="submit" className="btn btn-primary btn-block">Pay Now (Razorpay)</button>
            </form>
          </div>

          <div className="order-review card">
            <h3>Order Review</h3>
            {cartItems.map(item => (
              <div key={item._id} className="review-item">
                <span>{item.name} x {item.qty}</span>
                <span>₹{(item.price * item.qty).toLocaleString()}</span>
              </div>
            ))}
            <div className="review-total">
              <span>Total Amount</span>
              <span>₹{totalPrice.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
