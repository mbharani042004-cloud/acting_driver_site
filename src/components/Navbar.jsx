import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Phone } from 'lucide-react';
import Logo from './Logo';
import './Navbar.css';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isHomeActive = location.pathname === '/' && !location.hash;
  const isSectionActive = (hash) => location.pathname === '/' && location.hash === hash;
  const isRouteActive = (path) => location.pathname === path;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSectionLink = (sectionId) => {
    setOpen(false);
    if (location.pathname === '/') {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.history.replaceState(null, '', `/#${sectionId}`);
        return;
      }
    }
    navigate(`/#${sectionId}`);
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="nav-inner">
        <Link to="/" className="navbar-logo" aria-label="Ottuner Home" onClick={() => setOpen(false)}>
          <Logo variant="navbar" />
        </Link>

        <ul className={`nav-links ${open ? 'open' : ''}`}>
          <li>
            <Link
              to="/"
              className={isHomeActive ? 'active' : ''}
              onClick={() => {
                setOpen(false);
                if (location.pathname === '/') {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
            >
              Home
            </Link>
          </li>
          <li>
            <button
              type="button"
              className={isSectionActive('#services') ? 'active' : ''}
              onClick={() => handleSectionLink('services')}
            >
              Services
            </button>
          </li>
          <li>
            <button
              type="button"
              className={isSectionActive('#pricing') ? 'active' : ''}
              onClick={() => handleSectionLink('pricing')}
            >
              Pricing
            </button>
          </li>
          <li>
            <Link
              to="/reviews"
              className={isRouteActive('/reviews') ? 'active' : ''}
              onClick={() => setOpen(false)}
            >
              Reviews
            </Link>
          </li>
          <li>
            <button
              type="button"
              className={isSectionActive('#faq') ? 'active' : ''}
              onClick={() => handleSectionLink('faq')}
            >
              FAQ
            </button>
          </li>

          {/* Secondary routes available inside mobile drawer */}
          <li className="nav-mobile-only">
            <Link to="/about" className={isRouteActive('/about') ? 'active' : ''} onClick={() => setOpen(false)}>
              About Us
            </Link>
          </li>
          <li className="nav-mobile-only">
            <Link to="/booking-form" className={isRouteActive('/booking-form') ? 'active' : ''} onClick={() => setOpen(false)}>
              Full Booking Form
            </Link>
          </li>
          <li className="nav-mobile-only">
            <Link to="/agency-form" className={isRouteActive('/agency-form') ? 'active' : ''} onClick={() => setOpen(false)}>
              Driver Registration
            </Link>
          </li>
          <li className="nav-mobile-only">
            <Link to="/contact" className={isRouteActive('/contact') ? 'active' : ''} onClick={() => setOpen(false)}>
              Contact
            </Link>
          </li>
        </ul>

        <div className="nav-right">
          <Link to="/booking-form" className="nav-book-btn" onClick={() => setOpen(false)}>
            Book a driver
          </Link>
          <a href="tel:8508646426" className="nav-phone-pill" aria-label="Call Ottuner on 85086 46426">
            <Phone className="w-4 h-4" />
            <span>85086 46426</span>
          </a>
        </div>

        <button
          type="button"
          className={`hamburger ${open ? 'open' : ''}`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </nav>
  );
}
