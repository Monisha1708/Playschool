import React, { useEffect, useState } from 'react';
import { getPublicGallery, getGalleryCategories } from '../services/api';
import '../styles/style.css';

export default function Gallery() {
  const [images, setImages] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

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
    loadGallery();
    loadCategories();
  }, [selectedCategory]);

  async function loadGallery() {
    setLoading(true);
    try {
      const data = await getPublicGallery(selectedCategory);
      setImages(data);
    } catch (err) {
      setError(err?.message || 'Failed to load gallery');
    } finally {
      setLoading(false);
    }
  }

  async function loadCategories() {
    try {
      const data = await getGalleryCategories();
      setCategories(data);
    } catch (err) {
      console.error('Failed to load categories:', err);
    }
  }

  // Fallback images for when no images are available
  const fallbackImages = [
    '/01.jpeg',
    '/02.jpeg',
    '/03.jpeg',
    '/04.jpeg',
    '/05.jpeg',
    '/06.jpeg',
    '/07.jpeg',
    '/08.jpeg',
    '/09.jpeg',
    '/10.jpeg'
  ];

  const displayImages = images.length > 0 ? images : fallbackImages.map((src, idx) => ({
    image: src,
    title: `Gallery Photo ${idx + 1}`
  }));

  return (
    <div className="gallery-page">
      <div className="container">
        <div className="section-header scroll-reveal">
          <h2 className="section-title">Gallery</h2>
          <p className="section-description">
            Moments from our classrooms, play areas, and school events – captured in a smooth, immersive gallery.
          </p>
        </div>

        {/* Category Filter */}
        {categories.length > 0 && (
          <div className="mb-6 scroll-reveal">
            <div className="flex flex-wrap gap-2 justify-center">
              <button
                onClick={() => setSelectedCategory('')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${selectedCategory === ''
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
              >
                All
              </button>
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${selectedCategory === cat
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Loading and Error States */}
        {loading && (
          <div className="text-center py-12 scroll-reveal">
            <div className="text-gray-500">Loading gallery...</div>
          </div>
        )}

        {error && (
          <div className="text-center py-12 scroll-reveal">
            <div className="text-red-500 mb-4">{error}</div>
            <button
              onClick={loadGallery}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Gallery Grid */}
        {!loading && !error && (
          <div className="gallery-masonry scroll-reveal">
            {displayImages.map((item, idx) => (
              <div key={idx} className="gallery-masonry-item">
                <img
                  src={item.image?.startsWith('http') || item.image?.startsWith('/') ? item.image : `http://localhost:5000${item.image}`}
                  alt={`Gallery photo ${idx + 1}`}
                />
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && images.length === 0 && (
          <div className="text-center py-12 scroll-reveal">
            <div className="text-gray-500 mb-4">
              No images found in this category.
            </div>
            {selectedCategory && (
              <button
                onClick={() => setSelectedCategory('')}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                View All Images
              </button>
            )}
          </div>
        )}
      </div>

      {/* Full-width horizontal strip below - only show if we have enough images */}
      {!loading && !error && displayImages.length > 6 && (
        <div className="gallery-strip-wrapper scroll-reveal">
          <div className="gallery-strip">
            {displayImages.slice(0, 6).map((item, idx) => (
              <div key={idx} className="gallery-strip-item">
                <img
                  src={item.image?.startsWith('http') || item.image?.startsWith('/') ? item.image : `http://localhost:5000${item.image}`}
                  alt={`School moment ${idx + 1}`}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
