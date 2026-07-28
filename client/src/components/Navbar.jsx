import React, { useState, useEffect } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { Dumbbell, Menu, X } from 'lucide-react';

const navItems = [
  { label: 'Home',         href: '/#home' },
  { label: 'About',        href: '/#about' },
  { label: 'Classes',      href: '/#classes' },
  { label: 'Trainers',     href: '/#trainers' },
  { label: 'Memberships',  href: '/#memberships' },
  { label: 'Schedule',     href: '/#schedule' },
  { label: 'Testimonials', href: '/#testimonials' },
  { label: 'Contact',      href: '/#contact' },
];

const Navbar = ({ user, setUser }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUser(null);
    navigate('/');
  };

  const scrollTo = (href) => {
    setMobileOpen(false);
    const id = href.replace('/#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="inner">
          {/* Logo */}
          <RouterLink to="/" className="logo">
            <Dumbbell color="#e60000" size={26} />
            <span>BOSS</span><span style={{ color: '#666' }}>GYM</span>
          </RouterLink>

          {/* Desktop nav */}
          <div className="nav-links">
            {navItems.map(item => (
              <a key={item.label} href={item.href} onClick={(e) => { e.preventDefault(); scrollTo(item.href); }}>
                {item.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="nav-ctas">
            {user ? (
              <>
                <span style={{ color: '#999', fontSize: '0.85rem' }}>Hi, {user.name}</span>
                <button className="btn btn-ghost" onClick={handleLogout} style={{ padding: '9px 20px', fontSize: '0.85rem' }}>Logout</button>
              </>
            ) : (
              <>
                <RouterLink to="/login" className="btn btn-ghost" style={{ padding: '9px 20px', fontSize: '0.85rem' }}>Login</RouterLink>
                <RouterLink to="/signup" className="btn" style={{ padding: '9px 20px', fontSize: '0.85rem' }}>Join Now</RouterLink>
              </>
            )}
          </div>

          {/* Hamburger */}
          <button className="hamburger" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
            {mobileOpen ? <X size={24} color="#fff" /> : <Menu size={24} color="#fff" />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div style={{
            position: 'absolute', top: '100%', left: 0, right: 0,
            background: 'rgba(10,10,10,0.97)', backdropFilter: 'blur(20px)',
            borderBottom: '1px solid rgba(230,0,0,0.2)',
            padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '4px'
          }}>
            {navItems.map(item => (
              <a key={item.label} href={item.href}
                onClick={(e) => { e.preventDefault(); scrollTo(item.href); }}
                style={{ padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.04)', color: '#ccc', fontWeight: 500 }}
              >
                {item.label}
              </a>
            ))}
            <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
              {user ? (
                <button className="btn btn-ghost" onClick={handleLogout} style={{ flex: 1 }}>Logout</button>
              ) : (
                <>
                  <RouterLink to="/login" className="btn btn-ghost" style={{ flex: 1, textAlign: 'center' }}>Login</RouterLink>
                  <RouterLink to="/signup" className="btn" style={{ flex: 1, textAlign: 'center' }}>Join Now</RouterLink>
                </>
              )}
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
