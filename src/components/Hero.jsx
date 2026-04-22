import React from 'react';
import { FaArrowDown } from 'react-icons/fa';
import { GiShuttlecock } from 'react-icons/gi';

const Hero = () => {
  return (
    <section id="home" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      position: 'relative',
      overflow: 'hidden',
      paddingTop: '80px'
    }}>
      {/* Animated Background */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        zIndex: -2
      }}></div>
      
      {/* Animated circles */}
      <div style={{
        position: 'absolute',
        width: '300px',
        height: '300px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,107,107,0.3), transparent)',
        top: '10%',
        right: '5%',
        animation: 'float 6s ease-in-out infinite'
      }}></div>
      
      <div style={{
        position: 'absolute',
        width: '200px',
        height: '200px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(78,205,196,0.3), transparent)',
        bottom: '10%',
        left: '5%',
        animation: 'float 8s ease-in-out infinite'
      }}></div>

      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '4rem',
          alignItems: 'center'
        }} className="hero-grid">
          
          {/* Left Content */}
          <div style={{
            animation: 'slideInLeft 1s ease'
          }}>
            <div style={{
              display: 'inline-block',
              background: 'rgba(255,255,255,0.2)',
              backdropFilter: 'blur(10px)',
              padding: '0.5rem 1rem',
              borderRadius: '50px',
              marginBottom: '1rem'
            }}>
              <span style={{ color: '#fff' }}>🏸 Professional Badminton Player</span>
            </div>
            
            <h1 style={{
              fontSize: '4rem',
              color: '#fff',
              marginBottom: '1rem',
              textShadow: '2px 2px 4px rgba(0,0,0,0.2)'
            }}>
              Lakshay Sen
            </h1>
            
            <p style={{
              fontSize: '1.2rem',
              color: '#f0f0f0',
              marginBottom: '2rem',
              lineHeight: '1.6'
            }}>
              Rising star of Indian badminton, known for aggressive gameplay 
              and remarkable achievements on the international stage.
            </p>
            
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a href="#achievements" className="btn btn-primary">
                View Achievements
              </a>
              <a href="#gallery" className="btn btn-outline">
                Gallery
              </a>
            </div>
          </div>
          
          {/* Right Image */}
          <div style={{
            animation: 'slideInRight 1s ease',
            textAlign: 'center'
          }}>
            <div style={{
              width: '350px',
              height: '350px',
              margin: '0 auto',
              borderRadius: '50%',
              background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4)',
              padding: '5px',
              animation: 'glow 2s ease-in-out infinite'
            }}>
              <div style={{
                width: '100%',
                height: '100%',
                borderRadius: '50%',
                overflow: 'hidden',
                background: '#fff'
              }}>
                <img 
                  src="https://st1.photogallery.ind.sh/wp-content/uploads/indiacom/lakshya-sen-stunned-higher-ranked-jonatan-christie-in-his-final-group-game-to-enter-pre-quarterfinals-202407-1722431974.jpg" 
                  alt="Lakshay Sen"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                />
              </div>
            </div>
            
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '2rem',
              marginTop: '2rem'
            }}>
              <div style={{ textAlign: 'center' }}>
                <h3 style={{ color: '#fff', fontSize: '2rem' }}>#6</h3>
                <p style={{ color: '#f0f0f0' }}>World Ranking</p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <h3 style={{ color: '#fff', fontSize: '2rem' }}>5</h3>
                <p style={{ color: '#f0f0f0' }}>International Titles</p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <h3 style={{ color: '#fff', fontSize: '2rem' }}>2022</h3>
                <p style={{ color: '#f0f0f0' }}>Arjuna Award</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Scroll Down Arrow */}
        <div style={{
          position: 'absolute',
          bottom: '30px',
          left: '50%',
          transform: 'translateX(-50%)',
          animation: 'float 2s ease-in-out infinite',
          cursor: 'pointer'
        }}>
          <a href="#about">
            <FaArrowDown size={30} color="#fff" />
          </a>
        </div>
      </div>
      
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 5px rgba(255, 107, 107, 0.5); }
          50% { box-shadow: 0 0 20px rgba(255, 107, 107, 0.8); }
        }
        
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-100px); }
          to { opacity: 1; transform: translateX(0); }
        }
        
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(100px); }
          to { opacity: 1; transform: translateX(0); }
        }
        
        @media (max-width: 968px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            text-align: center;
            gap: 2rem !important;
          }
          
          h1 {
            font-size: 2.5rem !important;
          }
          
          .btn {
            margin: 0 auto;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;