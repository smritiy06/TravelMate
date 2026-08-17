import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Trash2, Heart, ExternalLink } from 'lucide-react';
import { useSavedItems } from '../hooks/useSavedItems.js';

export default function Saved() {
  const { savedItems, removeItem } = useSavedItems();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const destinations = savedItems.filter(i => i.type === 'destination');
  const attractions = savedItems.filter(i => i.type === 'attraction');
  const experiences = savedItems.filter(i => i.type === 'experience');

  return (
    <main className="saved-page">
      <div className="container-wide">
        <div className="saved-header">
          <h1 className="section-heading">Saved</h1>
          <p className="section-subheading">Your collection of saved destinations, attractions, and experiences</p>
        </div>

        {savedItems.length > 0 ? (
          <div className="saved-sections">
            {destinations.length > 0 && (
              <section className="saved-section">
                <h2 className="saved-section-title">Destinations ({destinations.length})</h2>
                <div className="saved-grid">
                  {destinations.map(item => (
                    <div key={item.id} className="saved-card card">
                      <div className="saved-card-img-wrapper">
                        {item.image && (
                          <img src={item.image} alt={item.name} className="saved-card-img" loading="lazy" />
                        )}
                      </div>
                      <div className="saved-card-content">
                        <div className="saved-card-info">
                          <h3 className="saved-card-name">{item.name}</h3>
                          {item.country && (
                            <span className="saved-card-location">
                              <MapPin size={13} /> {item.country}
                            </span>
                          )}
                          {item.category && <span className="tag">{item.category}</span>}
                        </div>
                        <div className="saved-card-actions">
                          <Link to={`/destination/${item.id}`} className="btn-secondary saved-action-btn">
                            <ExternalLink size={14} /> View
                          </Link>
                          <button
                            className="btn-secondary saved-action-btn saved-remove-btn"
                            onClick={() => removeItem(item.id, item.type)}
                            type="button"
                            aria-label="Remove from saved"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {attractions.length > 0 && (
              <section className="saved-section">
                <h2 className="saved-section-title">Attractions ({attractions.length})</h2>
                <div className="saved-grid">
                  {attractions.map(item => (
                    <div key={`${item.id}-${item.type}`} className="saved-card card">
                      <div className="saved-card-content" style={{ padding: '1rem' }}>
                        <div className="saved-card-info">
                          <h3 className="saved-card-name">{item.name}</h3>
                          {item.destination && (
                            <span className="saved-card-location">
                              <MapPin size={13} /> {item.destination}
                            </span>
                          )}
                        </div>
                        <button
                          className="btn-secondary saved-action-btn saved-remove-btn"
                          onClick={() => removeItem(item.id, item.type)}
                          type="button"
                          aria-label="Remove from saved"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {experiences.length > 0 && (
              <section className="saved-section">
                <h2 className="saved-section-title">Experiences ({experiences.length})</h2>
                <div className="saved-grid">
                  {experiences.map(item => (
                    <div key={`${item.id}-${item.type}`} className="saved-card card">
                      <div className="saved-card-content" style={{ padding: '1rem' }}>
                        <div className="saved-card-info">
                          <h3 className="saved-card-name">{item.name}</h3>
                        </div>
                        <button
                          className="btn-secondary saved-action-btn saved-remove-btn"
                          onClick={() => removeItem(item.id, item.type)}
                          type="button"
                          aria-label="Remove from saved"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        ) : (
          <div className="saved-empty">
            <Heart size={48} strokeWidth={1.2} />
            <h2 className="saved-empty-title">Nothing saved yet</h2>
            <p className="saved-empty-text">
              Save destinations and attractions you love by clicking the heart icon. They'll appear here.
            </p>
            <Link to="/explore" className="btn-primary">Explore Destinations</Link>
          </div>
        )}
      </div>

      <style>{`
        .saved-page {
          min-height: 70vh;
        }

        .saved-header {
          padding: 3rem 0 2.5rem;
        }

        @media (min-width: 768px) {
          .saved-header {
            padding: 4rem 0 2.5rem;
          }
        }

        .saved-sections {
          display: flex;
          flex-direction: column;
          gap: 3rem;
        }

        .saved-section-title {
          font-family: var(--font-heading);
          font-size: 1.25rem;
          font-weight: 600;
          margin-bottom: 1.25rem;
        }

        .saved-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1rem;
        }

        @media (min-width: 640px) {
          .saved-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (min-width: 1024px) {
          .saved-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        .saved-card-img-wrapper {
          aspect-ratio: 16 / 10;
          overflow: hidden;
        }

        .saved-card-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s ease;
        }

        .saved-card:hover .saved-card-img {
          transform: scale(1.04);
        }

        .saved-card-content {
          padding: 0.85rem 1rem;
        }

        .saved-card-info {
          display: flex;
          flex-direction: column;
          gap: 0.3rem;
          margin-bottom: 0.75rem;
        }

        .saved-card-name {
          font-family: var(--font-heading);
          font-size: 1rem;
          font-weight: 600;
        }

        .saved-card-location {
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
          font-size: 0.82rem;
          color: var(--color-text-secondary);
        }

        .saved-card-actions {
          display: flex;
          gap: 0.5rem;
        }

        .saved-action-btn {
          padding: 0.4rem 0.75rem;
          font-size: 0.8rem;
        }

        .saved-remove-btn {
          color: #c44;
          border-color: rgba(204,68,68,0.25);
        }

        .saved-remove-btn:hover {
          background: rgba(204,68,68,0.06);
          border-color: #c44;
        }

        .saved-empty {
          text-align: center;
          padding: 5rem 2rem;
          color: var(--color-text-secondary);
        }

        .saved-empty svg {
          color: var(--color-terracotta);
          margin-bottom: 1.25rem;
        }

        .saved-empty-title {
          font-family: var(--font-heading);
          font-size: 1.5rem;
          color: var(--color-text);
          margin-bottom: 0.5rem;
        }

        .saved-empty-text {
          font-size: 0.95rem;
          max-width: 380px;
          margin: 0 auto 1.75rem;
          line-height: 1.6;
        }
      `}</style>
    </main>
  );
}
