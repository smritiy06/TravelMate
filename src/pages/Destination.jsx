import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Clock, Calendar, Star, Compass, Heart, ArrowLeft, Lightbulb } from 'lucide-react';
import { getDestinationById } from '../data/destinations.js';
import { useSavedItems } from '../hooks/useSavedItems.js';
import { isItemSaved } from '../utils/storage.js';

export default function Destination() {
  const { id } = useParams();
  const dest = getDestinationById(id);
  const { toggleSave } = useSavedItems();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!dest) {
    return (
      <main className="container-wide" style={{ padding: '6rem 1.5rem', textAlign: 'center' }}>
        <h1 className="section-heading">Destination not found</h1>
        <p className="section-subheading" style={{ margin: '1rem auto 2rem' }}>
          We couldn't find this destination. Try exploring our collection.
        </p>
        <Link to="/explore" className="btn-primary">Browse Destinations</Link>
      </main>
    );
  }

  const saved = isItemSaved(dest.id, 'destination');

  return (
    <main className="dest-page">
      {/* Hero */}
      <section className="dest-hero">
        <img src={dest.heroImage} alt={dest.name} className="dest-hero-img" />
        <div className="dest-hero-overlay" />
        <div className="container-wide dest-hero-content">
          <Link to="/explore" className="dest-back-link">
            <ArrowLeft size={16} /> Back to Explore
          </Link>
          <div className="dest-hero-info">
            <span className="tag" style={{ background: 'rgba(255,255,255,0.9)', marginBottom: '0.75rem' }}>{dest.category}</span>
            <h1 className="dest-hero-title">{dest.name}</h1>
            <div className="dest-hero-meta">
              <span><MapPin size={16} /> {dest.country}</span>
              <span><Clock size={16} /> {dest.suggestedDuration}</span>
              <span><Calendar size={16} /> {dest.bestTimeToVisit}</span>
            </div>
          </div>
        </div>
      </section>

      <div className="container-wide dest-content">
        {/* About + Actions */}
        <div className="dest-intro">
          <div className="dest-intro-text">
            <h2 className="dest-section-title">About {dest.name}</h2>
            <p className="dest-description">{dest.description}</p>
          </div>
          <div className="dest-intro-actions">
            <Link to={`/plan?destination=${dest.id}`} className="btn-primary" style={{ width: '100%' }}>
              <Compass size={18} /> Plan a Trip Here
            </Link>
            <button
              className="btn-secondary"
              style={{ width: '100%' }}
              onClick={() => toggleSave({ id: dest.id, type: 'destination', name: dest.name, country: dest.country, image: dest.image, category: dest.category })}
            >
              <Heart size={18} fill={saved ? 'currentColor' : 'none'} />
              {saved ? 'Saved' : 'Save Destination'}
            </button>
          </div>
        </div>

        {/* Quick Info */}
        <div className="dest-quick-info">
          <div className="dest-info-card">
            <span className="dest-info-label">Best time to visit</span>
            <span className="dest-info-value">{dest.bestTimeToVisit}</span>
          </div>
          <div className="dest-info-card">
            <span className="dest-info-label">Suggested duration</span>
            <span className="dest-info-value">{dest.suggestedDuration}</span>
          </div>
          <div className="dest-info-card">
            <span className="dest-info-label">Currency</span>
            <span className="dest-info-value">{dest.currency}</span>
          </div>
          <div className="dest-info-card">
            <span className="dest-info-label">Language</span>
            <span className="dest-info-value">{dest.language}</span>
          </div>
        </div>

        {/* Highlights */}
        <div className="dest-highlights">
          <h2 className="dest-section-title">Highlights</h2>
          <div className="dest-highlights-list">
            {dest.highlights.map((h, i) => (
              <span key={i} className="tag">{h}</span>
            ))}
          </div>
        </div>

        {/* Top Attractions */}
        <div className="dest-attractions">
          <h2 className="dest-section-title">Top Attractions</h2>
          <div className="dest-attractions-grid">
            {dest.topAttractions.map((attr, i) => (
              <div key={i} className="attr-card card">
                <div className="attr-card-img-wrapper">
                  <img src={attr.image} alt={attr.name} className="attr-card-img" loading="lazy" />
                </div>
                <div className="attr-card-content">
                  <h3 className="attr-card-name">{attr.name}</h3>
                  <p className="attr-card-desc">{attr.description}</p>
                  <div className="attr-card-meta">
                    <span><Clock size={13} /> {attr.duration}</span>
                    <span>{attr.cost}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Things to Do */}
        <div className="dest-things">
          <h2 className="dest-section-title">Things to Do</h2>
          <div className="dest-things-list">
            {dest.thingsToDo.map((thing, i) => (
              <div key={i} className="thing-item">
                <Star size={14} className="thing-icon" />
                <span className="thing-name">{thing.name}</span>
                <span className="tag thing-type">{thing.type}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Travel Tips */}
        <div className="dest-tips">
          <h2 className="dest-section-title">
            <Lightbulb size={22} /> Travel Tips
          </h2>
          <ul className="dest-tips-list">
            {dest.travelTips.map((tip, i) => (
              <li key={i} className="dest-tip-item">{tip}</li>
            ))}
          </ul>
        </div>

        {/* Sample Itinerary */}
        <div className="dest-sample-itin">
          <h2 className="dest-section-title">Sample Itinerary</h2>
          <div className="dest-sample-days">
            {dest.sampleItinerary.map((day, i) => (
              <div key={i} className="sample-day">
                <div className="sample-day-header">
                  <span className="sample-day-num">Day {day.day}</span>
                  <span className="sample-day-title">{day.title}</span>
                </div>
                <ul className="sample-day-activities">
                  {day.activities.map((act, j) => (
                    <li key={j}>{act}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Final CTA */}
        <div className="dest-final-cta">
          <h2 className="dest-section-title" style={{ textAlign: 'center' }}>
            Ready to visit {dest.name}?
          </h2>
          <p style={{ textAlign: 'center', color: 'var(--color-text-secondary)', marginBottom: '1.5rem' }}>
            Create a personalised itinerary tailored to your interests and schedule
          </p>
          <div style={{ textAlign: 'center' }}>
            <Link to={`/plan?destination=${dest.id}`} className="btn-primary">
              <Compass size={18} /> Plan a Trip to {dest.name}
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        .dest-hero {
          position: relative;
          height: 55vh;
          min-height: 380px;
          max-height: 550px;
          overflow: hidden;
        }

        .dest-hero-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .dest-hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.15) 50%, rgba(0,0,0,0.3) 100%);
        }

        .dest-hero-content {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding-top: 2rem;
          padding-bottom: 2.5rem;
        }

        .dest-back-link {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          color: rgba(255,255,255,0.8);
          font-size: 0.88rem;
          text-decoration: none;
          transition: color var(--transition-fast);
        }

        .dest-back-link:hover {
          color: white;
        }

        .dest-hero-title {
          font-family: var(--font-heading);
          font-size: 2.5rem;
          color: white;
          margin-bottom: 0.75rem;
        }

        @media (min-width: 768px) {
          .dest-hero-title {
            font-size: 3.5rem;
          }
        }

        .dest-hero-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 1.25rem;
          color: rgba(255,255,255,0.85);
          font-size: 0.9rem;
        }

        .dest-hero-meta span {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
        }

        .dest-content {
          padding-top: 3rem;
          padding-bottom: 2rem;
        }

        .dest-section-title {
          font-family: var(--font-heading);
          font-size: 1.5rem;
          font-weight: 600;
          margin-bottom: 1.25rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .dest-intro {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
          margin-bottom: 3rem;
        }

        @media (min-width: 768px) {
          .dest-intro {
            grid-template-columns: 2fr 1fr;
            gap: 3rem;
          }
        }

        .dest-description {
          font-size: 1.05rem;
          line-height: 1.75;
          color: var(--color-text-secondary);
        }

        .dest-intro-actions {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          align-self: start;
        }

        .dest-quick-info {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
          margin-bottom: 3rem;
        }

        @media (min-width: 768px) {
          .dest-quick-info {
            grid-template-columns: repeat(4, 1fr);
          }
        }

        .dest-info-card {
          background: var(--color-bg-alt);
          padding: 1.25rem;
          border-radius: var(--radius-md);
        }

        .dest-info-label {
          display: block;
          font-size: 0.78rem;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--color-text-tertiary);
          margin-bottom: 0.4rem;
          font-weight: 500;
        }

        .dest-info-value {
          font-size: 0.92rem;
          font-weight: 500;
          color: var(--color-text);
        }

        .dest-highlights {
          margin-bottom: 3rem;
        }

        .dest-highlights-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .dest-attractions {
          margin-bottom: 3rem;
        }

        .dest-attractions-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.25rem;
        }

        @media (min-width: 640px) {
          .dest-attractions-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        .attr-card-img-wrapper {
          aspect-ratio: 16 / 10;
          overflow: hidden;
        }

        .attr-card-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s ease;
        }

        .attr-card:hover .attr-card-img {
          transform: scale(1.04);
        }

        .attr-card-content {
          padding: 1rem 1.15rem 1.25rem;
        }

        .attr-card-name {
          font-family: var(--font-heading);
          font-size: 1.05rem;
          font-weight: 600;
          margin-bottom: 0.4rem;
        }

        .attr-card-desc {
          font-size: 0.88rem;
          color: var(--color-text-secondary);
          line-height: 1.5;
          margin-bottom: 0.75rem;
        }

        .attr-card-meta {
          display: flex;
          gap: 1rem;
          font-size: 0.8rem;
          color: var(--color-text-tertiary);
        }

        .attr-card-meta span {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
        }

        .dest-things {
          margin-bottom: 3rem;
        }

        .dest-things-list {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }

        .thing-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem 1rem;
          background: var(--color-surface);
          border: 1px solid var(--color-border-light);
          border-radius: var(--radius-md);
        }

        .thing-icon {
          color: var(--color-terracotta);
          flex-shrink: 0;
        }

        .thing-name {
          flex: 1;
          font-size: 0.92rem;
        }

        .thing-type {
          font-size: 0.72rem;
        }

        .dest-tips {
          margin-bottom: 3rem;
          background: var(--color-olive-bg);
          padding: 2rem;
          border-radius: var(--radius-lg);
        }

        .dest-tips-list {
          padding-left: 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }

        .dest-tip-item {
          font-size: 0.92rem;
          color: var(--color-text-secondary);
          line-height: 1.6;
        }

        .dest-sample-itin {
          margin-bottom: 3rem;
        }

        .dest-sample-days {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .sample-day {
          background: var(--color-surface);
          border: 1px solid var(--color-border-light);
          border-radius: var(--radius-md);
          padding: 1.25rem;
        }

        .sample-day-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.75rem;
        }

        .sample-day-num {
          font-weight: 600;
          font-size: 0.82rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--color-olive);
          background: var(--color-olive-bg);
          padding: 0.2rem 0.6rem;
          border-radius: var(--radius-sm);
        }

        .sample-day-title {
          font-family: var(--font-heading);
          font-size: 1.05rem;
          font-weight: 600;
        }

        .sample-day-activities {
          padding-left: 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }

        .sample-day-activities li {
          font-size: 0.9rem;
          color: var(--color-text-secondary);
        }

        .dest-final-cta {
          padding: 3rem 0;
          border-top: 1px solid var(--color-border-light);
        }
      `}</style>
    </main>
  );
}
