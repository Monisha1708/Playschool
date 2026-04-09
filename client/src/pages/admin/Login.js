import React, { useState } from 'react';
import '../../styles/style.css';
import { login } from '../../services/api';

export default function AdminLogin() {
  const [email, setEmail] = useState('admin@gurukulam.com');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const [loading, setLoading] = useState(false);

  const ADMIN_EMAIL = 'admin@gurukulam.com';
  const ADMIN_PASSWORD = 'Admin@123';

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (email.trim() !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
      setError('Invalid email or password');
      return;
    }

    setLoading(true);
    try {
      await login({ email: email.trim(), password });
      window.location.hash = '#/admin/dashboard';
    } catch (err) {
      const msg = err?.message || 'Login failed';
      if (msg.toLowerCase().includes('invalid credentials')) {
        setError('Admin not created yet (or password mismatch). Please open Admin Setup and create the first admin.');
      } else {
        setError(msg);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="admin-auth-page">
      <div className="admin-auth-card scroll-reveal scroll-reveal-scale">
        <div className="admin-auth-header">
          <h1 className="admin-auth-title">
            <span>Admin</span>
            <span>Login</span>
          </h1>
          <p className="admin-auth-subtitle">Secure access to manage curriculum, faculties, admissions and contact details.</p>
        </div>

        <form className="admin-auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="admin-email">Email</label>
            <input
              id="admin-email"
              type="email"
              className="input"
              placeholder="admin@gurukulam.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              disabled
            />
          </div>

          <div className="form-group">
            <label htmlFor="admin-password">Password</label>
            <input
              id="admin-password"
              type="password"
              className="input"
              placeholder="Enter admin password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              minLength={6}
            />
          </div>

          {error && <div className="admin-auth-error">{error}</div>}

          <button type="submit" className="btn admin-auth-btn" disabled={loading}>
            {loading ? 'Logging in...' : 'Login to Dashboard'}
          </button>
        </form>
      </div>
    </div>
  );
}
