import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container-wide footer-inner">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span className="footer-logo-icon">✦</span>
              <span className="footer-logo-text">TravelMate</span>
            </Link>
            <p className="footer-tagline">
              Discover destinations. Plan smart itineraries. Travel your way.
            </p>
            <div className="footer-social">
              <a href="#" aria-label="Instagram" className="footer-social-link">Instagram</a>
              <a href="#" aria-label="Twitter" className="footer-social-link">Twitter</a>
              <a href="#" aria-label="YouTube" className="footer-social-link">YouTube</a>
            </div>
          </div>

          {/* Links */}
          <div className="footer-links-group">
            <h4 className="footer-links-title">Explore</h4>
            <Link to="/explore" className="footer-link">Destinations</Link>
            <Link to="/explore" className="footer-link">Categories</Link>
            <Link to="/explore" className="footer-link">Travel Guides</Link>
          </div>

          <div className="footer-links-group">
            <h4 className="footer-links-title">Plan</h4>
            <Link to="/plan" className="footer-link">Plan a Trip</Link>
            <Link to="/trips" className="footer-link">My Trips</Link>
            <Link to="/saved" className="footer-link">Saved</Link>
          </div>

          <div className="footer-links-group">
            <h4 className="footer-links-title">Company</h4>
            <Link to="/about" className="footer-link">About</Link>
            <a href="#" className="footer-link">Privacy</a>
            <a href="#" className="footer-link">Terms</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} TravelMate. Made with care for travellers everywhere.</p>
        </div>
      </div>

      <style>{`
        .site-footer {
          background: var(--color-text);
          color: rgba(255, 255, 255, 0.7);
          padding: 4rem 0 2rem;
          margin-top: var(--spacing-section);
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.5rem;
        }

        @media (min-width: 640px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (min-width: 768px) {
          .footer-grid {
            grid-template-columns: 2fr 1fr 1fr 1fr;
            gap: 3rem;
          }
        }

        .footer-logo {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          text-decoration: none;
          margin-bottom: 1rem;
        }

        .footer-logo-icon {
          font-size: 1.1rem;
          color: var(--color-terracotta-light);
        }

        .footer-logo-text {
          font-family: var(--font-heading);
          font-size: 1.25rem;
          font-weight: 600;
          color: white;
        }

        .footer-tagline {
          font-size: 0.9rem;
          line-height: 1.6;
          margin-bottom: 1.5rem;
          max-width: 280px;
        }

        .footer-social {
          display: flex;
          gap: 1.25rem;
        }

        .footer-social-link {
          font-size: 0.85rem;
          color: rgba(255, 255, 255, 0.5);
          text-decoration: none;
          transition: color var(--transition-fast);
        }

        .footer-social-link:hover {
          color: white;
        }

        .footer-links-title {
          font-family: var(--font-body);
          font-size: 0.8rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: rgba(255, 255, 255, 0.4);
          margin-bottom: 1rem;
        }

        .footer-links-group {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }

        .footer-link {
          font-size: 0.9rem;
          color: rgba(255, 255, 255, 0.65);
          text-decoration: none;
          transition: color var(--transition-fast);
        }

        .footer-link:hover {
          color: white;
        }

        .footer-bottom {
          margin-top: 3rem;
          padding-top: 1.5rem;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          text-align: center;
        }

        .footer-bottom p {
          font-size: 0.82rem;
          color: rgba(255, 255, 255, 0.35);
        }
      `}</style>
    </footer>
  );
}
