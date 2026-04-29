import React from 'react';

const AdminDashboard = () => (
  <div className="container" style={{ padding: '80px 20px' }}>
    <h1>Admin Dashboard</h1>
    <div className="grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginTop: '30px' }}>
      <div className="card" style={{ padding: '30px' }}>
        <h3>Orders</h3>
        <p>Total: 15</p>
      </div>
      <div className="card" style={{ padding: '30px' }}>
        <h3>Products</h3>
        <p>Total: 120</p>
      </div>
      <div className="card" style={{ padding: '30px' }}>
        <h3>Quotes</h3>
        <p>Pending: 5</p>
      </div>
    </div>
  </div>
);

export default AdminDashboard;
