import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import '../../styles/admin.css';

const AdminQuotes = () => {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { userInfo } = useAuth();

  const config = {
    headers: {
      Authorization: `Bearer ${userInfo.token}`,
    },
  };

  const fetchQuotes = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get('/api/misc/quotes', config);
      setQuotes(data);
      setLoading(false);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuotes();
  }, []);

  const handleStatusUpdate = async (id, status) => {
    try {
      await axios.put(`/api/misc/quotes/${id}`, { status }, config);
      setQuotes(quotes.map(q => q._id === id ? { ...q, status } : q));
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  if (loading) return <div className="admin-container">Loading quotes...</div>;
  if (error) return <div className="admin-container">Error: {error}</div>;

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>Quote Inquiries</h1>
      </div>

      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Product</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {quotes.map((quote) => (
              <tr key={quote._id}>
                <td>{new Date(quote.createdAt).toLocaleDateString()}</td>
                <td>{quote.name}</td>
                <td>{quote.email}</td>
                <td>{quote.phone}</td>
                <td>{quote.product?.name || 'General Inquiry'}</td>
                <td>
                  <span className={`status-badge status-${quote.status.toLowerCase()}`}>
                    {quote.status}
                  </span>
                </td>
                <td>
                  <select 
                    value={quote.status} 
                    onChange={(e) => handleStatusUpdate(quote._id, e.target.value)}
                    className="status-select"
                  >
                    <option value="New">New</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Closed">Closed</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminQuotes;
