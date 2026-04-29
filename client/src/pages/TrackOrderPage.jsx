import React from 'react';

const TrackOrderPage = () => (
  <div className="container" style={{ padding: '80px 20px' }}>
    <h1>Track Your Order</h1>
    <div className="card" style={{ padding: '40px', marginTop: '20px', maxWidth: '500px' }}>
      <div className="form-group">
        <label>Order ID</label>
        <input type="text" placeholder="Enter your order ID" style={{ width: '100%', padding: '10px', border: '1px solid var(--border-color)', borderRadius: '4px' }} />
      </div>
      <button className="btn btn-primary mt-1">Track Order</button>
    </div>
  </div>
);

export default TrackOrderPage;
