import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import useScrollReveal from '../hooks/useScrollReveal';
import '../styles/style.css';

export default function Home() {
  const navigate = useNavigate();
  const location = useLocation();
  useScrollReveal(location);
  const [bannerIdx, setBannerIdx] = useState(0);

  const banners = [
    'https://media.istockphoto.com/id/1212894652/photo/preschool-children-learning-toy-blocks-from-teacher.jpg?s=612x612&w=0&k=20&c=YcCwiP5qZBteK4HGW6d3-yNjGaX002afPsPi0no2Eeg=',
    'https://media.istockphoto.com/id/1402700291/photo/group-of-children-coloring-in-art-class-with-the-supervision-of-their-teacher.jpg?s=612x612&w=0&k=20&c=9L2w8oq0h48Mq-0YaVTqD8R1Lyq-rviBaPSfiP4xpfI=',
    'https://media.istockphoto.com/id/1402700291/photo/group-of-children-coloring-in-art-class-with-the-supervision-of-their-teacher.jpg?s=612x612&w=0&k=20&c=9L2w8oq0h48Mq-0YaVTqD8R1Lyq-rviBaPSfiP4xpfI=',
    'https://media.istockphoto.com/id/2226747691/photo/indian-baby-boy-child-playing-with-educational-toys-isolated-against-blue-background-2-3-year.jpg?s=612x612&w=0&k=20&c=wa8RAQyB3iLmND7_u0QGVo6rW-O9i2gzQKgGkOrzsEk=',
  ];

  useEffect(() => {
    const id = setInterval(() => setBannerIdx(i => (i + 1) % banners.length), 8000);
    return () => clearInterval(id);
  }, [banners.length]);

  return (
    <div>
      {/* Universal Background Shapes */}
      <div className="universal-bg">
        {/* 7 Triangles */}
        <div className="uni-triangle-1" />
        <div className="uni-triangle-2" />
        <div className="uni-triangle-3" />
        <div className="uni-triangle-4" />
        <div className="uni-triangle-5" />
        <div className="uni-triangle-6" />
        <div className="uni-triangle-7" />

        {/* 7 Circles */}
        <div className="uni-circle-1" />
        <div className="uni-circle-2" />
        <div className="uni-circle-3" />
        <div className="uni-circle-4" />
        <div className="uni-circle-5" />
        <div className="uni-circle-6" />
        <div className="uni-circle-7" />

        {/* 2 Note Papers */}
        <div className="uni-note-1" />
        <div className="uni-note-2" />

        {/* 4 Stars */}
        <div className="uni-star-1">⭐</div>
        <div className="uni-star-2">⭐</div>
        <div className="uni-star-3">⭐</div>
        <div className="uni-star-4">⭐</div>
      </div>
      {/* Hero Section */}
      <div className="hero">
        <div className="hero-bg">
          <div className="sun">☀️</div>
          <div className="star star-1">⭐</div>
          <div className="star star-2">⭐</div>
          <div className="star star-3">⭐</div>
          <div className="star star-4">⭐</div>
          <div className="star star-5">⭐</div>
          <div className="star star-6">⭐</div>
          <div className="cloud cloud-1" />
          <div className="cloud cloud-2" />
          <div className="cloud cloud-3" />
          <div className="cloud cloud-4" />
          <div className="cloud cloud-5" />
          <div className="cloud cloud-6" />
          <div className="pencil pencil-1">✏️</div>
          <div className="pencil pencil-2">✏️</div>
          <div className="pencil pencil-3">✏️</div>
          <div className="pencil pencil-4">✏️</div>
        </div>
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-heading">
              <span className="hero-line school-name">
                <span className="welcome-part">Welcome To</span>{' '}
                <span className="school-part">Gurukulam</span>
              </span>
              <span className="hero-tagline">
                <span className="tagline-top">Every child carries unique potential —</span>
                <span className="tagline-bottom">it blossoms when the time is right.</span>
              </span>
            </h1>
            <div className="hero-buttons">
              <button className="hero-btn explore" onClick={() => navigate('/curriculum', { state: { scrollTo: 'programs' } })}>Explore Programs</button>
              <button className="hero-btn admissions" onClick={() => navigate('/admissions')}>Admissions Open</button>
            </div>
          </div>
          <div className="hero-image">
            <img src={banners[bannerIdx]} alt="School Banner" />
          </div>
        </div>
      </div>

      {/* Welcome after scroll */}
      <div className="welcome scroll-reveal">
        <div className="welcome-bg">
          <div className="float-shape shape-1 circle" />
          <div className="float-shape shape-2 triangle" />
          <div className="float-shape shape-3 book" />
          <div className="float-shape shape-4 circle" />
          <div className="float-shape shape-5 triangle" />
          <div className="float-shape shape-6 book" />
          <div className="float-shape shape-7 circle" />
          <div className="float-shape shape-8 triangle" />
          <div className="float-shape shape-9 book" />
          <div className="float-shape shape-10 circle" />
          <div className="float-shape shape-11 triangle" />
          <div className="float-shape shape-12 book" />
          <div className="float-shape shape-13 circle" />
          <div className="float-shape shape-14 triangle" />
          <div className="float-shape shape-15 book" />
          <div className="float-shape shape-16 circle" />
          <div className="float-shape shape-17 triangle" />
          <div className="float-shape shape-18 book" />
          <div className="float-shape shape-19 circle" />
          <div className="float-shape shape-20 triangle" />
        </div>
        <h2 className="welcome-title scroll-reveal scroll-delay-1">
          <span className="word-animate">Why</span>
          <span className="word-animate brand-wave"> Gurukulam</span>
          <span className="word-animate brand-wave"> Playschool</span>
          <span className="word-animate"> Is</span>
          <span className="word-animate"> Special</span>
        </h2>
        <p className="welcome-desc scroll-reveal scroll-delay-2">
          <span className="word-reveal">At Gurukulam PlaySchool, we create a nurturing and joyful environment where every child feels safe, valued, and inspired to learn.</span>
          <span className="word-reveal">We believe early childhood lays the foundation for lifelong success, and we make each day meaningful and engaging.</span>
          <span className="word-reveal">Our experienced educators understand every child's unique strengths and guide them to grow confidently at their own pace.</span>
          <span className="word-reveal">Through thoughtfully designed indoor and outdoor activities, we integrate social skills, early literacy, pre-math, and creative exploration.</span>
          <span className="word-reveal">ensuring learning happens naturally and joyfully.</span>
        </p>
      </div>

      {/* USPs */}
      <div className="container usps scroll-reveal scroll-delay-3">
        <div className="usp-bg">
          <div className="float-shape usp-shape-1 circle" />
          <div className="float-shape usp-shape-2 triangle" />
          <div className="float-shape usp-shape-3 book" />
          <div className="float-shape usp-shape-4 circle" />
          <div className="float-shape usp-shape-5 triangle" />
          <div className="float-shape usp-shape-6 book" />
          <div className="float-shape usp-shape-7 circle" />
          <div className="float-shape usp-shape-8 triangle" />
          <div className="float-shape usp-shape-9 book" />
          <div className="float-shape usp-shape-10 circle" />
          <div className="float-shape usp-shape-11 triangle" />
          <div className="float-shape usp-shape-12 book" />
          <div className="float-shape usp-shape-13 circle" />
          <div className="float-shape usp-shape-14 triangle" />
          <div className="float-shape usp-shape-15 book" />
          <div className="float-shape usp-shape-16 circle" />
          <div className="float-shape usp-shape-17 triangle" />
          <div className="float-shape usp-shape-18 book" />
        </div>
        <h2 className="section-title scroll-reveal scroll-delay-4">
          <span className="word-animate">Our</span>
          <span className="word-animate brand-wave"> School</span>
          <span className="word-animate"> USP</span>
        </h2>
        <div className="grid">
          <div className="usp-card usp-0 scroll-reveal scroll-delay-5">
            <div className="usp-icon">🏫</div>
            <h4 className="usp-title">Nurturing Environment</h4>
            <p className="usp-desc">We take immense pride in creating a nurturing, joyful, and stimulating learning environment where every child feels safe, valued, respected, and inspired to explore the world around them.</p>
          </div>

          <div className="usp-card usp-1 scroll-reveal scroll-delay-6">
            <div className="usp-icon">🧩</div>
            <h4 className="usp-title">Play-Based Learning</h4>
            <p className="usp-desc">Engaging, activity-driven learning that encourages curiosity, creativity, and joyful discovery every day.</p>
          </div>

          <div className="usp-card usp-2 scroll-reveal scroll-delay-7">
            <div className="usp-icon">👩‍🏫</div>
            <h4 className="usp-title">Experienced Educators</h4>
            <p className="usp-desc">Our highly experienced and compassionate educators take the time to understand each child's unique strengths, interests, and capabilities, guiding them to grow confidently at their own pace.</p>
          </div>

          <div className="usp-card usp-3 scroll-reveal scroll-delay-8">
            <div className="usp-icon">🎯</div>
            <h4 className="usp-title">Holistic Development</h4>
            <p className="usp-desc">Through thoughtfully designed programs, we integrate social skills, science exploration, pre-math concepts, and early literacy into everyday activities.</p>
          </div>
        </div>
      </div>

      {/* Our Services */}
      <div className="container services-hero scroll-reveal">
        <div className="services-bg">
          <div className="float-shape service-shape-1 circle" />
          <div className="float-shape service-shape-2 triangle" />
          <div className="float-shape service-shape-3 book" />
          <div className="float-shape service-shape-4 circle" />
          <div className="float-shape service-shape-5 triangle" />
          <div className="float-shape service-shape-6 book" />
          <div className="float-shape service-shape-7 circle" />
          <div className="float-shape service-shape-8 triangle" />
          <div className="float-shape service-shape-9 book" />
          <div className="float-shape service-shape-10 circle" />
          <div className="float-shape service-shape-11 triangle" />
          <div className="float-shape service-shape-12 book" />
          <div className="float-shape service-shape-13 circle" />
          <div className="float-shape service-shape-14 triangle" />
          <div className="float-shape service-shape-15 book" />
          <div className="float-shape service-shape-16 circle" />
          <div className="float-shape service-shape-17 triangle" />
          <div className="float-shape service-shape-18 book" />
          <div className="float-shape service-shape-19 circle" />
          <div className="float-shape service-shape-20 triangle" />
        </div>
        <h2 className="section-title scroll-reveal scroll-delay-1">
          <span className="word-animate">Our</span>
          <span className="word-animate brand-wave">Services</span>
        </h2>
        <div className="services-layout">
          <div className="svc-col left">
            <div className="svc-item scroll-reveal scroll-delay-2">
              <div className="svc-icon">
                <img src="/Montessori.png" alt="Montessori Environment" style={{ width: '80px', height: '80px', borderRadius: '12px', objectFit: 'cover' }} />
              </div>
              <div className="svc-content">
                <h4 className="svc-title">Montessori Environment</h4>
                <span className="svc-underline" />
                <p className="svc-desc">Stimulating learning experiences tailored to each child's learning style to help them reach their full potential.</p>
              </div>
            </div>

            <div className="svc-item scroll-reveal scroll-delay-3">
              <div className="svc-icon">
                <img src="/health.png" alt="Health & Hygiene" style={{ width: '80px', height: '80px', borderRadius: '12px', objectFit: 'cover' }} />
              </div>
              <div className="svc-content">
                <h4 className="svc-title">Health & Hygiene</h4>
                <span className="svc-underline" />
                <p className="svc-desc">Strict hygiene standards, clean environment, and sanitary protocols for children's wellbeing.</p>
              </div>
            </div>

            <div className="svc-item scroll-reveal scroll-delay-4">
              <div className="svc-icon">
                <img src="/safty.png" alt="Safety & Security" style={{ width: '80px', height: '80px', borderRadius: '12px', objectFit: 'cover' }} />
              </div>
              <div className="svc-content">
                <h4 className="svc-title">Safety & Security</h4>
                <span className="svc-underline" />
                <p className="svc-desc">24x7 CCTV in centers, secure access, RFID options, and robust safety procedures.</p>
              </div>
            </div>
          </div>

          <div className="svc-center scroll-reveal scroll-delay-5">
            <img src="/Service.png" alt="Kids Learning" />
          </div>

          <div className="svc-col right">
            <div className="svc-item scroll-reveal scroll-delay-6">
              <div className="svc-icon">
                <img src="/playgroup.png" alt="Play Group" style={{ width: '80px', height: '80px', borderRadius: '12px', objectFit: 'cover' }} />
              </div>
              <div className="svc-content">
                <h4 className="svc-title">Play Group</h4>
                <span className="svc-underline" />
                <p className="svc-desc">We focus on nurturing curiosity, creativity, and early learning through fun-filled activities. (Age: 1.5 - 3 yrs)</p>
              </div>
            </div>

            <div className="svc-item scroll-reveal scroll-delay-7">
              <div className="svc-icon">
                <img src="/kindergarden.png" alt="Kindergarten" style={{ width: '80px', height: '80px', borderRadius: '12px', objectFit: 'cover' }} />
              </div>
              <div className="svc-content">
                <h4 className="svc-title">Kindergarten</h4>
                <span className="svc-underline" />
                <p className="svc-desc">We foster confidence, creativity, and essential skills through engaging, age-appropriate activities. (Age: 3 - 4 yrs)</p>
              </div>
            </div>

            <div className="svc-item scroll-reveal scroll-delay-8">
              <div className="svc-icon">
                <img src="/daycare.png" alt="Day Care" style={{ width: '80px', height: '80px', borderRadius: '12px', objectFit: 'cover' }} />
              </div>
              <div className="svc-content">
                <h4 className="svc-title">Day Care</h4>
                <span className="svc-underline" />
                <p className="svc-desc">Our Day Care provides a safe, nurturing environment where children feel at home while parents are at work.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery Overview */}
      <div className="container gallery-section scroll-reveal">
        <h2 className="section-title scroll-reveal scroll-delay-1">
          <span className="word-animate">Gallery</span>
          <span className="word-animate brand-wave">Overview</span>
        </h2>
        <div className="gallery-grid">
          <div className="gallery-item scroll-reveal scroll-delay-2">
            <img src="https://media.istockphoto.com/id/2192763858/photo/indian-little-siblings-showing-their-painted-palms-smiling-cheerfully-during-fun-creative.webp?a=1&b=1&s=612x612&w=0&k=20&c=AKioKCsrO4SwE9920ShPsGPXJWuj4GB5e0tyROmEu0c=" alt="Classroom Activities" />
          </div>
          <div className="gallery-item scroll-reveal scroll-delay-3">
            <img src="https://media.istockphoto.com/id/1151203545/photo/little-driver.jpg?s=612x612&w=0&k=20&c=WPYK762vjEMLRv1m1n-HvRfvIviSM9m4o_gR45QkNZo=" alt="Outdoor Play" />
          </div>
          <div className="gallery-item scroll-reveal scroll-delay-4">
            <img src="https://media.istockphoto.com/id/1151224308/photo/teachers-with-children-learning-at-preschool.jpg?s=612x612&w=0&k=20&c=8DTKc4VYvTuPddcrgoCYBH9hjKQdV5qzkgg0nOEhuoo=" />
          </div>
          <div className="gallery-item scroll-reveal scroll-delay-5">
            <img src="https://media.istockphoto.com/id/1390435623/photo/an-indian-baby-boy-engaged-with-a-bead-puzzle-toy-developmental-activity-milestone-concept.jpg?s=612x612&w=0&k=20&c=FEa4YHxdJZlZWxwI444c4V-n_xp2DzEspq-uM3P-KEQ=" alt="Story Time" />
          </div>
          <div className="gallery-item scroll-reveal scroll-delay-6">
            <img src="https://media.istockphoto.com/id/1458807880/photo/learning-through-play.jpg?s=612x612&w=0&k=20&c=W6mHfbgZXfGF4UbYn3FqP4BN_347dLD5Q9RvB6Yx1SQ=" alt="Music & Dance" />
          </div>
          <div className="gallery-item scroll-reveal scroll-delay-7">
            <img src="https://media.istockphoto.com/id/1151191813/photo/teacher-with-preschool-students-riding-rocking-horse.jpg?s=612x612&w=0&k=20&c=BRXuAbN-wN24dwFPXJgj2NQJeYZVNUJyfsxMC6AV75k=" alt="Science Fun" />
          </div>
          <div className="gallery-item scroll-reveal scroll-delay-8">
            <img src="https://media.istockphoto.com/id/2248555940/photo/children-have-fun-playing-on-the-slides-during-indoor-playtime.jpg?s=612x612&w=0&k=20&c=a_HGZlET4e9rbH4GFDlJFoz2V0arcREJGMEeQlJTDag=" alt="Sports Activities" />
          </div>
          <div className="gallery-item scroll-reveal scroll-delay-9">
            <img src="https://media.istockphoto.com/id/1151191167/photo/little-boy-learning-at-preschool.jpg?s=612x612&w=0&k=20&c=KVxqdQAhijGZJDaMYKYxiCNhYQbmTpbkpyXuFo8e9PU=" alt="Birthday Celebrations" />
          </div>
          <div className="gallery-item scroll-reveal scroll-delay-10">
            <img src="https://media.istockphoto.com/id/2243935434/photo/toddler-expressing-agreement-or-positivity-with-ok-letter-mats.jpg?s=612x612&w=0&k=20&c=oy0T66ZyxzU_s7u2qVr9d-NV7V-EAtXvWYgI2j6iDS8=" alt="Learning Centers" />
          </div>
          <div className="gallery-item scroll-reveal scroll-delay-11">
            <img src="https://media.istockphoto.com/id/2217949829/photo/indian-preschool-child-having-fun-with-toys-during-indoor-play.jpg?s=612x612&w=0&k=20&c=ZScDftOCeVCWDl4B067yUHAymQGD7xe6fYzJRL3FWRg=" alt="Field Trips" />
          </div>
          <div className="gallery-item scroll-reveal scroll-delay-12">
            <img src="https://media.istockphoto.com/id/2243935434/photo/toddler-expressing-agreement-or-positivity-with-ok-letter-mats.jpg?s=612x612&w=0&k=20&c=oy0T66ZyxzU_s7u2qVr9d-NV7V-EAtXvWYgI2j6iDS8=" alt="Nutrition Time" />
          </div>
          <div className="gallery-item scroll-reveal scroll-delay-13">
            <img src="https://media.istockphoto.com/id/2219263195/photo/fun-playtime-for-children-at-indoor-activity-center.jpg?s=2048x2048&w=is&k=20&c=TkKuOQwD56_9hdqSdokqLpwPS_7aznFr6SMSEfDSajI=" alt="Creative Play" />
          </div>
        </div>
      </div>
    </div>
  );
}