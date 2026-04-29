import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import '../styles/tracking.css';

const OrderDetailPage = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { userInfo } = useAuth();

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const config = {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        };
        const { data } = await axios.get(`http://127.0.0.1:5000/api/orders/${id}`, config);
        setOrder(data);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || 'Order not found');
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id, userInfo.token]);

  if (loading) return <div className="container center py-3">Loading Order Details...</div>;
  if (error) return <div className="container center py-3 text-error">{error}</div>;

  const statusSteps = ['Placed', 'Confirmed', 'Dispatched', 'Out for delivery', 'Delivered'];
  const currentStepIndex = statusSteps.indexOf(order.status);

  return (
    <div className="order-detail-page container py-3">
      <Link to="/my-orders" className="btn btn-outline btn-sm mb-2">
        <i className="ri-arrow-left-line"></i> Back to My Orders
      </Link>

      <div className="card">
        <div className="order-header">
          <div>
            <h2>Order ID: #{order._id.slice(-8).toUpperCase()}</h2>
            <p>Placed on: {new Date(order.createdAt).toLocaleDateString()}</p>
          </div>
          <div className="text-right">
            <span className="badge">{order.status}</span>
            <h3 className="text-primary mt-1">₹{order.totalPrice?.toLocaleString()}</h3>
          </div>
        </div>

        {/* Tracking Timeline */}
        <div className="tracking-timeline">
          {statusSteps.map((step, index) => (
            <div 
              key={step} 
              className={`timeline-step ${index <= currentStepIndex ? 'completed' : ''} ${index === currentStepIndex ? 'active' : ''}`}
            >
              <div className="step-icon">
                {index < currentStepIndex ? <i className="ri-check-line"></i> : index + 1}
              </div>
              <div className="step-label">{step}</div>
            </div>
          ))}
        </div>

        <div className="grid mt-3" style={{ gridTemplateColumns: '1.5fr 1fr', gap: '40px' }}>
          <div>
            <h3>Order Items</h3>
            <div className="order-items-list">
              {order.orderItems?.map((item, index) => (
                <div key={index} className="order-item-row">
                  <img src={item.image} alt={item.name} />
                  <div style={{ flex: 1 }}>
                    <h4>{item.name}</h4>
                    <p>Quantity: {item.qty}</p>
                  </div>
                  <div className="text-right">
                    <p>₹{(item.price * item.qty).toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3>Shipping Details</h3>
            <div className="info-box mt-1">
              <p><strong>Customer:</strong> {order.user?.name}</p>
              <p><strong>Address:</strong> {order.shippingAddress?.address}</p>
              <p><strong>City:</strong> {order.shippingAddress?.city} - {order.shippingAddress?.postalCode}</p>
              <p><strong>Payment Method:</strong> {order.paymentMethod}</p>
              <p><strong>Status:</strong> {order.isPaid ? 'Paid' : 'Pending Payment'}</p>
            </div>
            
            <div className="info-box mt-2" style={{ backgroundColor: 'var(--secondary-color)', color: 'white' }}>
              <div className="flex justify-between">
                <span>Items Subtotal:</span>
                <span>₹{order.itemsPrice?.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping:</span>
                <span>₹{order.shippingPrice?.toLocaleString()}</span>
              </div>
              <div className="flex justify-between" style={{ borderTop: '1px solid rgba(255,255,255,0.2)', marginTop: '10px', paddingTop: '10px' }}>
                <strong>Total Amount:</strong>
                <strong>₹{order.totalPrice?.toLocaleString()}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailPage;
