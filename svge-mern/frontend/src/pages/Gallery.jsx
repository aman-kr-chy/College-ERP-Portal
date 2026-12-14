import React, { useState } from 'react';
import './Gallery.css';
import TopBar from '../components/TopBar';
import LogoHeader from '../components/LogoHeader';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const galleryCategories = ["All", "Campus", "Events", "Lab", "Convocation", "Image Download"];

const galleryImages = [
  { id: 20, category: "Image Download", src: "/poster1.webp", alt: "BIHMS Poster 1", downloadable: true },
  { id: 21, category: "Image Download", src: "/poster2.webp", alt: "BIHMS Poster 2", downloadable: true },
  { id: 18, category: "Events", src: "/eventimage1.webp", alt: "BIHMS Event 1" },
  { id: 19, category: "Events", src: "/eventimage2.webp", alt: "BIHMS Event 2" },
  { id: 1, category: "Campus", src: "/c1.webp", alt: "BIHMS Campus" },
  { id: 2, category: "Lab", src: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", alt: "Medical Lab" },
  { id: 3, category: "Events", src: "/c2.webp", alt: "BIHMS Event" },
  { id: 4, category: "Convocation", src: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", alt: "Graduation Day" },
  { id: 5, category: "Lab", src: "https://images.unsplash.com/photo-1579154204601-01588f351e67?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", alt: "Research Laboratory" },
  { id: 6, category: "Campus", src: "/c3.webp", alt: "BIHMS Campus Facilities" },
  { id: 7, category: "Events", src: "/c4.webp", alt: "BIHMS Medical Seminar" },
  { id: 8, category: "Campus", src: "https://images.unsplash.com/photo-1519452285866-da64fb41762c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", alt: "College Building" },
  { id: 9, category: "Convocation", src: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", alt: "Students Graduating" },
  { id: 10, category: "Events", src: "/c5.webp", alt: "BIHMS Event Photo" },
  { id: 11, category: "Events", src: "/c6.webp", alt: "BIHMS Event Celebration" },
  { id: 12, category: "Events", src: "/c7.webp", alt: "BIHMS Event Memory" },
  { id: 13, category: "Events", src: "/c8.webp", alt: "BIHMS Event Highlight" },
  { id: 14, category: "Campus", src: "/g5.webp", alt: "BIHMS Campus" },
  { id: 15, category: "Campus", src: "/g3.webp", alt: "BIHMS Campus" },
  { id: 16, category: "Campus", src: "/g1.webp", alt: "BIHMS Campus" },
  { id: 17, category: "Campus", src: "/g2.webp", alt: "BIHMS Campus" },
  { id: 22, category: "Events", src: "/E1.jpeg", alt: "BIHMS Event 1" },
  { id: 23, category: "Events", src: "/E2.jpeg", alt: "BIHMS Event 2" },
  { id: 24, category: "Events", src: "/E3.jpeg", alt: "BIHMS Event 3" },
  { id: 25, category: "Events", src: "/E4.jpeg", alt: "BIHMS Event 4" },
  { id: 26, category: "Events", src: "/E5.jpeg", alt: "BIHMS Event 5" },
  { id: 27, category: "Events", src: "/E6.jpeg", alt: "BIHMS Event 6" }
];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredImages = activeCategory === "All" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory);

  return (
    <>
      <TopBar />
      <LogoHeader />
      <Navbar />
      <div className="gallery-page fade-in">
        <div className="gallery-header">
        <div className="container">
          <h1>Our Gallery</h1>
          <p>Glimpses of life, learning, and achievements at BIHMS.</p>
        </div>
      </div>

      <div className="container section-padding">
        {/* Filter Buttons */}
        <div className="gallery-filters">
          {galleryCategories.map((category) => (
            <button
              key={category}
              className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <div className="gallery-grid">
          {filteredImages.map((image) => (
            <div key={image.id} className="gallery-item fade-in">
              <div className="gallery-img-wrapper">
                <img src={image.src} alt={image.alt} loading="lazy" />
                <div className="gallery-overlay">
                  <span className="gallery-category-badge">{image.category}</span>
                  {image.downloadable && (
                    <a href={image.src} download className="gallery-download-btn">
                      Download
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Gallery;
