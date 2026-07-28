import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';
import { Check, Star, Zap, ArrowRight } from 'lucide-react';

const plans = [
  {
    id: 'starter',
    name: 'Starter',
    price: 29,
    period: '/month',
    tagline: 'Perfect to get started',
    features: [
      'Full Gym Access',
      'Locker Room',
      'Free Wi-Fi',
      'App Access',
      '1 Guest Pass/Month',
    ],
    popular: false,
    icon: <Zap size={22} />,
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 49,
    period: '/month',
    tagline: 'Most chosen by members',
    features: [
      'Everything in Starter',
      'Unlimited Group Classes',
      '2 PT Sessions/Month',
      'Nutrition Guidance',
      'Priority Booking',
      'Progress Tracking App',
    ],
    popular: true,
    icon: <Star size={22} />,
  },
  {
    id: 'elite',
    name: 'Elite',
    price: 89,
    period: '/month',
    tagline: 'For the serious athlete',
    features: [
      'Everything in Pro',
      'Unlimited PT Sessions',
      'Sauna & Recovery Suite',
      'VIP Locker & Towel Service',
      'Personal Progress Plan',
      'Free Guest Passes',
    ],
    popular: false,
    icon: <ArrowRight size={22} />,
  },
];

const Subscribe = () => {
  const navigate = useNavigate();

  const handleChoose = (plan) => {
    navigate(`/payment?plan=${plan.id}&name=${plan.name}&price=${plan.price}`);
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--black)', paddingTop: '80px' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #0a0a0a 0%, #1a0000 50%, #0a0a0a 100%)',
        padding: '80px 0 60px',
        textAlign: 'center',
        borderBottom: '1px solid rgba(230,0,0,0.15)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Glow orb */}
        <div style={{
          position: 'absolute', top: '-100px', left: '50%', transform: 'translateX(-50%)',
          width: '500px', height: '500px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(230,0,0,0.15) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '4px', color: 'var(--red)', textTransform: 'uppercase', marginBottom: '16px' }}>
            ★ Choose Your Plan ★
          </p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 7vw, 6rem)', lineHeight: 1, marginBottom: '20px' }}>
            UNLOCK YOUR <span style={{ color: 'var(--red)' }}>POTENTIAL</span>
          </h1>
          <p style={{ color: 'var(--gray)', fontSize: '1.1rem', maxWidth: '520px', margin: '0 auto' }}>
            Flexible plans with no hidden fees. Cancel anytime. Start your transformation today.
          </p>
        </motion.div>
      </div>

      {/* Plans */}
      <div className="container" style={{ padding: '80px 24px' }}>
        <div style={{ display: 'flex', gap: '28px', justifyContent: 'center', flexWrap: 'wrap', alignItems: 'stretch' }}>
          {plans.map((plan, i) => (
            <AnimatedSection key={plan.id} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                style={{
                  background: plan.popular ? 'linear-gradient(145deg, #1a0000, #1f0000)' : 'var(--black-3)',
                  border: plan.popular ? '2px solid var(--red)' : '1px solid rgba(255,255,255,0.07)',
                  borderRadius: '16px',
                  padding: '48px 36px',
                  width: '320px',
                  position: 'relative',
                  boxShadow: plan.popular ? '0 0 80px rgba(230,0,0,0.2)' : '0 10px 40px rgba(0,0,0,0.4)',
                  cursor: 'default',
                }}
              >
                {plan.popular && (
                  <div style={{
                    position: 'absolute', top: '-16px', left: '50%', transform: 'translateX(-50%)',
                    background: 'var(--red)', color: '#fff',
                    fontSize: '0.72rem', fontWeight: 700, letterSpacing: '2px',
                    padding: '6px 22px', borderRadius: '20px', textTransform: 'uppercase',
                    boxShadow: '0 4px 20px rgba(230,0,0,0.4)', whiteSpace: 'nowrap',
                  }}>
                    ★ Most Popular
                  </div>
                )}

                {/* Plan header */}
                <div style={{ marginBottom: '28px' }}>
                  <div style={{
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    width: 48, height: 48, borderRadius: '10px',
                    background: 'rgba(230,0,0,0.12)', color: 'var(--red)', marginBottom: '16px',
                  }}>
                    {plan.icon}
                  </div>
                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', letterSpacing: '2px', marginBottom: '6px' }}>
                    {plan.name}
                  </h2>
                  <p style={{ color: 'var(--gray)', fontSize: '0.85rem' }}>{plan.tagline}</p>
                </div>

                {/* Price */}
                <div style={{ marginBottom: '32px', paddingBottom: '24px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-end', gap: '4px' }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: '4.5rem', lineHeight: 1, color: plan.popular ? 'var(--red)' : 'var(--white)' }}>
                      ${plan.price}
                    </span>
                    <span style={{ color: 'var(--gray)', fontSize: '0.9rem', paddingBottom: '10px' }}>/month</span>
                  </div>
                  <p style={{ color: 'var(--gray)', fontSize: '0.8rem', marginTop: '4px' }}>Billed monthly · No contract</p>
                </div>

                {/* Features */}
                <ul style={{ marginBottom: '36px' }}>
                  {plan.features.map(f => (
                    <li key={f} style={{
                      display: 'flex', alignItems: 'center', gap: '12px',
                      padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.04)',
                      fontSize: '0.9rem', color: 'var(--gray)',
                    }}>
                      <div style={{
                        width: 20, height: 20, borderRadius: '50%',
                        background: 'rgba(230,0,0,0.15)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                      }}>
                        <Check size={12} color="var(--red)" />
                      </div>
                      {f}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  className={plan.popular ? 'btn' : 'btn btn-ghost'}
                  style={{ width: '100%', justifyContent: 'center' }}
                  onClick={() => handleChoose(plan)}
                >
                  Choose {plan.name} <ArrowRight size={17} />
                </button>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        {/* Guarantee strip */}
        <AnimatedSection delay={0.3}>
          <div style={{
            marginTop: '70px', display: 'flex', justifyContent: 'center',
            gap: '50px', flexWrap: 'wrap',
            padding: '32px', background: 'var(--black-3)',
            border: '1px solid rgba(255,255,255,0.06)', borderRadius: '12px',
          }}>
            {[
              { emoji: '🔒', label: 'Secure Payment' },
              { emoji: '✅', label: '30-Day Money Back' },
              { emoji: '❌', label: 'No Hidden Fees' },
              { emoji: '🔄', label: 'Cancel Anytime' },
            ].map(item => (
              <div key={item.label} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.8rem', marginBottom: '6px' }}>{item.emoji}</div>
                <div style={{ fontSize: '0.82rem', fontWeight: 600, letterSpacing: '0.5px', color: 'var(--gray)' }}>{item.label}</div>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
};

export default Subscribe;
