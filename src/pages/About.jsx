import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Compass, Globe, Heart, Map } from 'lucide-react';

export default function About() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="about-page">
      <div className="container-wide">
        {/* Hero */}
        <section className="about-hero">
          <h1 className="about-title">About TravelMate</h1>
          <p className="about-lead">
            We believe that every journey — whether it's a two-week vacation across Japan or a
            quick trip to attend a friend's wedding — deserves thoughtful planning and a sense
            of discovery.
          </p>
        </section>

        {/* Values */}
        <section className="about-values">
          <div className="about-values-grid">
            <div className="about-value-card">
              <div className="about-value-icon">
                <Globe size={28} />
              </div>
              <h3 className="about-value-title">Discover</h3>
              <p className="about-value-text">
                Explore curated destinations from around the world. Get inspired by real places,
                not algorithms.
              </p>
            </div>
            <div className="about-value-card">
              <div className="about-value-icon">
                <Compass size={28} />
              </div>
              <h3 className="about-value-title">Plan</h3>
              <p className="about-value-text">
                Build smart, personalised itineraries that fit your schedule, interests, and
                travel style — not just tourist checklists.
              </p>
            </div>
            <div className="about-value-card">
              <div className="about-value-icon">
                <Map size={28} />
              </div>
              <h3 className="about-value-title">Navigate</h3>
              <p className="about-value-text">
                See your trip on a map, manage your budget, and keep everything organised in
                one place.
              </p>
            </div>
            <div className="about-value-card">
              <div className="about-value-icon">
                <Heart size={28} />
              </div>
              <h3 className="about-value-title">Remember</h3>
              <p className="about-value-text">
                Save the destinations you love. Build a collection of places that matter to you,
                and revisit them anytime.
              </p>
            </div>
          </div>
        </section>

        {/* Philosophy */}
        <section className="about-philosophy">
          <h2 className="about-section-heading">Why TravelMate?</h2>
          <div className="about-philosophy-content">
            <p>
              Most travel planners are built for the ideal vacation. But travel is rarely ideal.
              Sometimes you're visiting a city for a wedding and only have two free days. Sometimes
              you're on a college trip with a tight budget. Sometimes you just want to know what's
              worth seeing in a place you've never heard of.
            </p>
            <p>
              TravelMate is designed for real travellers with real constraints. Tell us where you're
              going, why, and what you care about — and we'll create an itinerary that actually works
              for you.
            </p>
            <p>
              No unnecessary features. No overwhelming dashboards. Just a clean, thoughtful tool that
              helps you make the most of every trip.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="about-cta">
          <h2 className="about-cta-title">Start your next adventure</h2>
          <div className="about-cta-buttons">
            <Link to="/explore" className="btn-primary">Explore Destinations</Link>
            <Link to="/plan" className="btn-secondary">Plan a Trip</Link>
          </div>
        </section>
      </div>

      <style>{`
        .about-page {
          min-height: 70vh;
        }

        .about-hero {
          padding: 4rem 0 3rem;
          max-width: 680px;
        }

        @media (min-width: 768px) {
          .about-hero {
            padding: 5rem 0 4rem;
          }
        }

        .about-title {
          font-family: var(--font-heading);
          font-size: 2.5rem;
          font-weight: 700;
          margin-bottom: 1.25rem;
        }

        @media (min-width: 768px) {
          .about-title {
            font-size: 3rem;
          }
        }

        .about-lead {
          font-size: 1.15rem;
          line-height: 1.7;
          color: var(--color-text-secondary);
        }

        .about-values {
          padding: 2rem 0 4rem;
        }

        .about-values-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }

        @media (min-width: 640px) {
          .about-values-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        .about-value-card {
          background: var(--color-surface);
          border: 1px solid var(--color-border-light);
          border-radius: var(--radius-lg);
          padding: 2rem 1.5rem;
        }

        .about-value-icon {
          width: 52px;
          height: 52px;
          border-radius: 50%;
          background: var(--color-olive-bg);
          color: var(--color-olive);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.25rem;
        }

        .about-value-title {
          font-family: var(--font-heading);
          font-size: 1.15rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
        }

        .about-value-text {
          font-size: 0.92rem;
          color: var(--color-text-secondary);
          line-height: 1.6;
        }

        .about-philosophy {
          padding: 3rem 0;
          border-top: 1px solid var(--color-border-light);
        }

        .about-section-heading {
          font-family: var(--font-heading);
          font-size: 1.75rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
        }

        .about-philosophy-content {
          max-width: 640px;
        }

        .about-philosophy-content p {
          font-size: 1.02rem;
          line-height: 1.75;
          color: var(--color-text-secondary);
          margin-bottom: 1.25rem;
        }

        .about-cta {
          text-align: center;
          padding: 3rem 0 4rem;
          border-top: 1px solid var(--color-border-light);
        }

        .about-cta-title {
          font-family: var(--font-heading);
          font-size: 1.75rem;
          margin-bottom: 1.5rem;
        }

        .about-cta-buttons {
          display: flex;
          gap: 0.75rem;
          justify-content: center;
          flex-wrap: wrap;
        }
      `}</style>
    </main>
  );
}
