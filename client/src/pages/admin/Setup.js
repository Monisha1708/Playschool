import React, { useState } from 'react';
import '../../styles/style.css';
import { registerFirstAdmin } from '../../services/api';

export default function AdminSetup() {
  const ADMIN_EMAIL = 'admin@gurukulam.com';
  const ADMIN_PASSWORD = 'Admin@123';
  const ADMIN_USERNAME = 'admin';

  const [fullName, setFullName] = useState('Admin User');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      await registerFirstAdmin({
        username: ADMIN_USERNAME,
        email: ADMIN_EMAIL,
        password: ADMIN_PASSWORD,
        fullName: fullName.trim() || 'Admin User'
      });
      setSuccess('Admin created successfully. Redirecting to dashboard...');
      window.setTimeout(() => {
        window.location.hash = '#/admin/dashboard';
      }, 600);
    } catch (err) {
      setError(err?.message || 'Failed to create admin.');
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
            <span>Setup</span>
          </h1>
          <p className="admin-auth-subtitle">
            Create the first admin account (only works when no admin exists in MongoDB).
          </p>
        </div>

        <form className="admin-auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Admin Email</label>
            <input className="input" value={ADMIN_EMAIL} disabled />
          </div>

          <div className="form-group">
            <label>Admin Password</label>
            <input className="input" value={ADMIN_PASSWORD} disabled type="password" />
          </div>

          <div className="form-group">
            <label htmlFor="admin-fullname">Full Name</label>
            <input
              id="admin-fullname"
              className="input"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          </div>

          {error && <div className="admin-auth-error">{error}</div>}
          {success && (
            <div className="admin-auth-error" style={{ background: '#e8f5e9', color: '#1b5e20' }}>
              {success}
            </div>
          )}

          <button type="submit" className="btn admin-auth-btn" disabled={loading}>
            {loading ? 'Creating...' : 'Create First Admin'}
          </button>

          <div className="admin-auth-hint">
            Already created? Go to <a href="#/admin/login">Admin Login</a>
          </div>
        </form>
      </div>
    </div>
  );
}
