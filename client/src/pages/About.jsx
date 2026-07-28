import React from 'react';
import AnimatedSection from '../components/AnimatedSection';

const About = () => {
  return (
    <div>
      <header className="page-header">
        <h1>About <span>Us</span></h1>
      </header>
      <section className="section container">
        <AnimatedSection>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', alignItems: 'center' }}>
            <div style={{ flex: '1 1 500px' }}>
              <h2 className="section-title" style={{ textAlign: 'left' }}>The <span>Boss</span> Mentality</h2>
              <p style={{ fontSize: '1.1rem', marginBottom: '20px' }}>
                Founded in 2020, BOSS Gym was built on a simple premise: fitness is about more than just lifting weights; it's about building a mentality that translates to every area of your life. 
              </p>
              <p style={{ fontSize: '1.1rem' }}>
                We provide an environment that fosters hard work, dedication, and community. When you step through our doors, you're not just a member; you're part of a family that expects the best out of you.
              </p>
            </div>
            <div style={{ flex: '1 1 400px' }}>
              <img 
                src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1470&auto=format&fit=crop" 
                alt="Gym Interior" 
                style={{ width: '100%', borderRadius: 'var(--border-radius)', border: '4px solid var(--accent-primary)' }}
              />
            </div>
          </div>
        </AnimatedSection>
      </section>
    </div>
  );
};

export default About;
