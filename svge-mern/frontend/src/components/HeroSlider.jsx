import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './HeroSlider.css';

const slides = [
  {
    id: 3,
    isImageOnly: true,
    image: '/Management.webp'
  },
  {
    id: 5,
    isImageOnly: true,
    image: '/2.webp',
    bgPosition: 'top center'
  },
  {
    id: 6,
    isImageOnly: true,
    image: '/Nursing.webp',
    bgSize: '100% 100%'
  },
  {
    id: 7,
    isImageOnly: true,
    image: '/3.webp',
    bgSize: '100% 100%'
  },
  {
    id: 8,
    isImageOnly: true,
    image: '/slider4.webp',
    bgSize: '100% 100%'
  }
];

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  // Every slide sets a CSS background, and the browser fetches all of them as
  // soon as they enter the render tree. Tracking which slides have been reached
  // keeps the initial page load to one image instead of the whole deck.
  const [loadedSlides, setLoadedSlides] = useState(() => new Set([0]));

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  // Warm the next slide so advancing never shows an empty frame.
  useEffect(() => {
    setLoadedSlides((prev) => {
      const next = (currentSlide + 1) % slides.length;
      if (prev.has(currentSlide) && prev.has(next)) return prev;
      const updated = new Set(prev);
      updated.add(currentSlide);
      updated.add(next);
      return updated;
    });
  }, [currentSlide]);

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(timer);
  }, [currentSlide]);

  return (
    <div className="hero-slider">
      {slides.map((slide, index) => (
        <div 
          key={slide.id} 
          className={`slide ${index === currentSlide ? 'active' : ''}`}
          style={{
            backgroundImage: loadedSlides.has(index) ? `url(${slide.image})` : 'none',
            backgroundPosition: slide.bgPosition || 'center',
            backgroundSize: slide.bgSize || 'cover',
            backgroundRepeat: 'no-repeat'
          }}
        >
          <div className="slide-overlay" style={{ display: slide.isImageOnly ? 'none' : 'block' }}></div>
          
          {slide.isImageOnly ? null : slide.isSplit ? (
            <div className="container slide-content split-content fade-in">
              <div className="split-side left-side">
                <h2 className="slide-title bordered-title">{slide.left.title}</h2>
                <div className="slide-pills">
                  {slide.left.pills.map((pill, idx) => (
                    <span key={idx} className="pill-item">{pill}</span>
                  ))}
                </div>
              </div>
              <div className="split-side right-side">
                <h2 className="slide-title bordered-title">{slide.right.title}</h2>
                <div className="slide-pills">
                  {slide.right.pills.map((pill, idx) => (
                    <span key={idx} className="pill-item">{pill}</span>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="container slide-content centered-content">
              <h2 className="slide-title bordered-title fade-in" style={slide.titleStyle || {}}>{slide.title}</h2>
              <div className="slide-pills fade-in">
                {slide.pills.map((pill, idx) => (
                  <span key={idx} className="pill-item" style={slide.pillStyle || {}}>{pill}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}
      
      <button className="slider-btn prev" onClick={prevSlide}>
        <ChevronLeft size={24} />
      </button>
      <button className="slider-btn next" onClick={nextSlide}>
        <ChevronRight size={24} />
      </button>

      <div className="slider-dots">
        {slides.map((_, index) => (
          <span 
            key={index} 
            className={`dot ${index === currentSlide ? 'active' : ''}`}
            onClick={() => setCurrentSlide(index)}
          ></span>
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
