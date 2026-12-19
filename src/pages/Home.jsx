import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import CustomPack from './CustomPack';
import FeedbackSection from '../components/FeedbackSection';

const cities = [
  'Chennai', 'Coimbatore', 'Salem', 'Madurai', 'Trichy',
  'Bangalore', 'Hyderabad', 'Mumbai', 'Pune', 'Delhi',
  'Kochi', 'Thiruvananthapuram', 'Vizag', 'Mysore', 'Tirupati'
];

const services = [
  {
    id: 'airport',
    label: 'Airport',
    title: 'Airport Transfers',
    desc: "Enjoy comfortable and hassle-free airport journeys with Ottuner's professional acting driver services in Chennai. Our experienced drivers ensure punctual pickups and drop-offs for early morning flights and late-night arrivals.",
    features: [
      'Flight timing aware pickup',
      'Meet & greet at arrivals',
      'Fixed pricing, no meter',
      'All major airports covered',
    ],
  },
  {
    id: 'outstation',
    label: 'Outstation',
    title: 'Outstation Trips',
    desc: 'Intercity and long-distance travel with experienced highway drivers. Multi-day trips with overnight stay arrangements available.',
    features: [
      'Highway-experienced drivers',
      'Multi-day trip support',
      'Flexible rest stops',
      'One-way & round-trip options',
    ],
  },
  {
    id: 'daily',
    label: 'Daily',
    title: 'Daily Commute',
    desc: 'Regular driver for your daily office commute or personal errands. Hire for a few hours or a full day.',
    features: [
      'Hourly or full-day booking',
      'Consistent assigned driver',
      'Flexible scheduling',
      'Perfect for errands & appointments',
    ],
  },
  {
    id: 'night',
    label: 'Night',
    title: 'Night Drives',
    desc: 'Late-night driving when you are tired, unwell, or simply want to get home safe. Available past midnight.',
    features: [
      'Available past midnight',
      'Safety-trained drivers',
      'Direct home drop',
      'No surge pricing at night',
    ],
  },
];

function CityTicker() {
  const trackRef = useRef(null);
  const offsetRef = useRef(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let raf;
    const speed = 0.5;
    const animate = () => {
      offsetRef.current -= speed;
      const halfWidth = track.scrollWidth / 2;
      if (Math.abs(offsetRef.current) >= halfWidth) {
        offsetRef.current = 0;
      }
      track.style.transform = `translateX(${offsetRef.current}px)`;
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, []);

  const renderSet = () => cities.map((city, i) => (
    <span className="ticker-item" key={i}>
      {city}
      <span className="ticker-dot" />
    </span>
  ));
  return (
    <div className="ticker-strip">
      <div className="ticker-track" ref={trackRef}>
        <div className="ticker-set">{renderSet()}</div>
        <div className="ticker-set">{renderSet()}</div>
      </div>
    </div>
  );
}

export default function Home() {
  const [activeTab, setActiveTab] = useState('airport');
  const active = services.find((s) => s.id === activeTab);

  return (
    <>
      {/* Hero */}
      <HeroSection />

      {/* City Ticker */}
      <CityTicker />

      {/* Services */}
      <section className="services-section" id="services">
        <div style={{ maxWidth: 'var(--max-w)', margin: '0 auto' }}>
          <div className="services-tabs">
            {services.map((s) => (
              <button
                key={s.id}
                className={`services-tab ${activeTab === s.id ? 'active' : ''}`}
                onClick={() => setActiveTab(s.id)}
              >
                {s.label}
              </button>
            ))}
          </div>
          {active && (
            <div className="service-detail">
              <div className="service-detail-header">
                <div className="service-header-info">
                  <h3 className="service-title">{active.title}</h3>
                  <p className="service-description">{active.desc}</p>
                </div>
                <div className="service-header-action">
                  <Link to="/booking-form" className="btn btn-primary btn-lg service-book-btn">
                    <span>Book now</span>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>

              <div className="service-features-grid">
                {active.features.map((f) => (
                  <div className="service-feature-card" key={f}>
                    <div className="service-feature-check">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#EAA428" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <span className="service-feature-text">{f}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Driver Packages */}
      <CustomPack />

      {/* Why Choose Ottuner */}
      <section className="px-4 py-8 sm:px-6 sm:py-10" style={{ background: 'var(--surface)' }} aria-labelledby="why-choose-title">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-2xl border border-line-light bg-paper px-6 py-9 shadow-[0_4px_20px_rgba(0,0,0,0.04)] sm:px-12 sm:py-11">
            <h2
              id="why-choose-title"
              className="text-center font-display text-3xl font-bold text-[#0F172A] sm:text-4xl"
            >
              Why Choose Ottuner for Acting Driver Services in Chennai?
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-[#475569] sm:text-lg text-justify">
              Ottuner is your trusted choice for professional acting driver services in Chennai. We connect customers with professional acting drivers who make everyday travel comfortable, safe, and convenient. Whether you need personal driver services for family trips, temporary driver services for short-term requirements, or experienced drivers in Chennai for daily transportation, Ottuner focuses on reliability, punctuality, and customer satisfaction. Choose Ottuner for dependable driving support and enjoy a stress-free journey every time.
            </p>
          </div>
        </div>
      </section>

      {/* Feedback */}
      <FeedbackSection />

      {/* CTA */}
      <section className="cta-section">
        <h2>Need a driver today?</h2>
        <p>Call us or book online. Available 24/7 across India.</p>
        <div className="cta-phone">
          <a href="tel:8508646426">8508646426</a>
        </div>
        <div className="cta-buttons">
          <Link to="/booking-form" className="btn btn-ghost btn-lg" style={{ background: 'var(--paper)', color: 'var(--asphalt)' }}>Book a driver</Link>
          <Link to="/contact" className="btn btn-ghost btn-lg">Contact us</Link>
        </div>
      </section>
    </>
  );
}
