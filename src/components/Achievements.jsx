import React from 'react';
import { FaMedal, FaTrophy, FaAward, FaCalendarAlt } from 'react-icons/fa';

const Achievements = () => {
  const achievements = [
    {
      year: "2023",
      title: "Indonesia Masters",
      description: "Runner-up at BWF Super 500 tournament",
      icon: <FaTrophy />,
      color: "#ffd700"
    },
    {
      year: "2022",
      title: "Arjuna Award",
      description: "India's second-highest sporting honor",
      icon: <FaAward />,
      color: "#ff6b6b"
    },
    {
      year: "2022",
      title: "All England Open",
      description: "Reached semi-finals, defeated World No.1",
      icon: <FaMedal />,
      color: "#4ecdc4"
    },
    {
      year: "2021",
      title: "BWF World Tour",
      description: "Winner at Dutch Open",
      icon: <FaTrophy />,
      color: "#ffd700"
    },
    {
      year: "2021",
      title: "World Championships",
      description: "Bronze medalist at Huelva",
      icon: <FaMedal />,
      color: "#cd7f32"
    },
    {
      year: "2021",
      title: "Commonwealth Games",
      description: "Silver medal in mixed team event",
      icon: <FaMedal />,
      color: "#c0c0c0"
    },
    {
      year: "2018",
      title: "Asian Junior Championships",
      description: "Bronze medalist",
      icon: <FaMedal />,
      color: "#cd7f32"
    },
    {
      year: "2018",
      title: "Youth Olympics",
      description: "Represented India",
      icon: <FaAward />,
      color: "#4ecdc4"
    }
  ];

  return (
    <section id="achievements" className="section" style={{
      background: 'linear-gradient(135deg, #f5576c 0%, #f093fb 100%)'
    }}>
      <div className="container">
        <h2 className="section-title">🏆 Achievements & Milestones</h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          marginTop: '2rem'
        }}>
          {achievements.map((achievement, index) => (
            <div
              key={index}
              style={{
                background: 'rgba(255,255,255,0.95)',
                borderRadius: '15px',
                padding: '1.5rem',
                transition: 'all 0.3s ease',
                cursor: 'pointer',
                animation: `fadeInUp ${0.3 + index * 0.1}s ease`
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div style={{
                fontSize: '3rem',
                color: achievement.color,
                marginBottom: '1rem'
              }}>
                {achievement.icon}
              </div>
              
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                marginBottom: '0.5rem'
              }}>
                <FaCalendarAlt style={{ color: '#ff6b6b' }} />
                <span style={{
                  color: '#ff6b6b',
                  fontWeight: 'bold'
                }}>{achievement.year}</span>
              </div>
              
              <h3 style={{
                fontSize: '1.3rem',
                marginBottom: '0.5rem',
                color: '#333'
              }}>{achievement.title}</h3>
              
              <p style={{ color: '#666', lineHeight: '1.6' }}>
                {achievement.description}
              </p>
              
              <div style={{
                marginTop: '1rem',
                height: '3px',
                background: `linear-gradient(90deg, ${achievement.color}, transparent)`
              }}></div>
            </div>
          ))}
        </div>
        
        {/* Ranking Progress */}
        <div style={{
          marginTop: '4rem',
          background: 'rgba(255,255,255,0.1)',
          backdropFilter: 'blur(10px)',
          borderRadius: '20px',
          padding: '2rem',
          animation: 'fadeInUp 1s ease'
        }}>
          <h3 style={{
            textAlign: 'center',
            color: '#fff',
            marginBottom: '2rem',
            fontSize: '1.8rem'
          }}>World Ranking Journey</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[
              { year: '2019', rank: 150, color: '#ff6b6b' },
              { year: '2020', rank: 60, color: '#ff8e53' },
              { year: '2021', rank: 18, color: '#4ecdc4' },
              { year: '2022', rank: 6, color: '#ffd700' },
              { year: '2023', rank: 7, color: '#ff6b6b' }
            ].map((item, index) => (
              <div key={index}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '0.5rem',
                  color: '#fff'
                }}>
                  <span>{item.year}</span>
                  <span>Rank #{item.rank}</span>
                </div>
                <div style={{
                  background: 'rgba(255,255,255,0.2)',
                  height: '30px',
                  borderRadius: '15px',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    width: `${(300 - item.rank) / 3}%`,
                    height: '100%',
                    background: `linear-gradient(90deg, ${item.color}, #fff)`,
                    borderRadius: '15px',
                    display: 'flex',
                    alignItems: 'center',
                    paddingLeft: '1rem',
                    color: '#333',
                    fontWeight: 'bold',
                    transition: 'width 1s ease'
                  }}>
                    Top {Math.floor((300 - item.rank) / 3)}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;