import React, { useState } from 'react';
import { submitParentForm } from '../services/api';
import '../styles/style.css';

export default function ParentCorner() {
  const [parentForm, setParentForm] = useState({
    parentName: '',
    childName: '',
    childAge: '',
    email: '',
    phone: '',
    address: '',
    message: ''
  });
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleParentFormSubmit = async (e) => {
    e.preventDefault();
    setFormSubmitting(true);
    
    try {
      await submitParentForm(parentForm);
      setFormSubmitted(true);
      setParentForm({
        parentName: '',
        childName: '',
        childAge: '',
        email: '',
        phone: '',
        address: '',
        message: ''
      });
    } catch (error) {
      console.error('Failed to submit parent form:', error);
      alert('Failed to submit form. Please try again.');
    } finally {
      setFormSubmitting(false);
    }
  };

  // ── Field-specific validators ──────────────────────────────────────────────

  // Names: only letters and spaces
  const handleNameChange = (field, value) => {
    const cleaned = value.replace(/[^A-Za-z ]/g, '');
    setParentForm(prev => ({ ...prev, [field]: cleaned }));
  };

  // Phone: digits only, max 10 digits
  const handlePhoneChange = (value) => {
    const cleaned = value.replace(/\D/g, '').slice(0, 10);
    setParentForm(prev => ({ ...prev, phone: cleaned }));
  };

  // Age: numbers, letters, spaces and dot (e.g. "3 years", "4.5 years")
  const handleAgeChange = (value) => {
    const cleaned = value.replace(/[^A-Za-z0-9 .]/g, '');
    setParentForm(prev => ({ ...prev, childAge: cleaned }));
  };

  // Generic: unrestricted (address, message, email handled by browser)
  const handleGenericChange = (e) => {
    setParentForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // ── Render ─────────────────────────────────────────────────────────────────

  return (
    <div className="parent-corner-page">
      <div className="container">
        <div className="section-header scroll-reveal">
          <h2 className="section-title">
            <span className="parents-title-parent">PARENT</span>{' '}
            <span className="parents-title-corner">CORNER</span>
          </h2>
          <p className="section-description">
            Resources and information for our valued parents
          </p>
        </div>

        {/* Parent Contact Form */}
        <div className="card scroll-reveal" style={{ marginBottom: '48px', padding: '32px' }}>
          <h3 style={{ 
            fontSize: '1.3rem', 
            fontWeight: 600, 
            color: '#102a43', 
            marginBottom: '24px',
            textAlign: 'center'
          }}>
            Get in Touch With Us
          </h3>
          
          {formSubmitted ? (
            <div style={{ textAlign: 'center', padding: '40px 20px' }}>
              <div style={{ fontSize: '3rem', marginBottom: '16px' }}>✅</div>
              <h3 style={{ fontSize: '1.3rem', color: '#102a43', marginBottom: '12px' }}>
                Thank You!
              </h3>
              <p style={{ color: '#546e7a', fontSize: '1rem', marginBottom: '20px' }}>
                Your submission has been received successfully. We will get back to you soon.
              </p>
              <button 
                onClick={() => setFormSubmitted(false)}
                className="btn"
                style={{ fontSize: '0.9rem', padding: '8px 16px' }}
              >
                Submit Another Form
              </button>
            </div>
          ) : (
            <form onSubmit={handleParentFormSubmit} style={{ maxWidth: '600px', margin: '0 auto' }}>

              {/* Row 1 – Parent Name + Child Name */}
              <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px', marginBottom: '16px' }}>

                {/* Parent Name: letters & spaces only */}
                <div className="admin-form">
                  <label className="label">Parent Name *</label>
                  <input
                    type="text"
                    name="parentName"
                    value={parentForm.parentName}
                    onChange={e => handleNameChange('parentName', e.target.value)}
                    pattern="[A-Za-z ]+"
                    title="Name should contain only letters and spaces"
                    className="input"
                    required
                    placeholder="Enter parent's full name"
                  />
                </div>

                {/* Child Name: letters & spaces only */}
                <div className="admin-form">
                  <label className="label">Child Name *</label>
                  <input
                    type="text"
                    name="childName"
                    value={parentForm.childName}
                    onChange={e => handleNameChange('childName', e.target.value)}
                    pattern="[A-Za-z ]+"
                    title="Name should contain only letters and spaces"
                    className="input"
                    required
                    placeholder="Enter child's full name"
                  />
                </div>
              </div>

              {/* Row 2 – Child Age + Email */}
              <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px', marginBottom: '16px' }}>

                {/* Child Age: numbers, letters and spaces */}
                <div className="admin-form">
                  <label className="label">Child Age *</label>
                  <input
                    type="text"
                    name="childAge"
                    value={parentForm.childAge}
                    onChange={e => handleAgeChange(e.target.value)}
                    pattern="[A-Za-z0-9 .]+"
                    title="Age can contain numbers, letters and spaces (e.g. 3 years)"
                    className="input"
                    required
                    placeholder="e.g., 3 years, 4.5 years"
                  />
                </div>

                {/* Email: browser validates format (must have @ and .) */}
                <div className="admin-form">
                  <label className="label">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={parentForm.email}
                    onChange={handleGenericChange}
                    className="input"
                    required
                    placeholder="parent@email.com"
                  />
                </div>
              </div>

              {/* Phone: digits only, exactly 10 */}
              <div className="admin-form" style={{ marginBottom: '16px' }}>
                <label className="label">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={parentForm.phone}
                  onChange={e => handlePhoneChange(e.target.value)}
                  pattern="[0-9]{10}"
                  inputMode="numeric"
                  maxLength={10}
                  minLength={10}
                  title="Phone number must be exactly 10 digits"
                  className="input"
                  required
                  placeholder="e.g. 9876543210"
                />
              </div>

              {/* Address: free text */}
              <div className="admin-form" style={{ marginBottom: '16px' }}>
                <label className="label">Address *</label>
                <input
                  type="text"
                  name="address"
                  value={parentForm.address}
                  onChange={handleGenericChange}
                  className="input"
                  required
                  placeholder="Complete residential address"
                />
              </div>

              {/* Message: free text */}
              <div className="admin-form" style={{ marginBottom: '24px' }}>
                <label className="label">Message *</label>
                <textarea
                  name="message"
                  value={parentForm.message}
                  onChange={handleGenericChange}
                  className="input"
                  rows="4"
                  required
                  placeholder="Tell us about your requirements, questions, or any specific information you'd like to share..."
                />
              </div>

              <div style={{ textAlign: 'center' }}>
                <button 
                  type="submit" 
                  className="btn"
                  disabled={formSubmitting}
                  style={{ 
                    fontSize: '1rem', 
                    padding: '12px 32px',
                    opacity: formSubmitting ? 0.7 : 1,
                    cursor: formSubmitting ? 'not-allowed' : 'pointer'
                  }}
                >
                  {formSubmitting ? 'Submitting...' : 'Submit Form'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
