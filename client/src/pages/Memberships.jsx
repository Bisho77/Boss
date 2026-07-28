import React from 'react';
import AnimatedSection from '../components/AnimatedSection';
import { Link } from 'react-router-dom';

const Memberships = () => {
  const plans = [
    { name: 'Basic', price: '$29.99/mo', features: ['Gym Access', 'Locker Room', 'Free Wi-Fi'] },
    { name: 'Pro', price: '$49.99/mo', features: ['Everything in Basic', 'Group Classes', '1 PT Session/mo'], popular: true },
    { name: 'Elite', price: '$89.99/mo', features: ['Everything in Pro', 'Unlimited PT', 'Sauna Access'] }
  ];

  return (
    <div>
      <header className="page-header">
        <h1>Membership <span>Plans</span></h1>
      </header>
      <section className="section container">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '30px' }}>
          {plans.map((p, i) => (
            <AnimatedSection key={i} delay={i * 0.1} className="card" style={{ width: '350px', textAlign: 'center', borderTop: p.popular ? '4px solid var(--accent-primary)' : '1px solid #333' }}>
              {p.popular && <div style={{ backgroundColor: 'var(--accent-primary)', padding: '5px', marginBottom: '20px', fontWeight: 'bold' }}>MOST POPULAR</div>}
              <h2>{p.name}</h2>
              <h3 style={{ fontSize: '2.5rem', margin: '20px 0' }}>{p.price}</h3>
              <ul style={{ marginBottom: '30px', textAlign: 'left' }}>
                {p.features.map((f, j) => (
                  <li key={j} style={{ padding: '10px 0', borderBottom: '1px solid #333' }}>- {f}</li>
                ))}
              </ul>
              <Link to="/signup" className={p.popular ? "btn" : "btn btn-outline"} style={{ width: '100%' }}>Choose Plan</Link>
            </AnimatedSection>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Memberships;
