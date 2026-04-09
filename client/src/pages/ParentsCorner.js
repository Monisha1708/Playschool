import React, { useState, useEffect } from 'react';
import '../styles/style.css';

export default function ParentsCorner() {
  const [queries, setQueries] = useState([]);
  const [form, setForm] = useState({ name: '', contact: '', category: '', message: '' });

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('pc_queries') || '[]');
    setQueries(saved);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const reveals = document.querySelectorAll('.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .scroll-reveal-scale');
      const windowHeight = window.innerHeight;

      reveals.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;

        if (elementTop < windowHeight - elementVisible) {
          element.classList.add('active');
        } else {
          element.classList.remove('active');
        }
      });

      const wordElements = document.querySelectorAll('.word-animate');
      wordElements.forEach((element, index) => {
        const rect = element.getBoundingClientRect();
        if (rect.top < windowHeight - 100) {
          setTimeout(() => {
            element.classList.add('animate');
          }, index * 100);
        }
      });
    };

    setTimeout(() => {
      handleScroll();
    }, 300);

    let ticking = false;
    const scrollListener = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', scrollListener, { passive: true });
    return () => window.removeEventListener('scroll', scrollListener);
  }, []);

  function submit(e) {
    e.preventDefault();
    const next = [...queries, { ...form, id: Date.now() }];
    setQueries(next);
    localStorage.setItem('pc_queries', JSON.stringify(next));
    setForm({ name: '', contact: '', category: '', message: '' });
  }

  return (
    <div className="parents-page">
      <div className="container">
        <div className="section-header scroll-reveal">
          <h2 className="section-title">
            <span className="word-animate parents-title-parent">PARENT</span>{' '}
            <span className="word-animate parents-title-corner">CORNER</span>
          </h2>
          <p className="section-description">
            Share your questions, feedback, or concerns with us. We value every parent voice and respond with care.
          </p>
        </div>

        <div className="parents-glass-wrapper scroll-reveal">
          <form onSubmit={submit} className="parents-form">
            <div className="parents-form-row">
              <div className="parents-field">
                <label className="label">Parent Name</label>
                <input
                  className="input"
                  value={form.name}
                  onChange={e => {
                    const value = e.target.value.replace(/[^A-Za-z .]/g, '');
                    setForm({ ...form, name: value });
                  }}
                  type="text"
                  pattern="[A-Za-z .]+"
                  title="Parent name should contain only letters and ."
                  placeholder="e.g. Priya Sharma"
                  required
                />
              </div>
              <div className="parents-field">
                <label className="label">Contact</label>
                <input
                  className="input"
                  value={form.contact}
                  onChange={e => {
                    const value = e.target.value.replace(/[^0-9]/g, '');
                    setForm({ ...form, contact: value });
                  }}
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
            </div>

            <div className="parents-field">
              <label className="label">Category</label>
              <select
                className="input"
                value={form.category}
                onChange={e => setForm({ ...form, category: e.target.value })}
                required
              >
                <option value="" disabled>
                  Select a category
                </option>
                <option value="Academic">Academic</option>
                <option value="Feedback">Feedback</option>
              </select>
            </div>

            <div className="parents-field">
              <label className="label">Message</label>
              <textarea
                className="textarea"
                rows="4"
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                required
              />
            </div>

            <div className="parents-actions">
              <button className="btn parents-submit" type="submit">
                Submit Query
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
