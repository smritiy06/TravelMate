import { Link } from 'react-router-dom';
import { MapPin, Heart } from 'lucide-react';
import { isItemSaved } from '../../utils/storage.js';

export default function DestinationCard({ destination, onToggleSave }) {
  const saved = isItemSaved(destination.id, 'destination');

  const handleSave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onToggleSave) {
      onToggleSave({
        id: destination.id,
        type: 'destination',
        name: destination.name,
        country: destination.country,
        image: destination.image,
        category: destination.category,
      });
    }
  };

  return (
    <Link to={`/destination/${destination.id}`} className="dest-card card" aria-label={`View ${destination.name}, ${destination.country}`}>
      <div className="dest-card-img-wrapper">
        <img
          src={destination.image}
          alt={`${destination.name}, ${destination.country}`}
          className="dest-card-img"
          loading="lazy"
        />
        <button
          className={`dest-card-save ${saved ? 'dest-card-save-active' : ''}`}
          onClick={handleSave}
          aria-label={saved ? 'Unsave destination' : 'Save destination'}
        >
          <Heart size={18} fill={saved ? 'currentColor' : 'none'} />
        </button>
        <span className="dest-card-category tag">{destination.category}</span>
      </div>
      <div className="dest-card-content">
        <h3 className="dest-card-name">{destination.name}</h3>
        <div className="dest-card-location">
          <MapPin size={14} />
          <span>{destination.country}</span>
        </div>
        <p className="dest-card-desc">{destination.tagline}</p>
      </div>

      <style>{`
        .dest-card {
          display: block;
          text-decoration: none;
          color: inherit;
        }

        .dest-card-img-wrapper {
          position: relative;
          overflow: hidden;
          aspect-ratio: 4 / 3;
        }

        .dest-card-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .dest-card:hover .dest-card-img {
          transform: scale(1.05);
        }

        .dest-card-save {
          position: absolute;
          top: 0.75rem;
          right: 0.75rem;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.85);
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--color-text-secondary);
          transition: all var(--transition-fast);
          backdrop-filter: blur(4px);
        }

        .dest-card-save:hover {
          background: white;
          color: var(--color-terracotta);
          transform: scale(1.1);
        }

        .dest-card-save-active {
          color: var(--color-terracotta);
        }

        .dest-card-category {
          position: absolute;
          bottom: 0.75rem;
          left: 0.75rem;
          font-size: 0.72rem;
          background: rgba(255,255,255,0.9);
          backdrop-filter: blur(4px);
        }

        .dest-card-content {
          padding: 1rem 1.15rem 1.25rem;
        }

        .dest-card-name {
          font-family: var(--font-heading);
          font-size: 1.15rem;
          font-weight: 600;
          margin-bottom: 0.3rem;
        }

        .dest-card-location {
          display: flex;
          align-items: center;
          gap: 0.3rem;
          font-size: 0.82rem;
          color: var(--color-text-secondary);
          margin-bottom: 0.5rem;
        }

        .dest-card-desc {
          font-size: 0.88rem;
          color: var(--color-text-secondary);
          line-height: 1.5;
        }
      `}</style>
    </Link>
  );
}
