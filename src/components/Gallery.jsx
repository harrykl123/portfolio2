import React, { useState } from 'react';
import { FaTimes, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const images = [
    {
      url: "https://img-s-msn-com.akamaized.net/tenant/amp/entityid/AA1XHkOC.img?w=2046&h=1280&m=4&q=60",
      title: "Action Shot 1",
      description: "Powerful smash during Indonesia Masters"
    },
    {
      url: "https://resize.indiatvnews.com/en/resize/newbucket/1200_-/2022/03/lakshyasen-1-1647951732.jpg",
      title: "Victory Moment",
      description: "Celebrating title win"
    },
    {
      url: "https://th.bing.com/th/id/OIP.mviwCXZvlCBywNpUQZ5FDwHaDt?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
      title: "Training Session",
      description: "Intense practice session"
    },
    {
      url: "https://images.bhaskarassets.com/web2images/1884/2025/11/23/untitled-design-2025-11-23t125729119_1763882814.png",
      title: "Tournament Victory",
      description: "Lifting the trophy"
    },
    {
      url: "https://theenglishpost.com/wp-content/uploads/2022/08/Lakshya-Sen-1.jpg",
      title: "Portrait",
      description: "Professional photoshoot"
    },
    {
      url: "https://images.news18.com/ibnlive/uploads/2026/04/Lakshya-Sen-and-Viktor-Axelsen-at-the-2024-Paris-Olympics-2026-04-31549be7fba45f261429fe91c91e7cae-1200x800.jpg?impolicy=website&width=377&height=251",
      title: "National Pride",
      description: "Representing India"
    }
  ];

  const openLightbox = (index) => {
    setCurrentIndex(index);
    setSelectedImage(true);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <section id="gallery" className="section" style={{
      background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)'
    }}>
      <div className="container">
        <h2 className="section-title">📸 Moments Gallery</h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '2rem',
          marginTop: '2rem'
        }}>
          {images.map((image, index) => (
            <div
              key={index}
              style={{
                background: 'rgba(255,255,255,0.95)',
                borderRadius: '15px',
                overflow: 'hidden',
                transition: 'all 0.3s ease',
                cursor: 'pointer',
                animation: `fadeInUp ${0.2 + index * 0.1}s ease`
              }}
              onClick={() => openLightbox(index)}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div style={{
                height: '250px',
                overflow: 'hidden'
              }}>
                <img
                  src={image.url}
                  alt={image.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.3s ease'
                  }}
                />
              </div>
              <div style={{ padding: '1rem' }}>
                <h3 style={{ color: '#333', marginBottom: '0.5rem' }}>{image.title}</h3>
                <p style={{ color: '#666' }}>{image.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.95)',
          zIndex: 2000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          animation: 'fadeInUp 0.3s ease'
        }} onClick={closeLightbox}>
          <div style={{
            position: 'relative',
            maxWidth: '90%',
            maxHeight: '90%'
          }} onClick={(e) => e.stopPropagation()}>
            <img
              src={images[currentIndex].url}
              alt={images[currentIndex].title}
              style={{
                maxWidth: '100%',
                maxHeight: '90vh',
                objectFit: 'contain'
              }}
            />
            
            <button
              onClick={closeLightbox}
              style={{
                position: 'absolute',
                top: '-40px',
                right: '-40px',
                background: 'none',
                border: 'none',
                color: 'white',
                fontSize: '2rem',
                cursor: 'pointer'
              }}
            >
              <FaTimes />
            </button>
            
            <button
              onClick={prevImage}
              style={{
                position: 'absolute',
                left: '-60px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'rgba(255,255,255,0.3)',
                border: 'none',
                color: 'white',
                fontSize: '2rem',
                padding: '1rem',
                borderRadius: '50%',
                cursor: 'pointer'
              }}
            >
              <FaChevronLeft />
            </button>
            
            <button
              onClick={nextImage}
              style={{
                position: 'absolute',
                right: '-60px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'rgba(255,255,255,0.3)',
                border: 'none',
                color: 'white',
                fontSize: '2rem',
                padding: '1rem',
                borderRadius: '50%',
                cursor: 'pointer'
              }}
            >
              <FaChevronRight />
            </button>
            
            <div style={{
              position: 'absolute',
              bottom: '-50px',
              left: 0,
              right: 0,
              textAlign: 'center',
              color: 'white'
            }}>
              <h3>{images[currentIndex].title}</h3>
              <p>{images[currentIndex].description}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;