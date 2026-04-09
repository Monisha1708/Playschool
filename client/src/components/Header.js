import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import '../styles/style.css';

export default function Header() {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Hide navbar when scrolling down
        setIsVisible(false);
      } else if (currentScrollY < lastScrollY) {
        // Show navbar when scrolling up
        setIsVisible(true);
      } else if (currentScrollY <= 100) {
        // Always show at the top
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollY]);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.classList.add('no-scroll');
    } else {
      document.body.classList.remove('no-scroll');
    }
    return () => document.body.classList.remove('no-scroll');
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className={`header ${isVisible ? 'header-visible' : 'header-hidden'}`}>
      <div className="container navbar">
        <div className="brand">
          <img src="/logo.png" alt="Gurukulam Logo" />
          <span className="name">Gurukulam</span>
        </div>

        {/* Hamburger Menu Button - Mobile Only */}
        <button
          className={`mobile-menu-toggle ${isMobileMenuOpen ? 'active' : ''}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Desktop Navigation */}
        <nav className="navlinks desktop-nav">
          <NavLink to="/" end className="nav-link">Home</NavLink>
          <NavLink to="/about" className="nav-link">About</NavLink>
          <NavLink to="/curriculum" className="nav-link">Curriculum</NavLink>
          <NavLink to="/faculties" className="nav-link">Faculties</NavLink>
          <NavLink to="/gallery" className="nav-link">Gallery</NavLink>
          <NavLink to="/parents-corner" className="nav-link">Parents Corner</NavLink>
          <NavLink to="/admissions" className="nav-link">Admissions</NavLink>
          <NavLink to="/contact" className="nav-link">Contact</NavLink>
        </nav>

        {/* Mobile Navigation - Hamburger Menu */}
        <nav className={`mobile-nav ${isMobileMenuOpen ? 'mobile-nav-open' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>
          <div className="mobile-nav-inner" onClick={(e) => e.stopPropagation()}>
            <NavLink to="/" end className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Home</NavLink>
            <NavLink to="/about" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>About</NavLink>
            <NavLink to="/curriculum" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Curriculum</NavLink>
            <NavLink to="/faculties" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Faculties</NavLink>
            <NavLink to="/gallery" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Gallery</NavLink>
            <NavLink to="/parents-corner" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Parents Corner</NavLink>
            <NavLink to="/admissions" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Admissions</NavLink>
            <NavLink to="/contact" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Contact</NavLink>
          </div>
        </nav>
      </div>
    </header>
  );
}
