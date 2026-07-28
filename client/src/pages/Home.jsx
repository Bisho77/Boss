import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';
import {
  ArrowRight, Zap, Target, Trophy, Shield, Users, Clock,
  MapPin, Phone, Mail, ChevronDown, Check
} from 'lucide-react';

/* ─────────────────────────── HERO ─────────────────────────── */
const Hero = () => (
  <section id="home" className="hero">
    <div className="hero-bg" />
    <div className="container hero-content">
      <motion.p
        className="hero-eyebrow"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        ★ Welcome to the Elite ★
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
      >
        BECOME<br />
        A <span className="accent">BOSS</span>
      </motion.h1>

      <motion.p
        className="hero-desc"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.25 }}
      >
        Transform your body. Sharpen your mind. Build a legacy. The best version of you starts here.
      </motion.p>

      <motion.div
        className="hero-ctas"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
      >
        <Link to="/subscribe" className="btn">
          Start Today <ArrowRight size={18} />
        </Link>
        <a href="#classes" className="btn btn-ghost" onClick={e => { e.preventDefault(); document.getElementById('classes')?.scrollIntoView({ behavior: 'smooth' }); }}>
          Explore Classes
        </a>
      </motion.div>

      <motion.div
        className="hero-stats"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        {[
          { num: '2,400+', label: 'Active Members' },
          { num: '18+',    label: 'Expert Trainers' },
          { num: '5★',     label: 'Member Rating' },
          { num: '24/7',   label: 'Open Hours' },
        ].map(s => (
          <div key={s.label}>
            <div className="hero-stat-num">{s.num}</div>
            <div className="hero-stat-label">{s.label}</div>
          </div>
        ))}
      </motion.div>
    </div>

    <div className="scroll-indicator">
      <div className="line" />
      <span>Scroll</span>
    </div>
  </section>
);

