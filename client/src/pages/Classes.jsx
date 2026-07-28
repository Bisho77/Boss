import React from 'react';
import AnimatedSection from '../components/AnimatedSection';

const Classes = () => {
  const classList = [
    { title: 'HIIT Burn', desc: 'High-intensity interval training designed to burn maximum calories.' },
    { title: 'Powerlifting', desc: 'Focus on the big three: Squat, Bench, and Deadlift.' },
    { title: 'Yoga Flow', desc: 'Improve flexibility, balance, and core strength.' },
    { title: 'Boxing', desc: 'Learn the sweet science while getting an incredible cardio workout.' }
  ];

  return (
    <div>
      <header className="page-header">
        <h1>Our <span>Classes</span></h1>
      </header>
      <section className="section container">
        <AnimatedSection>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px' }}>
            {classList.map((c, i) => (
              <div key={i} className="card">
                <h3 style={{ color: 'var(--accent-primary)', marginBottom: '15px' }}>{c.title}</h3>
                <p>{c.desc}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </section>
    </div>
  );
};

export default Classes;
