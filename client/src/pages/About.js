import React, { useState, useEffect } from 'react';
import '../styles/theme.css';
import useScrollReveal from '../hooks/useScrollReveal';
import { useLocation } from 'react-router-dom';

export default function About() {
  const location = useLocation();
  useScrollReveal(location);
  const [bannerIdx, setBannerIdx] = useState(0);
  const banners = [
    'https://picsum.photos/1200/400?random=about1',
    'https://picsum.photos/1200/400?random=about2',
    'https://picsum.photos/1200/400?random=about3',
    'https://picsum.photos/1200/400?random=about4',
  ];

  useEffect(() => {
    const id = setInterval(() => setBannerIdx(i => (i + 1) % banners.length), 8000);
    return () => clearInterval(id);
  }, [banners.length]);


  const scrollToMission = () => {
    const missionSection = document.getElementById('mission-section');
    if (missionSection) {
      missionSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToVision = () => {
    const visionSection = document.getElementById('vision-section');
    if (visionSection) {
      visionSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      {/* About Banner */}
      <div className="about-hero">
        <div className="container">
          <div className="about-banner-layout">
            <div className="about-banner-left">
              <h1 className="about-banner-title">
                <span className="word-animate">About </span>
                <span className="word-animate brand-wave"> Gurukulam</span>
              </h1>
              <p className="about-banner-subtitle">
                <span className="word-reveal">Nurturing young minds through play-based learning and holistic development</span>
              </p>
              <div className="about-banner-buttons">
                <button className="hero-btn primary" onClick={scrollToMission}>Our Mission</button>
                <button className="hero-btn admissions" onClick={scrollToVision}>Our Vision</button>
              </div>
            </div>
            <div className="about-banner-right">
              <div className="about-circle-container">
                {/* Central Person Image */}
                <div className="about-person-circle">
                  <img src="https://media.istockphoto.com/id/502160248/photo/using-colored-pencils-for-an-art-project.jpg?s=612x612&w=0&k=20&c=zorb9IF0446hVzNdvG0iutMZM9tf5UOej7F9VI3axsA=" alt="Gurukulam Teacher" />
                </div>

                {/* Animated Educational Elements */}
                <div className="about-edu-element book-1">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="#2196F3">
                    <path d="M21 5c-1.11-.35-2.33-.5-3.5-.5-1.95 0-4.05.4-5.5 1.5-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5 1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.1.05.15.05.25.05.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-1zm0 13.5c-1.1-.35-2.3-.5-3.5-.5-1.7 0-4.15.65-5.5 1.5V8c1.35-.85 3.8-1.5 5.5-1.5 1.2 0 2.4.15 3.5.5v11.5z" />
                  </svg>
                </div>

                <div className="about-edu-element book-2">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="#F44336">
                    <path d="M21 5c-1.11-.35-2.33-.5-3.5-.5-1.95 0-4.05.4-5.5 1.5-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5 1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.1.05.15.05.25.05.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-1zm0 13.5c-1.1-.35-2.3-.5-3.5-.5-1.7 0-4.15.65-5.5 1.5V8c1.35-.85 3.8-1.5 5.5-1.5 1.2 0 2.4.15 3.5.5v11.5z" />
                  </svg>
                </div>

                <div className="about-edu-element star-1">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="#FFC107">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                </div>

                <div className="about-edu-element star-2">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="#FFC107">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                </div>

                <div className="about-edu-element puzzle-1">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="#2196F3">
                    <path d="M20.5 11H19V7c0-1.1-.9-2-2-2h-4V3.5C13 2.12 11.88 1 10.5 1S8 2.12 8 3.5V5H4c-1.1 0-1.99.9-1.99 2v3.8H3.5c1.49 0 2.7 1.21 2.7 2.7s-1.21 2.7-2.7 2.7H2V20c0 1.1.9 2 2 2h3.8v-1.5c0-1.49 1.21-2.7 2.7-2.7 1.49 0 2.7 1.21 2.7 2.7V22H17c1.1 0 2-.9 2-2v-4h1.5c1.38 0 2.5-1.12 2.5-2.5S21.88 11 20.5 11z" />
                  </svg>
                </div>

                <div className="about-edu-element puzzle-2">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="#2196F3">
                    <path d="M20.5 11H19V7c0-1.1-.9-2-2-2h-4V3.5C13 2.12 11.88 1 10.5 1S8 2.12 8 3.5V5H4c-1.1 0-1.99.9-1.99 2v3.8H3.5c1.49 0 2.7 1.21 2.7 2.7s-1.21 2.7-2.7 2.7H2V20c0 1.1.9 2 2 2h3.8v-1.5c0-1.49 1.21-2.7 2.7-2.7 1.49 0 2.7 1.21 2.7 2.7V22H17c1.1 0 2-.9 2-2v-4h1.5c1.38 0 2.5-1.12 2.5-2.5S21.88 11 20.5 11z" />
                  </svg>
                </div>

                <div className="about-edu-element pencil-1">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="#F44336">
                    <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Curved Divider Line */}
      <div className="about-curve-divider">
        <svg viewBox="0 0 1200 100" preserveAspectRatio="none">
          <path d="M 0,50 Q 300,20 600,50 T 1200,50"
            stroke="url(#curveGradient)"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            opacity="0.8" />
          <path d="M 0,55 Q 300,25 600,55 T 1200,55"
            stroke="url(#curveGradient)"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            opacity="0.4" />
          <defs>
            <linearGradient id="curveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--primary)" />
              <stop offset="50%" stopColor="var(--secondary)" />
              <stop offset="100%" stopColor="var(--primary)" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Who We Are Section */}
      <div className="who-we-are-section">
        {/* Floating Alphabets Background */}
        <div className="floating-alphabets">
          <div className="alphabet alphabet-a">A</div>
          <div className="alphabet alphabet-b">B</div>
          <div className="alphabet alphabet-c">C</div>
          <div className="alphabet alphabet-d">D</div>
          <div className="alphabet alphabet-e">E</div>
          <div className="alphabet alphabet-f">F</div>
          <div className="alphabet alphabet-g">G</div>
          <div className="alphabet alphabet-h">H</div>
          <div className="alphabet alphabet-i">I</div>
          <div className="alphabet alphabet-j">J</div>
          <div className="alphabet alphabet-k">K</div>
          <div className="alphabet alphabet-l">L</div>
        </div>

        <div className="container">
          <div className="who-we-are-content scroll-reveal">
            <h2 className="who-we-are-title">
              <span className="title-word word-animate">Who </span> <span> </span>
              <span className="title-word word-animate brand-wave"> We Are</span>
            </h2>

            <div className="content-box scroll-reveal scroll-delay-1">
              <p className="content-text">
                Gurukulam Play School and Daycare in Chennai offers a nurturing and vibrant learning environment for children aged 2 to 5 years. With bright, spacious classrooms and a beautiful garden, we provide Play School, Pre-School, and Nursery programs designed to support early childhood development. Our curriculum is broad, balanced, and activity-based, focusing on creative play, early brain development, and experiential learning. We are committed to building children's self-esteem, confidence, and love for learning through care, imagination, and positive guidance. Our highly qualified teachers, including specialists for special needs, ensure that every child receives personal attention and learns at their own pace. At Gurukulam, we believe every child is unique and deserves a safe, joyful, and stimulating environment to grow. Through strong partnerships with parents and the community, we strive to provide holistic, world-class early education that lays a strong foundation for lifelong success.
              </p>
            </div>
          </div>
        </div>

        {/* SVG Wave Ground */}
        <div className="wave-ground">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M0,60 C150,20 350,100 600,60 C850,20 1050,100 1200,60 L1200,120 L0,120 Z"
              fill="url(#waveGradient)" opacity="0.8" />
            <path d="M0,80 C200,40 400,120 600,80 C800,40 1000,120 1200,80 L1200,120 L0,120 Z"
              fill="url(#waveGradient)" opacity="0.6" />
            <defs>
              <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FFE5E5" />
                <stop offset="33%" stopColor="#E5F3FF" />
                <stop offset="66%" stopColor="#FFF5E5" />
                <stop offset="100%" stopColor="#E5FFE5" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* Our Vision Section */}
      <div className="our-vision-section" id="vision-section">
        <div className="container">
          <div className="vision-layout">
            <div className="vision-image scroll-reveal-left">
              <img src="/vission.jpg" alt="Our Vision" />
            </div>
            <div className="vision-content scroll-reveal-right">
              <h2 className="vision-title">
                <span className="word-animate">Our </span> <span> </span>
                <span className="word-animate brand-wave"> Vision</span>
              </h2>
              <p className="vision-description">
                To be a center of excellence in early childhood education by setting the highest standards in quality,
                innovation, and care, while building a progressive and supportive learning community that empowers educators and parents to provide meaningful, accessible, and affordable education for every child.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Our Mission Section */}
      <div className="our-mission-section" id="mission-section">
        <div className="container">
          <div className="mission-layout">
            <div className="mission-content scroll-reveal-left">
              <h2 className="mission-title">
                <span className="word-animate">Our</span><span> </span>
                <span className="word-animate brand-wave"> Mission</span>
              </h2>
              <p className="mission-description">
                Our mission at Gurukulam is to create a safe, nurturing, and stimulating environment where every child can grow with confidence.
                We provide quality early education through play-based learning and personalized attention.Together with parents, we build a strong foundation for lifelong learning and future success.
              </p>
            </div>
            <div className="mission-image scroll-reveal-right">
              <div className="mission-svg-container">
                <img src="/mission.jpeg" alt="Our Mission" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Meet Our Correspondent And Founder Section */}
      <div className="founder-section">
        <div className="container">
          <div className="founder-layout">
            <div className="founder-image scroll-reveal-left">
              <div className="founder-image-container">
                <img src="/ceo.png" alt="Our Founder" className="founder-img" />
                <div className="founder-image-overlay"></div>
              </div>
            </div>
            <div className="founder-content scroll-reveal-right">
              <h2 className="founder-title">
                <span className="title-animate">Meet Our</span>
                <span className="title-animate brand-wave"> Correspondent And Founder</span>
              </h2>
              <p className="founder-description">
                With a vision to transform early childhood education, our founder brings decades of experience in educational leadership and child development. Their passion for creating nurturing learning environments has shaped Gurukulam into the beacon of excellence it is today. Drawing from extensive research and practical experience, our founder has developed innovative teaching methodologies that balance academic rigor with emotional intelligence. Their commitment to holistic child development ensures that every Gurukulam student receives not just quality education, but also the love, care, and guidance needed to flourish. Under their leadership, Gurukulam has become synonymous with excellence in early childhood education, setting new standards for nurturing young minds and preparing them for a lifetime of success.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Class Sessions & Contact Information Section */}
      <div className="class-sessions-section">
        <div className="container">
          <div className="sessions-layout">
            <div className="sessions-content scroll-reveal">
              <div className="unified-info-card">
                <div className="info-section scroll-reveal scroll-delay-1">
                  <div className="info-icon">
                    <svg viewBox="0 0 100 100" className="info-svg">
                      <circle cx="50" cy="50" r="45" fill="#FFE5E5" opacity="0.3" />
                      <rect x="25" y="30" width="50" height="40" fill="#2196F3" rx="5" />
                      <rect x="30" y="35" width="40" height="30" fill="#ffffff" rx="3" />
                      <line x1="35" y1="45" x2="65" y2="45" stroke="#2196F3" strokeWidth="2" />
                      <line x1="35" y1="52" x2="65" y2="52" stroke="#2196F3" strokeWidth="2" />
                      <line x1="35" y1="59" x2="55" y2="59" stroke="#2196F3" strokeWidth="2" />
                      <circle cx="50" cy="20" r="8" fill="#FFC107" />
                    </svg>
                  </div>
                  <div className="info-content">
                    <h3>Class Sessions</h3>
                    <p className="info-detail">Monday - Saturday</p>
                    <p className="info-time">9:00 am - 1:00 pm</p>
                  </div>
                </div>

                <div className="info-divider"></div>

                <div className="info-section scroll-reveal scroll-delay-2">
                  <div className="info-icon">
                    <svg viewBox="0 0 100 100" className="info-svg">
                      <circle cx="50" cy="50" r="45" fill="#E5F3FF" opacity="0.3" />
                      <path d="M50,20 L60,35 L75,35 L62.5,47.5 L67.5,62.5 L50,50 L32.5,62.5 L37.5,47.5 L25,35 L40,35 Z"
                        fill="#FFC107" />
                      <rect x="35" y="65" width="30" height="15" fill="#4CAF50" rx="3" />
                      <line x1="40" y1="72" x2="60" y2="72" stroke="#ffffff" strokeWidth="2" />
                    </svg>
                  </div>
                  <div className="info-content">
                    <h3>Our Location</h3>
                    <p className="info-detail">27, Shakthivel Nagar 2nd Main Road,</p>
                    <p className="info-detail">Puzhal, Chennai - 600066.</p>
                  </div>
                </div>

                <div className="info-divider"></div>

                <div className="info-section scroll-reveal scroll-delay-3">
                  <div className="info-icon">
                    <svg viewBox="0 0 100 100" className="info-svg">
                      <circle cx="50" cy="50" r="45" fill="#FFF5E5" opacity="0.3" />
                      <circle cx="50" cy="35" r="15" fill="#F44336" />
                      <path d="M35,55 Q50,45 65,55 L65,75 Q50,85 35,75 Z" fill="#F44336" />
                      <circle cx="42" cy="35" r="3" fill="#ffffff" />
                      <circle cx="58" cy="35" r="3" fill="#ffffff" />
                      <path d="M42,42 Q50,47 58,42" stroke="#ffffff" strokeWidth="2" fill="none" />
                      <rect x="30" y="80" width="40" height="8" fill="#2196F3" rx="4" />
                    </svg>
                  </div>
                  <div className="info-content">
                    <h3>Phone Number</h3>
                    <p className="info-detail">+91 97908 64346 </p>
                    <p className="info-detail">+91 97908 65916</p>
                  </div>
                </div>

                <div className="info-divider"></div>

                <div className="info-section scroll-reveal scroll-delay-4">
                  <div className="info-icon">
                    <svg viewBox="0 0 100 100" className="info-svg">
                      <circle cx="50" cy="50" r="45" fill="#E5FFE5" opacity="0.3" />
                      <path d="M30,30 L70,30 L70,60 Q50,75 30,60 Z" fill="#4CAF50" />
                      <rect x="35" y="35" width="30" height="20" fill="#ffffff" rx="2" />
                      <circle cx="50" cy="25" r="5" fill="#FFC107" />
                      <circle cx="35" cy="45" r="2" fill="#4CAF50" />
                      <circle cx="50" cy="45" r="2" fill="#4CAF50" />
                      <circle cx="65" cy="45" r="2" fill="#4CAF50" />
                      <path d="M40,65 Q50,70 60,65" stroke="#2196F3" strokeWidth="3" fill="none" />
                    </svg>
                  </div>
                  <div className="info-content">
                    <h3>Email Address</h3>
                    <p className="info-detail">gurukulamin@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
