import React, { useEffect, useState } from 'react';
import '../styles/style.css';
import { getPublicFaculties } from '../services/api';

export default function Faculties() {
  const [adminFaculties, setAdminFaculties] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      const elements = document.querySelectorAll(
        '.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right'
      );
      const windowHeight = window.innerHeight;

      elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        const visibleOffset = 150;

        if (rect.top < windowHeight - visibleOffset) {
          el.classList.add('active');
        } else {
          el.classList.remove('active');
        }
      });
    };

    // run once on mount in case some elements are already in view
    setTimeout(handleScroll, 150);

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const data = await getPublicFaculties();
        if (!mounted) return;
        if (Array.isArray(data) && data.length > 0) {
          const mapped = data.map(f => ({
            name: f.name,
            role: f.position,
            exp: `${f.experience || 0}+ years experience`,
            image: f.image ? `http://localhost:5000${f.image}` : null,
            description: f.bio || '',
            qualification: f.qualification || ''
          }));
          setAdminFaculties(mapped);
        }
      } catch {
        // keep defaults
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  // Default faculties used when admin has not configured a custom list
  const defaultFaculties = [
    {
      name: 'Ms. Asha',
      role: 'Class Teacher – Play School',
      exp: '6+ years experience',
      image: '04.png',
      description:
        'Specialises in early childhood development, creating warm and engaging classrooms where children feel safe and curious.',
      qualification: 'B.Ed in Early Childhood Education'
    },
    {
      name: 'Mr. Ravi',
      role: 'Activity & Sports Coach',
      exp: '4+ years experience',
      image: '01.jpg',
      description:
        'Leads physical education, outdoor games, and gross-motor activities that build confidence, teamwork, and coordination.',
      qualification: 'Diploma in Physical Education'
    },
    {
      name: 'Ms. Neha',
      role: 'Music & Movement Mentor',
      exp: '5+ years experience',
      image: 'https://picsum.photos/seed/faculty3/400/400',
      description:
        'Introduces children to rhythm, songs, and creative movement, helping them express themselves freely and joyfully.',
      qualification: 'Trained in Western & Classical Music'
    },
    {
      name: 'Ms. Priya',
      role: 'Pre-KG Teacher',
      exp: '3+ years experience',
      image: 'https://picsum.photos/seed/faculty4/400/400',
      description:
        'Focuses on language development, fine-motor skills, and social-emotional learning through stories and hands-on activities.',
      qualification: 'B.A., Montessori Training'
    },
    {
      name: 'Ms. Kavya',
      role: 'Kindergarten Facilitator',
      exp: '7+ years experience',
      image: 'https://picsum.photos/seed/faculty5/400/400',
      description:
        'Builds strong foundations in early literacy and numeracy while keeping learning playful and project-based.',
      qualification: 'M.A. (Education), KinderGarten Training'
    },
    {
      name: 'Ms. Deepa',
      role: 'Parent Engagement & Counsellor',
      exp: '8+ years experience',
      image: 'founder.jpg',
      description:
        'Works closely with parents to understand each child’s needs and supports smooth transitions between home and school.',
      qualification: 'M.Sc. Psychology, Child Counselling'
    }
  ];

  useEffect(() => {}, []);

  const allFaculties = adminFaculties && adminFaculties.length > 0
    ? adminFaculties
    : defaultFaculties;

  return (
    <div className="faculties-page">
      <div className="faculties-section">
        <div className="container">
          <div className="section-header scroll-reveal">
            <h2 className="section-title">
              <span className="word-animate">Our </span>
              <span className="word-animate brand-wave"> Faculties</span>
            </h2>
            <p className="section-description">
              Dedicated, caring educators who bring learning to life through play,
              creativity, and personal attention.
            </p>
          </div>

          <div className="faculties-zigzag">
            {allFaculties.map((f, index) => (
              <div
                key={f.name}
                className={`faculty-row ${index % 2 === 1 ? 'reverse' : ''} ${index % 2 === 0 ? 'scroll-reveal-left' : 'scroll-reveal-right'
                  }`}
              >
                <div className="faculty-image">
                  {(f.imageData || f.image) ? (
                    <img src={f.imageData || f.image} alt={f.name} />
                  ) : (
                    <div className="faculty-placeholder">
                      <div className="faculty-avatar">
                        {f.name ? f.name.charAt(0).toUpperCase() : '?'}
                      </div>
                    </div>
                  )}
                </div>
                <div className="faculty-content">
                  <h3 className="faculty-name">{f.name}</h3>
                  <p className="faculty-role">{f.role}</p>
                  <p className="faculty-description">{f.description}</p>
                  <div className="faculty-meta">
                    <span className="faculty-exp">{f.exp}</span>
                    <span className="faculty-qual">{f.qualification}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}