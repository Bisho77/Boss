import React from 'react';
import AnimatedSection from '../components/AnimatedSection';

const Testimonials = () => {
  const reviews = [
    { name: 'Alice W.', text: '"BOSS Gym completely changed my perspective on fitness. The community is unmatched."', role: 'Member since 2021' },
    { name: 'Mark T.', text: '"The best equipment and the most knowledgeable trainers in the city, period."', role: 'Member since 2022' },
    { name: 'Sarah L.', text: '"I reached goals I didn\'t even know I had. Thank you BOSS Gym!"', role: 'Member since 2023' }
  ];

  return (
    <div>
      <header className="page-header">
        <h1>Success <span>Stories</span></h1>
      </header>
      <section className="section container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
          {reviews.map((r, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className="card" style={{ height: '100%' }}>
                <p style={{ fontSize: '1.2rem', fontStyle: 'italic', marginBottom: '20px' }}>{r.text}</p>
                <h4 style={{ color: 'var(--accent-primary)' }}>{r.name}</h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{r.role}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Testimonials;
