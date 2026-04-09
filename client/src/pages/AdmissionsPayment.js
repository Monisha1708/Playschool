import React, { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { getAdmissionFees, submitAdmission } from '../services/api';
import '../styles/style.css';

// Load Razorpay script
const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

export default function AdmissionsPayment(){
  const navigate = useNavigate();
  const { state } = useLocation();

  const enrollment = state?.enrollment;

  const [method, setMethod] = useState('razorpay');
  const [stage, setStage] = useState('select'); // select | razorpay
  const [result, setResult] = useState(null); // success | failed | null
  const [fees, setFees] = useState({
    play: 30000,
    nursery: 36000,
    jrkg: 48000,
    srkg: 60000,
    daycare: 36000
  });

  // Load fees from API
  useEffect(() => {
    async function loadFees() {
      try {
        const data = await getAdmissionFees();
        setFees({
          play: data.play || 30000,
          nursery: data.nursery || 36000,
          jrkg: data.jrkg || 48000,
          srkg: data.srkg || 60000,
          daycare: data.daycare || 36000
        });
      } catch (error) {
        console.error('Failed to load fees:', error);
      }
    }
    loadFees();
  }, []);

  // Determine fee based on selected category (can be overridden from Admin dashboard)
  const fee = useMemo(() => {
    const category = (enrollment?.category || '').toLowerCase();

    if (category.includes('play')) return fees.play; // Play School
    if (category.includes('nursery')) return fees.nursery; // Nursery
    if (category.includes('pre')) return fees.nursery; // Pre School as Nursery
    if (category.includes('jr') || category.includes('lkg')) return fees.jrkg; // JR.Kg / LKG
    if (category.includes('sr') || category.includes('kg') || category.includes('kindergarten')) return fees.srkg; // SR.kg / Kindergarten
    if (category.includes('daycare') || category.includes('day care')) return fees.daycare; // Daycare
    return fees.play;
  }, [enrollment?.category, fees]);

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

  async function saveEnrollment(){
    try {
      const admissionData = {
        studentName: enrollment.student,
        parentName: enrollment.parent,
        email: enrollment.email,
        contact: enrollment.contact,
        category: enrollment.category,
        paidVia: method,
        paidAt: new Date()
      };
      
      await submitAdmission(admissionData);
      console.log('Admission saved to MongoDB successfully');
    } catch (error) {
      console.error('Failed to save admission:', error);
    }
  }

  async function payNow(){
    const scriptLoaded = await loadRazorpayScript();
    if (!scriptLoaded) {
      alert('Failed to load payment gateway. Please try again.');
      return;
    }

    const options = {
      key: 'rzp_test_SNbpmMiE0LeilR',
      amount: fee * 100, // Razorpay works in paise
      currency: 'INR',
      name: 'Gurukulam Playschool',
      description: `Admission - ${enrollment?.category || ''}`,
      image: '', // You can add your logo URL here
      handler: async function(response) {
        try {
          // Payment successful
          await saveEnrollment();
          setResult('success');
        } catch (error) {
          console.error('Error saving enrollment:', error);
          setResult('failed');
        }
      },
      prefill: {
        name: enrollment?.parent || '',
        email: enrollment?.email || '',
        contact: enrollment?.contact || ''
      },
      notes: {
        address: 'Gurukulam Playschool',
        category: enrollment?.category || '',
        student: enrollment?.student || ''
      },
      theme: {
        color: '#3399cc'
      },
      modal: {
        ondismiss: function() {
          setResult('failed');
        }
      }
    };

    const razorpay = new window.Razorpay(options);
    razorpay.open();
  }

  function closePopup(){
    setResult(null);
    navigate('/');
  }

  // Auto-redirect to home 4 seconds after success
  useEffect(() => {
    if (result === 'success') {
      const id = setTimeout(() => {
        navigate('/');
      }, 4000);
      return () => clearTimeout(id);
    }
  }, [result, navigate]);

  if (!enrollment) return null;

  return (
    <div className="admissions-payment-page">
      <div className="container">
        <div className="section-header scroll-reveal">
          <h2 className="section-title">
            <span className="word-animate admissions-title-left">PAYMENT</span>{' '}
            <span className="word-animate admissions-title-right">OPTIONS</span>
          </h2>
          <p className="section-description">
            Enrollment for <strong>{enrollment.category}</strong>. Select a payment method and complete payment.
          </p>
        </div>

        <div className="payment-center scroll-reveal">
          <div className={`payment-card ${stage === 'razorpay' ? 'is-processing' : ''}`}>
            <div className="payment-card-top">
              <div className="payment-badge">
                <span className="payment-badge-icon" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 3h18v4H3z" />
                    <path d="M3 7v14h18V7" />
                    <path d="M7 11h10" />
                    <path d="M7 15h6" />
                  </svg>
                </span>
                <span className="payment-badge-text">Secure Payment</span>
              </div>
              <div className="payment-amount">₹{fee.toLocaleString('en-IN')}</div>
            </div>

            <div className="payment-methods" role="tablist" aria-label="Payment methods">
              <button
                type="button"
                className={`payment-method ${method === 'razorpay' ? 'active' : ''}`}
                onClick={() => setMethod('razorpay')}
              >
                <span className="payment-method-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="5" width="20" height="14" rx="2" />
                    <path d="M2 10h20" />
                  </svg>
                </span>
                <span>Razorpay</span>
              </button>
            </div>

            {method === 'razorpay' && (
              <div className="payment-panel">
                <div className="payment-razorpay-details">
                  <div className="payment-field">
                    <label className="label">Payment Method</label>
                    <div className="payment-info">
                      <strong>Razorpay</strong> - Secure online payment
                    </div>
                  </div>
                  <div className="payment-field">
                    <label className="label">Amount</label>
                    <div className="payment-info">
                      ₹{fee.toLocaleString('en-IN')} (auto-filled based on selected program)
                    </div>
                  </div>
                  <div className="payment-field">
                    <label className="label">Student Details</label>
                    <div className="payment-info">
                      <strong>{enrollment?.student}</strong> - {enrollment?.category}
                    </div>
                  </div>
                  <p className="payment-hint">Click "Pay Now" to proceed with secure Razorpay payment.</p>
                </div>
              </div>
            )}

            <div className="payment-actions">
              <button className="btn ghost" type="button" onClick={() => navigate('/admissions')}>Back</button>
              <button className="btn payment-submit" type="button" onClick={payNow}>
                Pay Now with Razorpay
              </button>
            </div>
          </div>
        </div>

        {result && (
          <div className="payment-popup" role="dialog" aria-modal="true">
            <div className="payment-popup-card">
              <div className={`payment-popup-icon ${result === 'success' ? 'success' : 'failed'}`} aria-hidden="true">
                {result === 'success' ? (
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                ) : (
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 6L6 18" />
                    <path d="M6 6l12 12" />
                  </svg>
                )}
              </div>
              <h3 className="payment-popup-title">
                {result === 'success' ? 'Payment Successful' : 'Payment Failed'}
              </h3>
              <p className="payment-popup-desc">
                {result === 'success'
                  ? 'Your enrollment is submitted successfully. We will contact you shortly.'
                  : 'Payment was not completed. Please try again.'}
              </p>
              <div className="payment-popup-actions">
                <button className="btn" type="button" onClick={closePopup}>
                  OK
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
