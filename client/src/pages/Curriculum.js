import React, { useState, useEffect, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { getCurriculum } from '../services/api';
import useScrollReveal from '../hooks/useScrollReveal';
import '../styles/style.css';

function Curriculum() {
  const location = useLocation();
  useScrollReveal(location);

  const scrollToPrograms = () => {
    const programsSection = document.getElementById('programs-section');
    if (programsSection) {
      programsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    // Handle scroll to section if state is passed
    if (location.state && location.state.scrollTo === 'programs') {
      setTimeout(() => {
        scrollToPrograms();
      }, 500);
    }
  }, [location]);


  const [currentSlide, setCurrentSlide] = useState(0);
  // Cards for the colorful slider (11 total) with repeating colors
  const colorfulCards = [
    { id: 1, color: '#FF0000', image: '/physical.jpg', title: 'Physical Class' },
    { id: 2, color: '#FFFF00', image: '/creative.jpg', title: 'Creative Class' },
    { id: 3, color: '#0000FF', image: '/learning.jpg', title: 'Learning Class' },
    { id: 4, color: '#FFA500', image: '/painting.jpg', title: 'Painting' },
    { id: 5, color: '#FF0000', image: 'https://picsum.photos/300/200?random=5', title: 'Music & Dance' },
    { id: 6, color: '#FFFF00', image: 'https://picsum.photos/300/200?random=6', title: 'Story Time' },
    { id: 7, color: '#0000FF', image: 'https://picsum.photos/300/200?random=7', title: 'STEM Kits' },
    { id: 8, color: '#FFA500', image: 'https://picsum.photos/300/200?random=8', title: 'Clay Modelling' },
    { id: 9, color: '#FF0000', image: 'https://picsum.photos/300/200?random=9', title: 'Phonics Club' },
    { id: 10, color: '#FFFF00', image: 'https://picsum.photos/300/200?random=10', title: 'Public Speaking' },
    { id: 11, color: '#0000FF', image: 'https://picsum.photos/300/200?random=11', title: 'Brain Gym' }
  ];

  // Default curriculum programs used when admin has not configured custom ones
  const defaultCurriculumLevels = [
    {
      title: "Play School",
      age: "2-3 Years",
      description: "A gentle start for toddlers with safe, joyful exploration.",
      features: [
        "Safe Play Environment",
        "Sensory Activities",
        "Music & Movement",
        "Story Time",
        "Art & Craft",
        "Social Development"
      ],
      color: "#FFE5E5",
      icon: "🎈"
    },
    {
      title: "Jr.KG",
      age: "3-4 Years",
      description: "Foundation learning with phonics, basic numeracy, hands-on activities, and confidence building.",
      features: [
        "Phonics & Letter Recognition",
        "Basic Numeracy Skills",
        "Hands-On Learning",
        "Confidence Building",
        "Creative Activities",
        "Social Interaction"
      ],
      color: "#E5F3FF",
      icon: "🎨"
    },
    {
      title: "Sr.KG",
      age: "4-5 Years",
      description: "School readiness with projects, advanced phonics, writing skills, and problem-solving activities.",
      features: [
        "Advanced Phonics",
        "Writing Skills",
        "Problem-Solving Activities",
        "School Readiness",
        "Project-Based Learning",
        "Critical Thinking"
      ],
      color: "#FFF5E5",
      icon: "📚"
    },
    {
      title: "DayCare",
      age: "1.5-6 Years",
      description: "Safe and caring environment with fun activities, storytelling, music, and creative play.",
      features: [
        "Safe Environment",
        "Fun Activities",
        "Storytelling Sessions",
        "Music & Dance",
        "Creative Play",
        "Caring Staff"
      ],
      color: "#E5FFE5",
      icon: "🌟"
    }
  ];

  const [curriculumLevels, setCurriculumLevels] = useState(defaultCurriculumLevels);

  // Load curriculum from API
  useEffect(() => {
    async function loadCurriculum() {
      try {
        const data = await getCurriculum();
        if (data && Array.isArray(data.programs) && data.programs.length > 0) {
          const mapped = data.programs.map(p => ({
            title: p.title,
            age: p.age,
            description: p.shortDescription,
            features: p.features || [],
            color: '#fef6ff',
            icon: '🎒',
            imageData: p.image || ''
          }));
          setCurriculumLevels(mapped);
        }
      } catch (error) {
        console.error('Failed to load curriculum:', error);
      }
    }
    loadCurriculum();
  }, []);

  // Build sliding-window pages of 4 cards so 4 are visible but we move one card at a time
  const CARDS_PER_PAGE = 4;
  const pages = Array.from(
    { length: Math.max(1, colorfulCards.length - CARDS_PER_PAGE + 1) },
    (_, i) => colorfulCards.slice(i, i + CARDS_PER_PAGE)
  );
  const totalSlides = pages.length;

  const slideCards = useCallback((direction) => {
    if (direction === 'next') {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    } else {
      setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
    }
  }, [totalSlides]);

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      slideCards('next');
    }, 3000); // Auto-slide every 3 seconds

    return () => clearInterval(interval);
  }, [slideCards]);



  return (
    <div className="curriculum-page">
      {/* Curriculum Hero Section */}
      <div className="curriculum-hero">
        <div className="curriculum-hero-layout">
          <div className="curriculum-hero-content">
            <h1 className="curriculum-hero-title">
              <span className="word-animate hero-title-left">OUR</span>{' '}
              <span className="word-animate hero-title-right">CURRICULUM</span>
            </h1>
            <p className="curriculum-hero-description">
              A comprehensive, child-centered approach to early childhood education that nurtures curiosity, creativity, and confidence.
            </p>
            <div className="curriculum-hero-buttons">
              <button className="hero-btn primary" onClick={scrollToPrograms}>Our Programs</button>
            </div>
          </div>
        </div>
      </div>

      {/* Curriculum Programs Section */}
      <div className="curriculum-programs-section" id="programs-section">
        <div className="container">
          <div className="section-header scroll-reveal">
            <h2 className="section-title scroll-reveal-scale">
              <span className="hero-title-left">OUR</span>
              <span className="hero-title-right">PROGRAMS</span>
            </h2>
            <p className="section-description">
              Age-appropriate learning programs designed to nurture every aspect of your child's development
            </p>
          </div>

          <div className="curriculum-grid">
            {curriculumLevels.map((level, index) => (
              <div key={index} className={`curriculum-card scroll-reveal-scale scroll-delay-${(index % 8) + 1}`}>
                <div className="curriculum-card-header" style={{ backgroundColor: level.color }}>
                  <div className="curriculum-baby-svg">
                    {level.imageData ? (
                      <img src={level.imageData} alt={level.title} className="curriculum-program-image" />
                    ) : (
                      <svg viewBox="0 0 100 100" className="animated-baby">
                        <circle cx="50" cy="35" r="20" fill="#FFB6C1" stroke="#FF69B4" strokeWidth="2" />
                        <circle cx="42" cy="32" r="3" fill="#333333" />
                        <circle cx="58" cy="32" r="3" fill="#333333" />
                        <path d="M42,40 Q50,45 58,40" stroke="#FF69B4" strokeWidth="2" fill="none" strokeLinecap="round" />
                        <ellipse cx="50" cy="65" rx="18" ry="20" fill="#87CEEB" stroke="#4682B4" strokeWidth="2" />
                        <ellipse cx="35" cy="60" rx="5" ry="12" fill="#FFB6C1" stroke="#FF69B4" strokeWidth="2" transform="rotate(-20 35 60)" />
                        <ellipse cx="65" cy="60" rx="5" ry="12" fill="#FFB6C1" stroke="#FF69B4" strokeWidth="2" transform="rotate(20 65 60)" />
                        <ellipse cx="42" cy="80" rx="6" ry="10" fill="#FFB6C1" stroke="#FF69B4" strokeWidth="2" />
                        <ellipse cx="58" cy="80" rx="6" ry="10" fill="#FFB6C1" stroke="#FF69B4" strokeWidth="2" />
                        <circle cx="50" cy="42" r="4" fill="#FF69B4" stroke="#FF1493" strokeWidth="1" />
                        <rect x="48" y="42" width="4" height="6" fill="#FF69B4" rx="2" />
                      </svg>
                    )}
                  </div>
                  <div className="curriculum-age">{level.age}</div>
                </div>
                <div className="curriculum-card-content">
                  <h3 className="curriculum-title">{level.title}</h3>
                  <p className="curriculum-description">{level.description}</p>
                  <div className="curriculum-features">
                    <h4>Key Features:</h4>
                    <div className="features-list">
                      {level.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="feature-item">
                          <svg width="20" height="20" viewBox="0 0 24 24" className="tick-mark">
                            <circle cx="12" cy="12" r="10" fill="#4CAF50" stroke="#2E7D32" strokeWidth="2" />
                            <path d="M8 12 L11 15 L16 9" stroke="#ffffff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>



      {/* After School Activities Section */}
      <div className="after-school-section">
        <div className="after-school-card">
          <div className="activity-item">
            <div className="activity-content">
              <div className="activity-number" data-target="15">15+</div>
              <div className="activity-label">Happy Parents</div>
            </div>
          </div>

          <div className="activity-divider"></div>

          <div className="activity-item">
            <div className="activity-content">
              <div className="activity-number" data-target="8">8+</div>
              <div className="activity-label">Qualified Students</div>
            </div>
          </div>

          <div className="activity-divider"></div>

          <div className="activity-item">
            <div className="activity-content">
              <div className="activity-number" data-target="12">12+</div>
              <div className="activity-label">Years of Experience</div>
            </div>
          </div>
        </div>
      </div>

      {/* Colorful Cards Section */}
      <div className="colorful-cards-section">
        <div className="colorful-cards-container">
          <div className="colorful-cards-slider" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
            {pages.map((page, pageIndex) => (
              <div key={pageIndex} className="colorful-cards-page">
                {page.map((card) => (
                  <div key={card.id} className="colorful-card" style={{ backgroundColor: card.color }}>
                    <img src={card.image} alt={card.title} className="colorful-card-image" />
                    <div className="colorful-card-content">
                      <h3>{card.title}</h3>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <button className="slider-arrow prev" onClick={() => slideCards('prev')}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
              <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
            </svg>
          </button>
          <button className="slider-arrow next" onClick={() => slideCards('next')}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
              <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Curriculum Features Section */}
      <div className="curriculum-features-section">
        <div className="container">
          <div className="section-header scroll-reveal">
            <h2 className="section-title scroll-reveal-scale">
              <span className="word-animate">Curriculum </span>
              <span className="word-animate brand-wave"> Features</span>
            </h2>
            <p className="section-description">
              Comprehensive learning experiences that prepare children for future success
            </p>
          </div>

          <div className="features-layout">
            <div className="features-content scroll-reveal-right">
              <div className="feature-item">
                <div className="feature-icon">
                  <svg viewBox="0 0 100 100" className="feature-svg">
                    <circle cx="50" cy="50" r="45" fill="#FFE5E5" opacity="0.3" />
                    <rect x="25" y="30" width="50" height="40" fill="#2196F3" rx="5" />
                    <rect x="30" y="35" width="40" height="30" fill="#ffffff" rx="3" />
                    <line x1="35" y1="45" x2="65" y2="45" stroke="#2196F3" strokeWidth="2" />
                    <line x1="35" y1="52" x2="65" y2="52" stroke="#2196F3" strokeWidth="2" />
                    <line x1="35" y1="59" x2="55" y2="59" stroke="#2196F3" strokeWidth="2" />
                  </svg>
                </div>
                <div className="feature-content">
                  <h3>Academic Excellence</h3>
                  <p>Strong foundation in literacy, numeracy, and cognitive skills through age-appropriate activities.</p>
                </div>
              </div>

              <div className="feature-item">
                <div className="feature-icon">
                  <svg viewBox="0 0 100 100" className="feature-svg">
                    <circle cx="50" cy="50" r="45" fill="#E5F3FF" opacity="0.3" />
                    <path d="M50,20 L60,35 L75,35 L62.5,47.5 L67.5,62.5 L50,50 L32.5,62.5 L37.5,47.5 L25,35 L40,35 Z" fill="#FFC107" />
                  </svg>
                </div>
                <div className="feature-content">
                  <h3>Creative Expression</h3>
                  <p>Art, music, dance, and drama activities that foster creativity and self-expression.</p>
                </div>
              </div>

              <div className="feature-item">
                <div className="feature-icon">
                  <svg viewBox="0 0 100 100" className="feature-svg">
                    <circle cx="50" cy="50" r="45" fill="#FFF5E5" opacity="0.3" />
                    <circle cx="50" cy="35" r="15" fill="#4CAF50" />
                    <circle cx="35" cy="65" r="10" fill="#4CAF50" />
                    <circle cx="65" cy="65" r="10" fill="#4CAF50" />
                    <line x1="50" y1="50" x2="35" y2="65" stroke="#4CAF50" strokeWidth="3" />
                    <line x1="50" y1="50" x2="65" y2="65" stroke="#4CAF50" strokeWidth="3" />
                  </svg>
                </div>
                <div className="feature-content">
                  <h3>Social Development</h3>
                  <p>Group activities and collaborative projects that build teamwork and communication skills.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Curriculum;
