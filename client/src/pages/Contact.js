import React, { useEffect, useState } from 'react';
import { getSchoolContact, submitContactInfo } from '../services/api';
import '../styles/theme.css';
import '../styles/style.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [showSuccess, setShowSuccess] = useState(false);
  const [contact, setContact] = useState({
    email: '',
    phone1: '',
    phone2: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    mapUrl: '',
    workingHours: ''
  });

  useEffect(() => {
    async function loadContact() {
      try {
        const data = await getSchoolContact();
        setContact({
          email: data.email || 'info@gurukulam.com',
          phone1: data.phone1 || '+91-98765-43210',
          phone2: data.phone2 || '+91-87654-32109',
          address: data.address || '',
          city: data.city || '',
          state: data.state || '',
          pincode: data.pincode || '',
          mapUrl: data.mapUrl || '',
          workingHours: data.workingHours || ''
        });
      } catch (error) {
        console.error('Failed to load contact info:', error);
      }
    }
    loadContact();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      console.log('Submitting form:', form);
      
      // Save to MongoDB first
      const response = await submitContactInfo(form);
      console.log('Submit response:', response);
      
      // Clear form
      setForm({ name: '', email: '', subject: '', message: '' });
      
      // Show success message after successful save
      setShowSuccess(true);
      
      // Hide success message after 5 seconds
      setTimeout(() => {
        setShowSuccess(false);
      }, 5000);
    } catch (error) {
      console.error('Failed to submit contact info:', error);
      alert(`Failed to submit your message: ${error.message || 'Unknown error'}. Please try again.`);
    }
  };

  return (
    <div className="contact-page">
      <div className="container">
        <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '10px' }}>
          Contact Us
        </h2>
      </div>

      <div className="container contact-main">
        <div className="contact-left">
          <div className="contact-info-card contact-info-location">
            <div className="contact-info-icon">📍</div>
            <div className="contact-info-content">
              <h3 className="contact-info-title">Address</h3>
              <p>
                {contact.mapUrl ? (
                  <a 
                    href={contact.mapUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    style={{ textDecoration: 'underline', color: '#1976d2' }}
                  >
                    {contact.address},
                    <br />
                    {contact.city}, {contact.state} - {contact.pincode}.
                  </a>
                ) : (
                  <span style={{ textDecoration: 'underline' }}>
                    {contact.address},
                    <br />
                    {contact.city}, {contact.state} - {contact.pincode}.
                  </span>
                )}
              </p>
              {contact.workingHours && (
                <p style={{ marginTop: '8px', fontSize: '0.9rem', color: '#666' }}>
                  <strong>Working Hours:</strong> {contact.workingHours}
                </p>
              )}
            </div>
          </div>

          <div className="contact-info-card contact-info-email">
            <div className="contact-info-icon">✉️</div>
            <div className="contact-info-content">
              <h3 className="contact-info-title">Email Address</h3>
              <p>
                <a 
                  href={`mailto:${contact.email}`}
                  style={{ textDecoration: 'underline', color: '#1976d2' }}
                >
                  {contact.email}
                </a>
              </p>
            </div>
          </div>

          <div className="contact-info-card contact-info-phone">
            <div className="contact-info-icon">☎️</div>
            <div className="contact-info-content">
              <h3 className="contact-info-title">Phone Number</h3>
              <p>
                <a 
                  href={`tel:${contact.phone1.replace(/\s/g, '')}`}
                  style={{ textDecoration: 'underline', color: '#1976d2' }}
                >
                  {contact.phone1}
                </a>
                {' / '}
                <a 
                  href={`tel:${contact.phone2.replace(/\s/g, '')}`}
                  style={{ textDecoration: 'underline', color: '#1976d2' }}
                >
                  {contact.phone2}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="contact-right">
          <div className="contact-form-card">
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="contact-form-row">
                <input
                  type="text"
                  placeholder="Name"
                  className="contact-input"
                  value={form.name}
                  onChange={e => {
                    const value = e.target.value.replace(/[^A-Za-z .]/g, '');
                    setForm({ ...form, name: value });
                  }}
                  pattern="[A-Za-z .]+"
                  title="Name should contain only letters and ."
                  required
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="contact-input"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>
              <div className="contact-form-row">
                <input
                  type="tel"
                  placeholder="Phone Number (10 digits)"
                  className="contact-input full"
                  value={form.phone}
                  onChange={e => {
                    const value = e.target.value.replace(/[^0-9]/g, '');
                    // Limit to 10 digits
                    const trimmedValue = value.slice(0, 10);
                    setForm({ ...form, phone: trimmedValue });
                  }}
                  pattern="[0-9]{10}"
                  title="Phone number must be exactly 10 digits"
                  maxLength="10"
                  required
                />
              </div>
              <div className="contact-form-row">
                <input
                  type="text"
                  placeholder="Subject"
                  className="contact-input full"
                  value={form.subject}
                  onChange={e => setForm({ ...form, subject: e.target.value })}
                  required
                />
              </div>
              <div className="contact-form-row">
                <textarea
                  className="contact-textarea"
                  placeholder="Message"
                  rows="5"
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  required
                ></textarea>
              </div>
              <div className="contact-form-actions">
                <button type="submit" className="contact-submit-btn">
                  Send Message
                </button>
              </div>
            </form>
            
            {/* Success Message */}
            {showSuccess && (
              <div className="contact-success-message" style={{
                marginTop: '20px',
                padding: '16px',
                backgroundColor: '#d4edda',
                border: '1px solid #c3e6cb',
                borderRadius: '8px',
                color: '#155724',
                textAlign: 'center',
                fontSize: '1rem',
                fontWeight: '500',
                animation: 'slideInUp 0.3s ease-out'
              }}>
                ✅ Thank you for your message! We'll get back to you soon.
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="contact-map-wrapper">
        <iframe
          title="Gurukulam Playschool Location"
          src="https://www.google.com/maps?q=GURUKULAM+play+school-pre+school,+Puzhal,+Chennai&output=embed"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
}
