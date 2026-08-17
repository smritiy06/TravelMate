import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Heart, User, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const linkClass = ({ isActive }) =>
    `nav-link ${isActive ? 'nav-link-active' : ''}`;

  return (
    <header
      className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}
      role="banner"
    >
      <div className="container-wide navbar-inner">
        {/* Logo */}
        <Link to="/" className="navbar-logo" aria-label="TravelMate Home">
          <span className="navbar-logo-icon">✦</span>
          <span className="navbar-logo-text">TravelMate</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="navbar-nav" aria-label="Main navigation">
          <NavLink to="/explore" className={linkClass}>Explore</NavLink>
          <NavLink to="/plan" className={linkClass}>Plan a Trip</NavLink>
          <NavLink to="/trips" className={linkClass}>My Trips</NavLink>
          <NavLink to="/about" className={linkClass}>About</NavLink>
        </nav>

        {/* Right Actions */}
        <div className="navbar-actions">
          <NavLink to="/saved" className="navbar-icon-btn" aria-label="Saved items" title="Saved">
            <Heart size={20} />
          </NavLink>
          <button className="btn-secondary navbar-signin" aria-label="Sign in">
            <User size={16} />
            <span>Sign In</span>
          </button>

          {/* Mobile Toggle */}
          <button
            className="navbar-mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="navbar-mobile-menu" role="navigation" aria-label="Mobile navigation">
          <NavLink to="/explore" className={linkClass}>Explore</NavLink>
          <NavLink to="/plan" className={linkClass}>Plan a Trip</NavLink>
          <NavLink to="/trips" className={linkClass}>My Trips</NavLink>
          <NavLink to="/about" className={linkClass}>About</NavLink>
          <NavLink to="/saved" className={linkClass}>Saved</NavLink>
          <hr />
          <button className="btn-secondary" style={{ width: '100%' }}>
            <User size={16} />
            <span>Sign In</span>
          </button>
        </div>
      )}

      <style>{`
        .navbar {
          position: sticky;
          top: 0;
          z-index: 100;
          background: var(--color-bg);
          transition: box-shadow var(--transition-base), background var(--transition-base);
        }

        .navbar-scrolled {
          box-shadow: var(--shadow-nav);
          background: rgba(250, 248, 245, 0.95);
          backdrop-filter: blur(8px);
        }

        .navbar-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 72px;
        }

        .navbar-logo {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          text-decoration: none;
          flex-shrink: 0;
        }

        .navbar-logo-icon {
          font-size: 1.25rem;
          color: var(--color-olive);
        }

        .navbar-logo-text {
          font-family: var(--font-heading);
          font-size: 1.35rem;
          font-weight: 600;
          color: var(--color-text);
          letter-spacing: -0.01em;
        }

        .navbar-nav {
          display: none;
          align-items: center;
          gap: 2rem;
        }

        @media (min-width: 768px) {
          .navbar-nav {
            display: flex;
          }
        }

        .nav-link {
          font-size: 0.9rem;
          font-weight: 450;
          color: var(--color-text-secondary);
          text-decoration: none;
          padding: 0.25rem 0;
          position: relative;
          transition: color var(--transition-fast);
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 0;
          height: 1.5px;
          background: var(--color-olive);
          transition: width var(--transition-base);
        }

        .nav-link:hover {
          color: var(--color-text);
        }

        .nav-link:hover::after,
        .nav-link-active::after {
          width: 100%;
        }

        .nav-link-active {
          color: var(--color-text);
        }

        .navbar-actions {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .navbar-icon-btn {
          display: none;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          color: var(--color-text-secondary);
          transition: color var(--transition-fast), background var(--transition-fast);
          text-decoration: none;
        }

        @media (min-width: 768px) {
          .navbar-icon-btn {
            display: flex;
          }
        }

        .navbar-icon-btn:hover {
          color: var(--color-terracotta);
          background: var(--color-terracotta-bg);
        }

        .navbar-signin {
          display: none;
          padding: 0.5rem 1rem;
          font-size: 0.85rem;
        }

        @media (min-width: 768px) {
          .navbar-signin {
            display: inline-flex;
          }
        }

        .navbar-mobile-toggle {
          display: flex;
          align-items: center;
          justify-content: center;
          background: none;
          border: none;
          padding: 0.5rem;
          color: var(--color-text);
        }

        @media (min-width: 768px) {
          .navbar-mobile-toggle {
            display: none;
          }
        }

        .navbar-mobile-menu {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          padding: 1rem 1.5rem 1.5rem;
          border-top: 1px solid var(--color-border-light);
          animation: slideDown 0.2s ease;
        }

        .navbar-mobile-menu .nav-link {
          padding: 0.75rem 0;
          font-size: 1rem;
        }

        .navbar-mobile-menu hr {
          border: none;
          border-top: 1px solid var(--color-border-light);
          margin: 0.5rem 0;
        }

        @media (min-width: 768px) {
          .navbar-mobile-menu {
            display: none;
          }
        }

        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </header>
  );
}
