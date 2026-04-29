import React from 'react';

const ManageProducts = () => (
  <div className="container" style={{ padding: '80px 20px' }}>
    <h1>Manage Products</h1>
    <button className="btn btn-primary" style={{ marginBottom: '20px' }}>Add New Product</button>
    <table className="specs-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Price</th>
          <th>Stock</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>HD Dome Camera</td>
          <td>₹2,500</td>
          <td>10</td>
          <td><button>Edit</button> <button style={{ color: 'red' }}>Delete</button></td>
        </tr>
      </tbody>
    </table>
  </div>
);

export default ManageProducts;
