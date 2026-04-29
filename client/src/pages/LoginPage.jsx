import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './auth.css';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get('redirect') || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post('http://127.0.0.1:5000/api/users/login', {
        email,
        password,
      });
      login(data);
      navigate(redirect === '/' ? '/' : `/${redirect}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container card">
        <h2>Login</h2>
        <p>Enter your credentials to access your account</p>
        {error && (
          <div className="error-message">
            {error}
            {error.includes('register') && (
              <Link to="/register" className="btn btn-outline btn-sm mt-1" style={{ display: 'block', textAlign: 'center' }}>
                Register Now
              </Link>
            )}
          </div>
        )}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email" 
              placeholder="Enter email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              placeholder="Enter password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
            />
          </div>
          <button type="submit" className="btn btn-primary btn-block">Login</button>
        </form>
        <div className="auth-footer">
          New to Plexus? <Link to={redirect !== '/' ? `/register?redirect=${redirect}` : '/register'} style={{ fontWeight: 'bold', color: 'var(--primary-color)' }}>Create an account here</Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
