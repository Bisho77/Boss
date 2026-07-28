import React, { useState } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, CreditCard, Check, ArrowLeft, ShieldCheck, ChevronRight } from 'lucide-react';

/* ── Card number formatter ── */
const formatCard = (v) => v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
const formatExp  = (v) => {
  const clean = v.replace(/\D/g, '').slice(0, 4);
  return clean.length > 2 ? `${clean.slice(0, 2)}/${clean.slice(2)}` : clean;
};
const formatCVV  = (v) => v.replace(/\D/g, '').slice(0, 4);

/* ── Card type detector ── */
const getCardType = (num) => {
  const n = num.replace(/\s/g, '');
  if (/^4/.test(n))  return { name: 'Visa',       color: '#1a1f71' };
  if (/^5/.test(n))  return { name: 'Mastercard', color: '#eb001b' };
  if (/^3[47]/.test(n)) return { name: 'Amex',   color: '#007bc0' };
  return null;
};

/* ── Visual Credit Card ── */
const VisualCard = ({ number, name, expiry, focused }) => {
  const cardType = getCardType(number);
  const displayNum = number.padEnd(19, '•').replace(/\d(?=.{4})/g, (d) =>
    focused === 'number' ? d : '•'
  );

  return (
    <motion.div
      animate={{ rotateY: focused === 'cvv' ? 180 : 0 }}
      transition={{ duration: 0.5 }}
      style={{
        perspective: 1000,
        width: '100%', maxWidth: 380, height: 220,
        position: 'relative', margin: '0 auto 36px',
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Front */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `linear-gradient(135deg, #1a0000 0%, #3d0000 50%, #0a0a0a 100%)`,
        borderRadius: '16px', padding: '30px',
        border: '1px solid rgba(230,0,0,0.3)',
        boxShadow: '0 25px 60px rgba(0,0,0,0.6), 0 0 40px rgba(230,0,0,0.1)',
        backfaceVisibility: 'hidden',
        display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', letterSpacing: '3px', color: '#fff' }}>
            BOSS<span style={{ color: 'var(--red)' }}>GYM</span>
          </div>
          {cardType && (
            <div style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '1px', color: '#aaa', textTransform: 'uppercase' }}>
              {cardType.name}
            </div>
          )}
        </div>

        {/* Chip */}
        <div style={{
          width: 44, height: 34, borderRadius: '6px',
          background: 'linear-gradient(135deg, #d4a017, #f0c040)',
          border: '1px solid rgba(255,255,255,0.1)',
        }} />

        <div>
          <div style={{
            fontFamily: 'monospace', fontSize: '1.3rem', letterSpacing: '3px',
            color: '#fff', marginBottom: '16px',
          }}>
            {displayNum}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <div>
              <div style={{ fontSize: '0.6rem', letterSpacing: '1px', color: '#888', marginBottom: '3px' }}>CARD HOLDER</div>
              <div style={{ fontSize: '0.9rem', fontWeight: 600, color: '#fff', letterSpacing: '1px', textTransform: 'uppercase' }}>
                {name || 'FULL NAME'}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.6rem', letterSpacing: '1px', color: '#888', marginBottom: '3px' }}>EXPIRES</div>
              <div style={{ fontSize: '0.9rem', fontWeight: 600, color: '#fff' }}>{expiry || 'MM/YY'}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Back */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(135deg, #1a0000, #0a0a0a)',
        borderRadius: '16px',
        border: '1px solid rgba(230,0,0,0.2)',
        boxShadow: '0 25px 60px rgba(0,0,0,0.6)',
        backfaceVisibility: 'hidden',
        transform: 'rotateY(180deg)',
        overflow: 'hidden',
      }}>
        <div style={{ height: 46, background: '#111', marginTop: 36 }} />
        <div style={{ padding: '20px 30px' }}>
          <div style={{ fontSize: '0.65rem', color: '#888', marginBottom: '8px', letterSpacing: '1px' }}>CVV</div>
          <div style={{
            background: '#f0f0f0', borderRadius: '4px', height: 44, display: 'flex',
            alignItems: 'center', justifyContent: 'flex-end', padding: '0 16px',
          }}>
            <span style={{ fontFamily: 'monospace', color: '#222', fontSize: '1rem', letterSpacing: '4px' }}>•••</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

/* ── Order Summary ── */
const OrderSummary = ({ planName, price }) => (
  <div style={{
    background: 'var(--black-3)', border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: '12px', padding: '28px',
  }}>
    <h3 style={{ marginBottom: '20px', fontSize: '1.1rem' }}>Order Summary</h3>

    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
      <span style={{ color: 'var(--gray)' }}>{planName} Plan</span>
      <span>${price}.00</span>
    </div>
    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
      <span style={{ color: 'var(--gray)' }}>Setup Fee</span>
      <span style={{ color: '#4caf50' }}>FREE</span>
    </div>
    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
      <span style={{ color: 'var(--gray)' }}>Tax (5%)</span>
      <span>${(price * 0.05).toFixed(2)}</span>
    </div>

    <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', margin: '16px 0' }} />

    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.1rem' }}>
      <span>Total Today</span>
      <span style={{ color: 'var(--red)' }}>${(price * 1.05).toFixed(2)}</span>
    </div>
    <p style={{ color: 'var(--gray)', fontSize: '0.78rem', marginTop: '10px' }}>
      Then ${price}/month. Cancel anytime.
    </p>

    <div style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
      {[
        { icon: <ShieldCheck size={15} />, text: '256-bit SSL Encryption' },
        { icon: <Check size={15} />,        text: '30-Day Money Back Guarantee' },
        { icon: <Lock size={15} />,         text: 'Secure & Private' },
      ].map(item => (
        <div key={item.text} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--gray)', fontSize: '0.82rem' }}>
          <span style={{ color: 'var(--red)' }}>{item.icon}</span>
          {item.text}
        </div>
      ))}
    </div>
  </div>
);

