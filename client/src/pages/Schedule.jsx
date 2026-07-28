import React from 'react';
import AnimatedSection from '../components/AnimatedSection';

const Schedule = () => {
  return (
    <div>
      <header className="page-header">
        <h1>Class <span>Schedule</span></h1>
      </header>
      <section className="section container">
        <AnimatedSection>
          <div className="card" style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', minWidth: '600px', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--accent-primary)' }}>
                  <th style={{ padding: '15px' }}>Time</th>
                  <th style={{ padding: '15px' }}>Monday</th>
                  <th style={{ padding: '15px' }}>Wednesday</th>
                  <th style={{ padding: '15px' }}>Friday</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid #333' }}>
                  <td style={{ padding: '15px', color: 'var(--accent-primary)' }}>06:00 AM</td>
                  <td style={{ padding: '15px' }}>HIIT Burn</td>
                  <td style={{ padding: '15px' }}>Yoga Flow</td>
                  <td style={{ padding: '15px' }}>Powerlifting</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #333' }}>
                  <td style={{ padding: '15px', color: 'var(--accent-primary)' }}>12:00 PM</td>
                  <td style={{ padding: '15px' }}>Boxing</td>
                  <td style={{ padding: '15px' }}>HIIT Burn</td>
                  <td style={{ padding: '15px' }}>Yoga Flow</td>
                </tr>
                <tr>
                  <td style={{ padding: '15px', color: 'var(--accent-primary)' }}>06:00 PM</td>
                  <td style={{ padding: '15px' }}>Powerlifting</td>
                  <td style={{ padding: '15px' }}>Boxing</td>
                  <td style={{ padding: '15px' }}>HIIT Burn</td>
                </tr>
              </tbody>
            </table>
          </div>
        </AnimatedSection>
      </section>
    </div>
  );
};

export default Schedule;
