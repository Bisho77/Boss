import React from 'react';
import { Dumbbell, Camera, MessageCircle, Globe, Play } from 'lucide-react';

const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer-grid">
        {/* Brand */}
        <div className="footer-brand">
          <div className="logo">
            <Dumbbell color="#e60000" size={22} />
            <span>BOSS</span><span style={{ color: '#555' }}>GYM</span>
          </div>
          <p>Forging champions since 2020. Come in with a goal. Leave with a legacy.</p>
          <div style={{ display: 'flex', gap: '14px', marginTop: '20px' }}>
            {[Camera, MessageCircle, Globe, Play].map((Icon, i) => (
              <div key={i} style={{
                width: 36, height: 36, borderRadius: '8px',
                background: 'rgba(255,255,255,0.06)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', transition: 'all 0.3s'
              }}
                onMouseEnter={e => e.currentTarget.style.background = '#e60000'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.06)'}
              >
                <Icon size={16} color="#ccc" />
              </div>
            ))}
          </div>
        </div>

        {/* Links */}
        <div>
          <h4>Pages</h4>
          <ul className="footer-links">
            {['Home', 'About', 'Classes', 'Trainers', 'Memberships', 'Schedule'].map(link => (
              <li key={link}><a href={`/#${link.toLowerCase()}`}>{link}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Support</h4>
          <ul className="footer-links">
            {['Testimonials', 'Contact', 'Login', 'Sign Up', 'FAQ', 'Privacy'].map(link => (
              <li key={link}><a href="#">{link}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Opening Hours</h4>
          <ul className="footer-links">
            <li><a href="#">Mon–Fri: 5:00 AM – 11:00 PM</a></li>
            <li><a href="#">Saturday: 6:00 AM – 10:00 PM</a></li>
            <li><a href="#">Sunday: 7:00 AM – 8:00 PM</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <span>&copy; {new Date().getFullYear()} BOSS Gym. All rights reserved.</span>
        <span>Built for Champions.</span>
      </div>
    </div>
  </footer>
);

export default Footer;
