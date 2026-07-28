import React from 'react';
import AnimatedSection from '../components/AnimatedSection';

const Trainers = () => {
  const trainers = [
    { name: 'John Doe', spec: 'Head Coach', img: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1470&auto=format&fit=crop' },
    { name: 'Jane Smith', spec: 'Yoga Instructor', img: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1470&auto=format&fit=crop' },
    { name: 'Mike Johnson', spec: 'Powerlifting Specialist', img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop' }
  ];

  return (
    <div>
      <header className="page-header">
        <h1>Meet the <span>Trainers</span></h1>
      </header>
      <section className="section container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
          {trainers.map((t, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
                <img src={t.img} alt={t.name} style={{ width: '100%', height: '250px', objectFit: 'cover' }} />
                <div style={{ padding: '20px', textAlign: 'center' }}>
                  <h3>{t.name}</h3>
                  <p style={{ color: 'var(--accent-primary)', fontWeight: 'bold' }}>{t.spec}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Trainers;
