import React from 'react';
import { FaInstagram, FaTwitter, FaFacebook, FaYoutube, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer style={{
      background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
      color: 'white',
      padding: '3rem 0 1rem 0'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '2rem',
          marginBottom: '2rem'
        }}>
          <div>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>
              Lakshay Sen
            </h3>
            <p style={{ lineHeight: '1.6', opacity: 0.9 }}>
              Inspiring the next generation of badminton players through dedication and excellence.
            </p>
          </div>
          
          <div>
            <h3 style={{ marginBottom: '1rem' }}>Quick Links</h3>
            <ul style={{ listStyle: 'none' }}>
              {['Home', 'About', 'Achievements', 'Gallery'].map(item => (
                <li key={item} style={{ marginBottom: '0.5rem' }}>
                  <a href={`#${item.toLowerCase()}`} style={{
                    color: 'white',
                    textDecoration: 'none',
                    opacity: 0.9,
                    transition: 'opacity 0.3s ease'
                  }}
                  onMouseEnter={(e) => e.target.style.opacity = '1'}
                  onMouseLeave={(e) => e.target.style.opacity = '0.9'}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 style={{ marginBottom: '1rem' }}>Follow Me</h3>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a href="#" style={{ color: 'white', fontSize: '1.5rem' }}>
                <FaInstagram />
              </a>
              <a href="#" style={{ color: 'white', fontSize: '1.5rem' }}>
                <FaTwitter />
              </a>
              <a href="#" style={{ color: 'white', fontSize: '1.5rem' }}>
                <FaFacebook />
              </a>
              <a href="#" style={{ color: 'white', fontSize: '1.5rem' }}>
                <FaYoutube />
              </a>
            </div>
          </div>
          
          <div>
            <h3 style={{ marginBottom: '1rem' }}>Contact</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FaEnvelope />
              <span>lakshay.sen@badminton.com</span>
            </div>
          </div>
        </div>
        
        <div style={{
          textAlign: 'center',
          paddingTop: '2rem',
          borderTop: '1px solid rgba(255,255,255,0.2)',
          opacity: 0.8
        }}>
          <p>&copy; 2024 Lakshay Sen Portfolio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;