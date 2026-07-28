import React from 'react';
import AnimatedSection from '../components/AnimatedSection';

const Contact = () => {
  return (
    <div>
      <header className="page-header">
        <h1>Contact <span>Us</span></h1>
      </header>
      <section className="section container">
        <AnimatedSection>
          <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Get in Touch</h2>
            <form onSubmit={(e) => { e.preventDefault(); alert('Message sent!'); }}>
              <div className="form-group">
                <label>Name</label>
                <input type="text" className="form-control" required />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" className="form-control" required />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea className="form-control" rows="5" required></textarea>
              </div>
              <button type="submit" className="btn" style={{ width: '100%' }}>Send Message</button>
            </form>
          </div>
        </AnimatedSection>
      </section>
    </div>
  );
};

export default Contact;
