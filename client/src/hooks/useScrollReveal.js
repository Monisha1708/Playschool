import { useEffect } from 'react';

/**
 * Custom hook to handle scroll reveal animations across all pages.
 * Centered logic for .scroll-reveal, .word-animate, and counters.
 */
const useScrollReveal = (location) => {
  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      
      // Standard scroll reveal elements
      const reveals = document.querySelectorAll('.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .scroll-reveal-scale, .usp-card');
      reveals.forEach(element => {
        const rect = element.getBoundingClientRect();
        // Reveal earlier for a smoother feel (50px instead of 150px)
        const threshold = 50;
        
        if (rect.top < windowHeight - threshold) {
          element.classList.add('active');
        }
      });

      // Word animations
      const wordElements = document.querySelectorAll('.word-animate, .title-animate, .title-word');
      wordElements.forEach((element, index) => {
        const rect = element.getBoundingClientRect();
        if (rect.top < windowHeight - 50) {
          // Use a small staggered delay if not already animated
          if (!element.classList.contains('animate')) {
            setTimeout(() => {
              element.classList.add('animate');
            }, (index % 10) * 80);
          }
        }
      });

      // Character-by-character reveals if any
      const wordReveals = document.querySelectorAll('.word-reveal');
      wordReveals.forEach((element) => {
        const rect = element.getBoundingClientRect();
        if (rect.top < windowHeight - 50) {
          element.classList.add('revealed');
        }
      });

      // Statistic counters
      const counters = document.querySelectorAll('.stat-number, .activity-number');
      counters.forEach(counter => {
        const rect = counter.getBoundingClientRect();
        if (rect.top < windowHeight - 50 && !counter.classList.contains('counted')) {
          counter.classList.add('counted');
          animateCounter(counter);
        }
      });
    };

    const animateCounter = (element) => {
      const targetStr = element.getAttribute('data-target');
      if (!targetStr) return;
      
      const target = parseInt(targetStr);
      const duration = 2000;
      const startTime = performance.now();

      const updateCounter = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Ease out quad
        const easedProgress = progress * (2 - progress);
        const current = Math.floor(easedProgress * target);
        
        element.textContent = current.toLocaleString();

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          element.textContent = target.toLocaleString();
        }
      };

      requestAnimationFrame(updateCounter);
    };

    // Initial check with a shorter delay
    const initialTimeout = setTimeout(() => {
      handleScroll();
    }, 100);

    // Listen for scroll
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Clean up
    return () => {
      clearTimeout(initialTimeout);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [location]); // Re-run when route changes
};

export default useScrollReveal;
