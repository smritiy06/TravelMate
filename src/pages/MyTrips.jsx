import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MapPin, Calendar, Trash2, Copy, Eye, Edit, Compass, Plus } from 'lucide-react';
import { useTrips } from '../hooks/useTrips.js';
import { formatDateRange, getDurationText } from '../utils/helpers.js';

export default function MyTrips() {
  const { trips, removeTrip, copyTrip } = useTrips();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleDelete = (id, name) => {
    if (window.confirm(`Delete trip to ${name}? This can't be undone.`)) {
      removeTrip(id);
    }
  };

  const handleDuplicate = (id) => {
    const newTrip = copyTrip(id);
    if (newTrip) {
      navigate(`/trip/${newTrip.id}`);
    }
  };

  return (
    <main className="trips-page">
      <div className="container-wide">
        <div className="trips-header">
          <div>
            <h1 className="section-heading">My Trips</h1>
            <p className="section-subheading">Your planned trips and itineraries</p>
          </div>
          <Link to="/plan" className="btn-primary">
            <Plus size={18} /> Plan New Trip
          </Link>
        </div>

        {trips.length > 0 ? (
          <div className="trips-list">
            {trips.map(trip => (
              <div key={trip.id} className="trip-list-card">
                <div className="trip-list-img-wrapper">
                  {trip.image ? (
                    <img src={trip.image} alt={trip.destinationName} className="trip-list-img" loading="lazy" />
                  ) : (
                    <div className="trip-list-img-placeholder">
                      <Compass size={32} />
                    </div>
                  )}
                </div>
                <div className="trip-list-content">
                  <div className="trip-list-info">
                    <h3 className="trip-list-name">{trip.destinationName}</h3>
                    <div className="trip-list-meta">
                      {trip.country && <span><MapPin size={14} /> {trip.country}</span>}
                      <span><Calendar size={14} /> {trip.startDate ? formatDateRange(trip.startDate, trip.endDate) : `${getDurationText(trip.duration)}`}</span>
                    </div>
                    <div className="trip-list-tags">
                      <span className="tag">{trip.purpose}</span>
                      <span className="tag">{trip.pace}</span>
                    </div>
                  </div>
                  <div className="trip-list-actions">
                    <Link to={`/trip/${trip.id}`} className="btn-primary trip-action-btn" title="View trip">
                      <Eye size={16} /> View
                    </Link>
                    <Link to={`/plan?destination=${trip.destination}`} className="btn-secondary trip-action-btn" title="Edit trip">
                      <Edit size={16} /> Edit
                    </Link>
                    <button
                      className="btn-secondary trip-action-btn"
                      onClick={() => handleDuplicate(trip.id)}
                      title="Duplicate trip"
                      type="button"
                    >
                      <Copy size={16} /> Duplicate
                    </button>
                    <button
                      className="btn-secondary trip-action-btn trip-delete-btn"
                      onClick={() => handleDelete(trip.id, trip.destinationName)}
                      title="Delete trip"
                      type="button"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="trips-empty">
            <Compass size={48} strokeWidth={1.2} />
            <h2 className="trips-empty-title">No trips yet</h2>
            <p className="trips-empty-text">
              Plan your first trip and it'll appear here. Your trips are saved locally on this device.
            </p>
            <Link to="/plan" className="btn-primary">
              <Plus size={18} /> Plan Your First Trip
            </Link>
          </div>
        )}
      </div>

      <style>{`
        .trips-page {
          min-height: 70vh;
        }

        .trips-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          padding: 3rem 0 2.5rem;
          gap: 1rem;
          flex-wrap: wrap;
        }

        @media (min-width: 768px) {
          .trips-header {
            padding: 4rem 0 2.5rem;
          }
        }

        .trips-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .trip-list-card {
          display: flex;
          flex-direction: column;
          background: var(--color-surface);
          border: 1px solid var(--color-border-light);
          border-radius: var(--radius-lg);
          overflow: hidden;
          transition: box-shadow var(--transition-base);
        }

        @media (min-width: 768px) {
          .trip-list-card {
            flex-direction: row;
          }
        }

        .trip-list-card:hover {
          box-shadow: var(--shadow-card-hover);
        }

        .trip-list-img-wrapper {
          width: 100%;
          height: 180px;
          flex-shrink: 0;
        }

        @media (min-width: 768px) {
          .trip-list-img-wrapper {
            width: 240px;
            height: auto;
          }
        }

        .trip-list-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .trip-list-img-placeholder {
          width: 100%;
          height: 100%;
          background: var(--color-bg-alt);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--color-text-tertiary);
        }

        .trip-list-content {
          flex: 1;
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 1rem;
        }

        @media (min-width: 768px) {
          .trip-list-content {
            flex-direction: row;
            align-items: center;
          }
        }

        .trip-list-name {
          font-family: var(--font-heading);
          font-size: 1.2rem;
          font-weight: 600;
          margin-bottom: 0.4rem;
        }

        .trip-list-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          font-size: 0.85rem;
          color: var(--color-text-secondary);
          margin-bottom: 0.6rem;
        }

        .trip-list-meta span {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
        }

        .trip-list-tags {
          display: flex;
          gap: 0.4rem;
        }

        .trip-list-actions {
          display: flex;
          gap: 0.5rem;
          flex-shrink: 0;
          flex-wrap: wrap;
        }

        .trip-action-btn {
          padding: 0.45rem 0.85rem;
          font-size: 0.82rem;
        }

        .trip-delete-btn {
          color: #c44;
          border-color: rgba(204,68,68,0.3);
        }

        .trip-delete-btn:hover {
          background: rgba(204,68,68,0.06);
          border-color: #c44;
        }

        .trips-empty {
          text-align: center;
          padding: 5rem 2rem;
          color: var(--color-text-secondary);
        }

        .trips-empty svg {
          color: var(--color-olive);
          margin-bottom: 1.25rem;
        }

        .trips-empty-title {
          font-family: var(--font-heading);
          font-size: 1.5rem;
          color: var(--color-text);
          margin-bottom: 0.5rem;
        }

        .trips-empty-text {
          font-size: 0.95rem;
          max-width: 380px;
          margin: 0 auto 1.75rem;
          line-height: 1.6;
        }
      `}</style>
    </main>
  );
}
