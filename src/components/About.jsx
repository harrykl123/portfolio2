import React from 'react';
import { FaCalendar, FaTrophy, FaMapMarkerAlt, FaEnvelope } from 'react-icons/fa';
import { GiShuttlecock } from 'react-icons/gi';

const About = () => {
  const stats = [
    { icon: <FaCalendar />, label: "Born", value: "16 August 2001" },
    { icon: <FaMapMarkerAlt />, label: "From", value: "Almora, Uttarakhand" },
    { icon: <GiShuttlecock />, label: "Plays", value: "Left-handed" },
    { icon: <FaTrophy />, label: "Coach", value: "Prakash Padukone" }
  ];

  return (
    <section id="about" className="section" style={{
      background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    }}>
      <div className="container">
        <h2 className="section-title">About Lakshay Sen</h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '4rem',
          alignItems: 'center'
        }} className="about-grid">
          
          <div style={{
            background: 'rgba(255,255,255,0.1)',
            backdropFilter: 'blur(10px)',
            borderRadius: '20px',
            padding: '2rem',
            animation: 'fadeInUp 0.8s ease'
          }}>
            <p style={{
              fontSize: '1.1rem',
              lineHeight: '1.8',
              color: '#fff',
              marginBottom: '1.5rem'
            }}>
              Lakshay Sen is an Indian badminton player who has taken the world by storm 
              with his exceptional skills and determination. Born in Almora, Uttarakhand, 
              he started playing badminton at the age of 7 and quickly rose through the ranks.
            </p>
            
            <p style={{
              fontSize: '1.1rem',
              lineHeight: '1.8',
              color: '#fff',
              marginBottom: '2rem'
            }}>
              Known for his aggressive playing style and powerful smashes, Lakshay has 
              become one of the most promising young talents in international badminton. 
              His journey from a small town to representing India on the global stage 
              is truly inspiring.
            </p>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '1rem'
            }}>
              {stats.map((stat, index) => (
                <div key={index} style={{
                  background: 'rgba(255,255,255,0.2)',
                  padding: '1rem',
                  borderRadius: '10px',
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '1.5rem', color: '#ffeb3b', marginBottom: '0.5rem' }}>
                    {stat.icon}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#f0f0f0', marginBottom: '0.3rem' }}>
                    {stat.label}
                  </div>
                  <div style={{ fontWeight: 'bold', color: '#fff' }}>
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div style={{
            display: 'grid',
            gap: '1rem',
            animation: 'fadeInUp 1s ease'
          }}>
            <div style={{
              background: 'rgba(255,255,255,0.1)',
              backdropFilter: 'blur(10px)',
              borderRadius: '20px',
              padding: '1.5rem'
            }}>
              <h3 style={{ color: '#ffeb3b', marginBottom: '1rem' }}>🏸 Playing Style</h3>
              <p style={{ color: '#fff' }}>
                Aggressive baseline player with exceptional court coverage and powerful smashes.
              </p>
            </div>
            
            <div style={{
              background: 'rgba(255,255,255,0.1)',
              backdropFilter: 'blur(10px)',
              borderRadius: '20px',
              padding: '1.5rem'
            }}>
              <h3 style={{ color: '#ffeb3b', marginBottom: '1rem' }}>🌟 Career Highlights</h3>
              <p style={{ color: '#fff' }}>
                Youngest Indian to win a BWF Super 500 title. Reached World No. 6 ranking at age 21.
              </p>
            </div>
            
            <div style={{
              background: 'rgba(255,255,255,0.1)',
              backdropFilter: 'blur(10px)',
              borderRadius: '20px',
              padding: '1.5rem'
            }}>
              <h3 style={{ color: '#ffeb3b', marginBottom: '1rem' }}>🎯 Future Goals</h3>
              <p style={{ color: '#fff' }}>
                Aiming for Olympic medal and World Championship title.
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @media (max-width: 968px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }
      `}</style>
    </section>
  );
};

export default About;