/* ── Main Payment Page ── */
const Payment = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const planId   = searchParams.get('plan')  || 'pro';
  const planName = searchParams.get('name')  || 'Pro';
  const price    = parseInt(searchParams.get('price') || '49', 10);

  const [form, setForm] = useState({ cardNumber: '', name: '', expiry: '', cvv: '', email: '' });
  const [focused, setFocused] = useState('');
  const [step, setStep] = useState('form'); // 'form' | 'processing' | 'success'

  const update = (field, value) => setForm(prev => ({ ...prev, [field]: value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setStep('processing');
    setTimeout(() => setStep('success'), 2400);
  };

  /* ── Success State ── */
  if (step === 'success') {
    return (
      <div style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'radial-gradient(ellipse at center, rgba(0,80,0,0.15) 0%, transparent 70%), var(--black)',
        padding: '24px',
      }}>
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 180, damping: 20 }}
          style={{
            background: 'var(--black-3)', border: '1px solid rgba(255,255,255,0.08)',
            borderTop: '3px solid #22c55e', borderRadius: '16px',
            padding: '60px 48px', maxWidth: '480px', width: '100%', textAlign: 'center',
          }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            style={{
              width: 80, height: 80, borderRadius: '50%',
              background: 'rgba(34,197,94,0.15)', border: '2px solid #22c55e',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 28px',
            }}
          >
            <Check size={36} color="#22c55e" />
          </motion.div>

          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', marginBottom: '12px' }}>
            Payment <span style={{ color: '#22c55e' }}>Successful!</span>
          </h2>
          <p style={{ color: 'var(--gray)', marginBottom: '8px', fontSize: '1rem' }}>
            Welcome to the BOSS Gym family! 🎉
          </p>
          <p style={{ color: 'var(--gray)', marginBottom: '36px', fontSize: '0.9rem' }}>
            Your <strong style={{ color: 'var(--white)' }}>{planName} Plan</strong> is now active.
            A confirmation email has been sent to <strong style={{ color: 'var(--red)' }}>{form.email}</strong>.
          </p>

          <div style={{
            background: 'var(--black-4)', borderRadius: '10px', padding: '20px',
            marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          }}>
            <div style={{ textAlign: 'left' }}>
              <p style={{ color: 'var(--gray)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Amount Paid</p>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', color: 'var(--red)' }}>
                ${(price * 1.05).toFixed(2)}
              </p>
            </div>
            <div style={{
              background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.3)',
              borderRadius: '8px', padding: '8px 16px',
              fontSize: '0.8rem', fontWeight: 700, color: '#22c55e', letterSpacing: '1px',
            }}>
              ✓ CONFIRMED
            </div>
          </div>

          <Link to="/" className="btn" style={{ width: '100%', justifyContent: 'center' }}>
            Go to Dashboard
          </Link>
        </motion.div>
      </div>
    );
  }

  /* ── Processing State ── */
  if (step === 'processing') {
    return (
      <div style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'var(--black)', flexDirection: 'column', gap: '24px',
      }}>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          style={{
            width: 64, height: 64, borderRadius: '50%',
            border: '3px solid rgba(230,0,0,0.15)',
            borderTop: '3px solid var(--red)',
          }}
        />
        <div style={{ textAlign: 'center' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', marginBottom: '8px' }}>Processing Payment…</h3>
          <p style={{ color: 'var(--gray)' }}>Please don't close this page</p>
        </div>
      </div>
    );
  }

  /* ── Main Form ── */
  return (
    <div style={{ minHeight: '100vh', background: 'var(--black)', paddingTop: '80px' }}>
      {/* Top bar */}
      <div style={{
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        padding: '20px 0',
        background: 'var(--black-2)',
      }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link to="/subscribe" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--gray)', fontSize: '0.9rem' }}>
            <ArrowLeft size={16} /> Back to Plans
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--gray)', fontSize: '0.82rem' }}>
            <Lock size={14} color="var(--red)" />
            Secure Checkout — SSL Encrypted
          </div>
        </div>
      </div>

      {/* Progress */}
      <div style={{ background: 'var(--black-2)', padding: '16px 0' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center' }}>
          {[
            { num: 1, label: 'Plan Selected' },
            { num: 2, label: 'Payment Details' },
            { num: 3, label: 'Confirmation' },
          ].map((s, i) => (
            <React.Fragment key={s.num}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{
                  width: 28, height: 28, borderRadius: '50%',
                  background: i === 0 ? '#22c55e' : i === 1 ? 'var(--red)' : 'var(--black-4)',
                  border: i === 2 ? '1px solid rgba(255,255,255,0.1)' : 'none',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.75rem', fontWeight: 700,
                }}>
                  {i === 0 ? <Check size={14} /> : s.num}
                </div>
                <span style={{ fontSize: '0.82rem', color: i === 1 ? 'var(--white)' : 'var(--gray)' }}>{s.label}</span>
              </div>
              {i < 2 && <ChevronRight size={14} color="var(--gray-dark)" />}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="container" style={{ padding: '50px 24px 80px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '40px', alignItems: 'start', maxWidth: 920, margin: '0 auto' }}>

          {/* Left — Payment Form */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', marginBottom: '8px' }}>
              Payment <span style={{ color: 'var(--red)' }}>Details</span>
            </h2>
            <p style={{ color: 'var(--gray)', marginBottom: '32px', fontSize: '0.9rem' }}>
              Your payment info is encrypted and never stored.
            </p>

            {/* Visual Card */}
            <VisualCard number={form.cardNumber} name={form.name} expiry={form.expiry} focused={focused} />

            {/* Form */}
            <form onSubmit={handleSubmit}>
              {/* Email */}
              <div className="form-group">
                <label>Email Address</label>
                <input
                  className="form-control"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={e => update('email', e.target.value)}
                  required
                />
              </div>

              {/* Card Number */}
              <div className="form-group">
                <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  Card Number
                  <CreditCard size={16} color="var(--gray)" />
                </label>
                <input
                  className="form-control"
                  placeholder="1234 5678 9012 3456"
                  value={form.cardNumber}
                  onChange={e => update('cardNumber', formatCard(e.target.value))}
                  onFocus={() => setFocused('number')}
                  onBlur={() => setFocused('')}
                  required
                />
              </div>

              {/* Cardholder Name */}
              <div className="form-group">
                <label>Cardholder Name</label>
                <input
                  className="form-control"
                  placeholder="John Doe"
                  value={form.name}
                  onChange={e => update('name', e.target.value)}
                  onFocus={() => setFocused('name')}
                  onBlur={() => setFocused('')}
                  required
                />
              </div>

              {/* Expiry + CVV */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group">
                  <label>Expiry Date</label>
                  <input
                    className="form-control"
                    placeholder="MM/YY"
                    value={form.expiry}
                    onChange={e => update('expiry', formatExp(e.target.value))}
                    onFocus={() => setFocused('expiry')}
                    onBlur={() => setFocused('')}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>CVV</label>
                  <input
                    className="form-control"
                    placeholder="•••"
                    value={form.cvv}
                    onChange={e => update('cvv', formatCVV(e.target.value))}
                    onFocus={() => setFocused('cvv')}
                    onBlur={() => setFocused('')}
                    required
                  />
                </div>
              </div>

              <motion.button
                type="submit"
                className="btn"
                style={{ width: '100%', justifyContent: 'center', marginTop: '8px', fontSize: '1.1rem', padding: '16px' }}
                whileTap={{ scale: 0.98 }}
              >
                <Lock size={18} />
                Pay ${(price * 1.05).toFixed(2)} Securely
              </motion.button>

              <p style={{ textAlign: 'center', color: 'var(--gray)', fontSize: '0.78rem', marginTop: '16px' }}>
                By clicking pay, you agree to our Terms of Service and Privacy Policy.
              </p>
            </form>
          </motion.div>

          {/* Right — Order Summary */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
            <div style={{ position: 'sticky', top: '100px' }}>
              <div style={{
                background: 'var(--black-3)', border: '1px solid rgba(230,0,0,0.2)',
                borderRadius: '12px', padding: '20px', marginBottom: '20px',
                display: 'flex', alignItems: 'center', gap: '14px',
              }}>
                <div style={{
                  width: 44, height: 44, borderRadius: '10px',
                  background: 'rgba(230,0,0,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <CreditCard size={20} color="var(--red)" />
                </div>
                <div>
                  <p style={{ fontWeight: 600 }}>{planName} Membership</p>
                  <p style={{ color: 'var(--red)', fontFamily: 'var(--font-display)', fontSize: '1.2rem' }}>${price}/month</p>
                </div>
              </div>
              <OrderSummary planName={planName} price={price} />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
