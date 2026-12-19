import { Link } from 'react-router-dom';

export default function About() {
  return (
    <>
      <section style={{ padding: '72px 24px 56px', background: 'var(--paper)', borderBottom: '1px solid var(--border-light)', textAlign: 'center' }}>
        <div style={{ maxWidth: '820px', margin: '0 auto' }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.8rem', fontWeight: 700, lineHeight: 1.15, marginBottom: '20px', color: 'var(--text)' }}>
            About Ottuner – Professional Acting Driver Services in Chennai
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.06rem', lineHeight: 1.8, marginBottom: '16px' }}>
            Ottuner is dedicated to making everyday travel easier, safer, and more comfortable by providing reliable acting driver services in Chennai. We understand that finding a trustworthy and experienced driver is important for every journey. Our goal is to connect customers with professional acting drivers who provide convenient transportation solutions for personal, family, and business travel.
          </p>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.06rem', lineHeight: 1.8 }}>
            At Ottuner, we focus on customer satisfaction, punctuality, driving experience, and dependable service. Whether you need a driver for daily transportation, occasional travel, or special requirements, we aim to make your journey smooth and stress-free.
          </p>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--paper)' }}>
        <div className="trust-grid" style={{ maxWidth: 'var(--max-w)', margin: '0 auto' }}>
          <div>
            <div className="section-header" style={{ marginBottom: '20px' }}>
              <h2>Our Mission – Making Every Journey Comfortable</h2>
            </div>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '14px', lineHeight: 1.8 }}>
              Our mission is to provide convenient and dependable driving assistance that meets different customer needs. Through our personal driver services and temporary driver services, we aim to make transportation simple and accessible. We believe every customer deserves a comfortable travel experience with reliable driving support.
            </p>
            <div className="verification-steps" style={{ marginTop: '32px' }}>
              <h3 style={{ marginBottom: '12px' }}>Experienced Drivers in Chennai for Your Needs</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '28px', lineHeight: 1.8 }}>
                Finding experienced drivers in Chennai becomes easier with Ottuner. We focus on providing convenient driver solutions for daily travel, personal transportation, and business requirements.
              </p>
              <div className="step-list">
                <div className="step-item">
                  <div className="step-num" style={{ background: 'var(--verified)', borderColor: 'var(--verified)', color: 'white' }}>&#10003;</div>
                  <div className="step-text">
                    <h4>Rigorous driver verification</h4>
                    <p>Every driver passes license verification, background checks, and a skill assessment.</p>
                  </div>
                </div>
                <div className="step-item">
                  <div className="step-num" style={{ background: 'var(--verified)', borderColor: 'var(--verified)', color: 'white' }}>&#10003;</div>
                  <div className="step-text">
                    <h4>Real accountability</h4>
                    <p>Every trip is tracked. Ratings and reviews come from actual completed bookings.</p>
                  </div>
                </div>
                <div className="step-item">
                  <div className="step-num" style={{ background: 'var(--verified)', borderColor: 'var(--verified)', color: 'white' }}>&#10003;</div>
                  <div className="step-text">
                    <h4>24/7 availability</h4>
                    <p>Day or night, weekday or weekend — book whenever you need, including past midnight.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div>
            <div className="driver-id-card" style={{ maxWidth: '100%' }}>
              <div className="driver-id-header">
                <div className="driver-avatar">&#128100;</div>
                <div className="driver-info">
                  <h4>Rajesh Kumar <span className="verified-badge">&#10003;</span></h4>
                  <p>Chennai</p>
                </div>
              </div>
              <div className="driver-stats">
                <div className="driver-stat">
                  <div className="driver-stat-num">6</div>
                  <div className="driver-stat-label">month</div>
                </div>
                <div className="driver-stat">
                  <div className="driver-stat-num">150</div>
                  <div className="driver-stat-label">Trips</div>
                </div>
                <div className="driver-stat">
                  <div className="driver-stat-num">4.9</div>
                  <div className="driver-stat-label">Rating</div>
                </div>
              </div>
              <div className="driver-id-footer">
                <span>Ottuner verified driver</span>

              </div>
            </div>
            <div className="driver-id-card" style={{ maxWidth: '100%', marginTop: '16px' }}>
              <div className="driver-id-header">
                <div className="driver-avatar">&#128100;</div>
                <div className="driver-info">
                  <h4>Suresh Murugan <span className="verified-badge">&#10003;</span></h4>
                  <p>Chennai</p>
                </div>
              </div>
              <div className="driver-stats">
                <div className="driver-stat">
                  <div className="driver-stat-num">1</div>
                  <div className="driver-stat-label">Years</div>
                </div>
                <div className="driver-stat">
                  <div className="driver-stat-num">50</div>
                  <div className="driver-stat-label">Trips</div>
                </div>
                <div className="driver-stat">
                  <div className="driver-stat-num">4.8</div>
                  <div className="driver-stat-label">Rating</div>
                </div>
              </div>
              <div className="driver-id-footer">
                <span>Ottuner verified driver</span>
                <span className="id-badge">OD-3297</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <h2>Ready to book?</h2>
        <p>Verified drivers, available now.</p>
        <div className="cta-buttons">
          <Link to="/booking-form" className="btn btn-primary btn-lg">Book a driver</Link>
          <Link to="/contact" className="btn btn-ghost btn-lg">Contact us</Link>
        </div>
      </section>
    </>
  );
}