/* ─────────────────────────── ABOUT ─────────────────────────── */
const About = () => (
  <section id="about" className="section" style={{ background: 'var(--black-2)' }}>
    <div className="container">
      <div className="about-grid">
        <AnimatedSection direction="left">
          <div className="about-img-wrap">
            <img
              src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1470&auto=format&fit=crop"
              alt="Boss Gym interior"
            />
            <div className="about-img-badge">
              6<span>Years</span>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection direction="right" delay={0.1}>
          <p className="section-tag">Our Story</p>
          <h2 className="section-title">Built for <span className="accent">Warriors</span></h2>
          <div className="red-divider" />
          <p className="section-subtitle" style={{ marginBottom: '24px' }}>
            Founded in 2020, BOSS Gym was built on a single truth: greatness is earned,
            not given. We created a space where every rep, every set, and every drop of sweat matters.
          </p>
          <p className="section-subtitle">
            Whether you're a first-timer or a seasoned athlete, our world-class facilities and
            dedicated coaches will push you beyond what you thought was possible.
          </p>

          <div style={{ display: 'flex', gap: '30px', marginTop: '36px', flexWrap: 'wrap' }}>
            {[
              { icon: <Shield size={20} color="var(--red)" />, text: 'Elite Equipment' },
              { icon: <Users size={20} color="var(--red)" />, text: 'Expert Coaches' },
              { icon: <Trophy size={20} color="var(--red)" />, text: 'Proven Results' },
            ].map(item => (
              <div key={item.text} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 500 }}>
                {item.icon} {item.text}
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </div>
  </section>
);

/* ─────────────────────────── CLASSES ─────────────────────────── */
const classData = [
  { icon: <Zap size={24} color="var(--red)" />, title: 'HIIT Burn', desc: 'Max calorie burn in minimum time. High intensity circuits designed to shred fat fast.', tag: 'Cardio' },
  { icon: <Trophy size={24} color="var(--red)" />, title: 'Powerlifting', desc: 'Master the squat, bench press, and deadlift under the guidance of world-class coaches.', tag: 'Strength' },
  { icon: <Target size={24} color="var(--red)" />, title: 'Yoga Flow', desc: 'Improve flexibility, balance and mental clarity. Perfect for recovery and mindfulness.', tag: 'Flexibility' },
  { icon: <Shield size={24} color="var(--red)" />, title: 'Boxing', desc: 'Learn the sweet science. Technical skills, footwork, and serious cardio conditioning.', tag: 'Combat' },
  { icon: <Users size={24} color="var(--red)" />, title: 'CrossFit', desc: 'Constantly varied functional movements performed at high intensity. Forged for life.', tag: 'Functional' },
  { icon: <Clock size={24} color="var(--red)" />, title: 'Spin Cycle', desc: 'Indoor cycling classes set to music that push your endurance and cardiovascular limits.', tag: 'Cardio' },
];

const Classes = () => (
  <section id="classes" className="section">
    <div className="container">
      <AnimatedSection>
        <p className="section-tag">What We Offer</p>
        <h2 className="section-title">World-Class <span className="accent">Classes</span></h2>
        <div className="red-divider" />
        <p className="section-subtitle" style={{ marginBottom: '56px' }}>
          From high-intensity cardio to strength training and mindful movement — we have a class for every goal.
        </p>
      </AnimatedSection>

      <div className="cards-grid">
        {classData.map((c, i) => (
          <AnimatedSection key={c.title} delay={i * 0.08}>
            <div className="card" style={{ height: '100%' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <div className="card-icon">{c.icon}</div>
                <span style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--red)', background: 'rgba(230,0,0,0.1)', padding: '4px 10px', borderRadius: '20px' }}>{c.tag}</span>
              </div>
              <h3>{c.title}</h3>
              <p>{c.desc}</p>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

/* ─────────────────────────── TRAINERS ─────────────────────────── */
const trainers = [
  { name: 'Marcus Steel', role: 'Head Coach & Powerlifting', bio: 'Former national champion with 15 years of coaching elite athletes.', img: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=600&auto=format&fit=crop' },
  { name: 'Sofia Reyes', role: 'Yoga & Wellness', bio: 'Certified in Vinyasa and Ashtanga, helping members unlock their inner strength.', img: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=600&auto=format&fit=crop' },
  { name: 'Jake Morrison', role: 'HIIT & Boxing', bio: 'Ex-military trainer who transforms ordinary people into extraordinary athletes.', img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600&auto=format&fit=crop' },
];

const Trainers = () => (
  <section id="trainers" className="section" style={{ background: 'var(--black-2)' }}>
    <div className="container">
      <AnimatedSection>
        <p className="section-tag">Meet the Team</p>
        <h2 className="section-title">Expert <span className="accent">Trainers</span></h2>
        <div className="red-divider" />
        <p className="section-subtitle" style={{ marginBottom: '56px' }}>
          Our certified coaches bring decades of experience to help you hit every goal faster and smarter.
        </p>
      </AnimatedSection>

      <div className="cards-grid">
        {trainers.map((t, i) => (
          <AnimatedSection key={t.name} delay={i * 0.1} direction={i % 2 === 0 ? 'left' : 'right'}>
            <div className="trainer-card">
              <img src={t.img} alt={t.name} />
              <div className="trainer-info">
                <h3>{t.name}</h3>
                <p className="role">{t.role}</p>
                <p>{t.bio}</p>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

/* ─────────────────────────── MEMBERSHIPS ─────────────────────────── */
const plans = [
  {
    name: 'Starter', price: '$29', period: '/month',
    features: ['Full Gym Access', 'Locker Room', 'Free Wi-Fi', 'App Access', '1 Guest Pass/Month'],
    popular: false,
  },
  {
    name: 'Pro', price: '$49', period: '/month',
    features: ['Everything in Starter', 'Unlimited Group Classes', '2 PT Sessions/Month', 'Nutrition Guidance', 'Priority Booking'],
    popular: true,
  },
  {
    name: 'Elite', price: '$89', period: '/month',
    features: ['Everything in Pro', 'Unlimited PT Sessions', 'Sauna & Recovery', 'VIP Locker', 'Personal Progress Plan'],
    popular: false,
  },
];

const Memberships = () => (
  <section id="memberships" className="section memberships-bg">
    <div className="container">
      <AnimatedSection style={{ textAlign: 'center' }}>
        <p className="section-tag" style={{ justifyContent: 'center' }}>Pricing</p>
        <h2 className="section-title">Choose Your <span className="accent">Plan</span></h2>
        <div className="red-divider" style={{ margin: '20px auto 30px' }} />
        <p className="section-subtitle" style={{ margin: '0 auto 56px' }}>
          Flexible plans for every level. No hidden fees. Cancel anytime.
        </p>
      </AnimatedSection>

      <div className="plans-grid">
        {plans.map((plan, i) => (
          <AnimatedSection key={plan.name} delay={i * 0.1}>
            <div className={`plan ${plan.popular ? 'popular' : ''}`}>
              {plan.popular && <div className="plan-badge">Most Popular</div>}
              <p className="plan-name">{plan.name}</p>
              <h2 className="plan-price">{plan.price}</h2>
              <p className="plan-period">{plan.period}</p>
              <ul className="plan-features">
                {plan.features.map(f => (
                  <li key={f} className="plan-feature">
                    <Check size={16} className="check" /> {f}
                  </li>
                ))}
              </ul>
              <Link to="/subscribe" className={plan.popular ? 'btn' : 'btn btn-ghost'} style={{ width: '100%', justifyContent: 'center' }}>
                Get Started
              </Link>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

/* ─────────────────────────── SCHEDULE ─────────────────────────── */
const scheduleData = [
  { time: '06:00 AM', mon: 'HIIT Burn',    wed: 'Yoga Flow',    fri: 'Powerlifting' },
  { time: '09:00 AM', mon: 'Yoga Flow',    wed: 'CrossFit',     fri: 'Boxing' },
  { time: '12:00 PM', mon: 'Boxing',       wed: 'HIIT Burn',    fri: 'Spin Cycle' },
  { time: '03:00 PM', mon: 'CrossFit',     wed: 'Powerlifting', fri: 'Yoga Flow' },
  { time: '06:00 PM', mon: 'Powerlifting', wed: 'Boxing',       fri: 'HIIT Burn' },
];

const Schedule = () => (
  <section id="schedule" className="section">
    <div className="container">
      <AnimatedSection>
        <p className="section-tag">Weekly Timetable</p>
        <h2 className="section-title">Class <span className="accent">Schedule</span></h2>
        <div className="red-divider" />
        <p className="section-subtitle" style={{ marginBottom: '48px' }}>
          Consistency is the key to results. Find the class that fits your lifestyle.
        </p>
      </AnimatedSection>

      <AnimatedSection delay={0.15}>
        <div style={{ overflowX: 'auto', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.06)' }}>
          <table className="schedule-table">
            <thead>
              <tr>
                <th>Time</th>
                <th>Monday</th>
                <th>Wednesday</th>
                <th>Friday</th>
              </tr>
            </thead>
            <tbody>
              {scheduleData.map(row => (
                <tr key={row.time}>
                  <td className="time-col">{row.time}</td>
                  <td>{row.mon}</td>
                  <td>{row.wed}</td>
                  <td>{row.fri}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </AnimatedSection>
    </div>
  </section>
);

/* ─────────────────────────── TESTIMONIALS ─────────────────────────── */
const reviews = [
  { name: 'Alice W.',  role: 'Member since 2021', text: 'BOSS Gym completely changed my life. Down 30 lbs in 6 months and I have never felt stronger. The trainers genuinely care about your progress.' },
  { name: 'Mark T.',   role: 'Member since 2022', text: 'Best equipment and best coaches I\'ve ever trained with. The atmosphere keeps me coming back every single day. Worth every penny.' },
  { name: 'Sarah L.',  role: 'Member since 2023', text: 'I was a total beginner and the team made me feel so welcome. Now I\'m competing in local powerlifting meets. BOSS made me believe in myself.' },
];

const Testimonials = () => (
  <section id="testimonials" className="section testimonials-bg">
    <div className="container">
      <AnimatedSection style={{ textAlign: 'center' }}>
        <p className="section-tag" style={{ justifyContent: 'center' }}>Real Results</p>
        <h2 className="section-title">What Our <span className="accent">Members Say</span></h2>
        <div className="red-divider" style={{ margin: '20px auto 30px' }} />
        <p className="section-subtitle" style={{ margin: '0 auto 56px' }}>
          Don't take our word for it. Hear from the people who live the BOSS lifestyle every day.
        </p>
      </AnimatedSection>

      <div className="cards-grid">
        {reviews.map((r, i) => (
          <AnimatedSection key={r.name} delay={i * 0.1} direction={i % 2 === 0 ? 'left' : 'right'}>
            <div className="testimonial-card" style={{ height: '100%' }}>
              <div className="stars">★★★★★</div>
              <p className="testimonial-text">{r.text}</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">{r.name[0]}</div>
                <div>
                  <p className="testimonial-name">{r.name}</p>
                  <p className="testimonial-role">{r.role}</p>
                </div>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

/* ─────────────────────────── CONTACT ─────────────────────────── */
const Contact = () => {
  const [status, setStatus] = React.useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('success');
    e.target.reset();
    setTimeout(() => setStatus(''), 4000);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact-grid">
          <AnimatedSection direction="left">
            <p className="section-tag">Reach Out</p>
            <h2 className="section-title">Get in <span className="accent">Touch</span></h2>
            <div className="red-divider" />
            <p className="section-subtitle" style={{ marginBottom: '40px' }}>
              Ready to start your journey or have questions? Our team is here to help you every step of the way.
            </p>

            {[
              { icon: <MapPin size={20} />, label: 'Location', value: '123 Iron Avenue, Muscle City, MC 10001' },
              { icon: <Phone size={20} />, label: 'Phone', value: '(555) 123-4567' },
              { icon: <Mail size={20} />,  label: 'Email', value: 'info@bossgym.com' },
              { icon: <Clock size={20} />, label: 'Hours', value: 'Mon–Fri: 5AM–11PM  |  Weekends: 6AM–10PM' },
            ].map(item => (
              <div key={item.label} className="contact-item">
                <div className="contact-item-icon">{item.icon}</div>
                <div className="contact-item-text">
                  <p className="label">{item.label}</p>
                  <p className="value">{item.value}</p>
                </div>
              </div>
            ))}
          </AnimatedSection>

          <AnimatedSection direction="right" delay={0.15}>
            <div className="form-card">
              <h3 style={{ marginBottom: '24px' }}>Send a Message</h3>

              {status === 'success' && (
                <div className="success-msg">✓ Message sent! We'll get back to you within 24 hours.</div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>First Name</label>
                    <input className="form-control" type="text" placeholder="John" required />
                  </div>
                  <div className="form-group">
                    <label>Last Name</label>
                    <input className="form-control" type="text" placeholder="Doe" required />
                  </div>
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input className="form-control" type="email" placeholder="you@example.com" required />
                </div>
                <div className="form-group">
                  <label>Subject</label>
                  <input className="form-control" type="text" placeholder="How can we help?" required />
                </div>
                <div className="form-group">
                  <label>Message</label>
                  <textarea className="form-control" rows="5" placeholder="Tell us more..." required></textarea>
                </div>
                <button type="submit" className="btn" style={{ width: '100%', justifyContent: 'center' }}>
                  Send Message <ArrowRight size={18} />
                </button>
              </form>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

/* ─────────────────────────── MAIN EXPORT ─────────────────────────── */
const Home = () => (
  <>
    <Hero />
    <About />
    <Classes />
    <Trainers />
    <Memberships />
    <Schedule />
    <Testimonials />
    <Contact />
  </>
);

export default Home;
