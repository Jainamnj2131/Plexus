import { Link } from 'react-router-dom';
import '../../styles/admin.css';

const AdminDashboard = () => (
  <div className="admin-container">
    <div className="admin-header">
      <h1>Admin Dashboard</h1>
    </div>
    
    <div className="admin-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginTop: '30px' }}>
      <Link to="/admin/products" style={{ textDecoration: 'none', color: 'inherit' }}>
        <div className="admin-card" style={{ padding: '30px', border: '1px solid #eee', borderRadius: '4px', transition: 'all 0.3s' }}>
          <h3>Products</h3>
          <p>Manage store inventory</p>
        </div>
      </Link>

      <Link to="/admin/orders" style={{ textDecoration: 'none', color: 'inherit' }}>
        <div className="admin-card" style={{ padding: '30px', border: '1px solid #eee', borderRadius: '4px', transition: 'all 0.3s' }}>
          <h3>Orders</h3>
          <p>View and manage orders</p>
        </div>
      </Link>

      <Link to="/admin/quotes" style={{ textDecoration: 'none', color: 'inherit' }}>
        <div className="admin-card" style={{ padding: '30px', border: '1px solid #eee', borderRadius: '4px', transition: 'all 0.3s' }}>
          <h3>Quotes</h3>
          <p>Review customer inquiries</p>
        </div>
      </Link>
    </div>
  </div>
);

export default AdminDashboard;
