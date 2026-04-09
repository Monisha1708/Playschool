import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/style.css';

export default function Admissions(){
  const navigate = useNavigate();

  const categories = useMemo(
    () => [
      { key: 'Play School', desc: 'A gentle start for toddlers with safe, joyful exploration.' },
      { key: 'Jr.KG', desc: 'Foundation learning with phonics, basic numeracy, hands-on activities, and confidence building.' },
      { key: 'Sr.KG', desc: 'School readiness with projects, advanced phonics, writing skills, and problem-solving activities.' },
      { key: 'DayCare', desc: 'Safe and caring environment with fun activities, storytelling, music, and creative play.' }
    ],
    []
  );

  const [selectedCategory, setSelectedCategory] = useState('');
  const [form, setForm] = useState({ student: '', parent: '', email: '', contact: '' });

  function openEnrollment(categoryKey){
    setSelectedCategory(categoryKey);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function submit(e){
    e.preventDefault();
    const enrollment = {
      id: Date.now(),
      category: selectedCategory,
      ...form
    };

    navigate('/admissions/payment', { state: { enrollment } });
  }

  function goBackToCategories(){
    setSelectedCategory('');
    setForm({ student: '', parent: '', email: '', contact: '' });
  }

  return (
    <div className="admissions-page">
      <div className="container">
        <div className="section-header scroll-reveal">
          <h2 className="section-title">
            <span className="word-animate admissions-title-left">ADMISSION</span>{' '}
            <span className="word-animate admissions-title-right">ENROLLMENT</span>
          </h2>
          <p className="section-description">
            Choose a category and complete the enrollment form. After submitting, you’ll be redirected to payment.
          </p>
        </div>

        {!selectedCategory && (
          <div className="admissions-categories scroll-reveal">
            {categories.map((c, idx) => (
              <button
                key={c.key}
                type="button"
                className={`admissions-category-card scroll-reveal scroll-delay-${idx + 1}`}
                onClick={() => openEnrollment(c.key)}
              >
                <div className="admissions-category-top">
                  <div className="admissions-category-icon" aria-hidden="true">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                    </svg>
                  </div>
                  <h4 className="admissions-category-title">{c.key}</h4>
                </div>
                <p className="admissions-category-desc">{c.desc}</p>
                <span className="admissions-category-cta">Enroll</span>
              </button>
            ))}
          </div>
        )}

        {selectedCategory && (
          <div className="admissions-form-card scroll-reveal">
            <div className="admissions-form-header">
              <h3 className="admissions-form-title">
                Enrollment Form - {selectedCategory}
              </h3>
              <button type="button" className="admissions-back" onClick={goBackToCategories}>
                Back
              </button>
            </div>

            <form onSubmit={submit} className="admissions-form">
              <div className="admissions-form-row">
                <div className="admissions-field">
                  <label className="label">Student Name</label>
                  <input
                    className="input"
                    value={form.student}
                    onChange={e => {
                      const value = e.target.value.replace(/[^A-Za-z .]/g, '');
                      setForm({ ...form, student: value });
                    }}
                    type="text"
                    pattern="[A-Za-z .]+"
                    title="Student name should contain only letters and ."
                    placeholder="e.g. Rahul Kumar"
                    required
                  />
                </div>
                <div className="admissions-field">
                  <label className="label">Parent Name</label>
                  <input
                    className="input"
                    value={form.parent}
                    onChange={e => {
                      const value = e.target.value.replace(/[^A-Za-z .]/g, '');
                      setForm({ ...form, parent: value });
                    }}
                    type="text"
                    pattern="[A-Za-z .]+"
                    title="Parent name should contain only letters and ."
                    placeholder="e.g. Priya Sharma"
                    required
                  />
                </div>
              </div>

              <div className="admissions-form-row">
                <div className="admissions-field">
                  <label className="label">Contact</label>
                  <input
                    className="input"
                    value={form.contact}
                    onChange={e => setForm({ ...form, contact: e.target.value })}
                    type="tel"
                    pattern="[0-9]{10}"
                    inputMode="numeric"
                    maxLength={10}
                    minLength={10}
                    title="Phone number must be exactly 10 digits"
                    placeholder="e.g. 9876543210"
                    required
                  />
                </div>
                <div className="admissions-field">
                  <label className="label">Email Address</label>
                  <input
                    className="input"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    type="email"
                    required
                  />
                </div>
              </div>

              <div className="admissions-actions">
                <button className="btn admissions-submit" type="submit">
                  Proceed to Payment
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
