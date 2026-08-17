import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Calendar, Clock, Users, Heart, Compass, ArrowLeft, DollarSign, Map, List, LayoutGrid, ChevronDown, ChevronUp, Navigation } from 'lucide-react';
import { getTripById } from '../utils/storage.js';
import { formatDateRange, formatCurrency, getDurationText } from '../utils/helpers.js';

const tabs = [
  { id: 'overview', label: 'Overview', icon: LayoutGrid },
  { id: 'itinerary', label: 'Itinerary', icon: List },
  { id: 'map', label: 'Map', icon: Map },
  { id: 'budget', label: 'Budget', icon: DollarSign },
];

export default function TripDetails() {
  const { id } = useParams();
  const [trip, setTrip] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [expandedDay, setExpandedDay] = useState(1);

  useEffect(() => {
    window.scrollTo(0, 0);
    const t = getTripById(id);
    setTrip(t);
  }, [id]);

  if (!trip) {
    return (
      <main className="container-wide" style={{ padding: '6rem 1.5rem', textAlign: 'center' }}>
        <h1 className="section-heading">Trip not found</h1>
        <p className="section-subheading" style={{ margin: '1rem auto 2rem' }}>
          This trip doesn't exist or may have been deleted.
        </p>
        <Link to="/trips" className="btn-primary">View My Trips</Link>
      </main>
    );
  }

  return (
    <main className="trip-page">
      {/* Hero Header */}
      <section className="trip-hero">
        <div className="trip-hero-bg">
          {trip.image && <img src={trip.image} alt={trip.destinationName} className="trip-hero-img" />}
          <div className="trip-hero-overlay" />
        </div>
        <div className="container-wide trip-hero-content">
          <Link to="/trips" className="trip-back-link">
            <ArrowLeft size={16} /> My Trips
          </Link>
          <div>
            <h1 className="trip-hero-title">{trip.destinationName}</h1>
            <div className="trip-hero-meta">
              {trip.country && <span><MapPin size={15} /> {trip.country}</span>}
              <span><Calendar size={15} /> {trip.startDate ? formatDateRange(trip.startDate, trip.endDate) : `${trip.duration} days`}</span>
              <span><Users size={15} /> {trip.purpose}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <div className="trip-tabs-wrapper">
        <div className="container-wide">
          <nav className="trip-tabs" role="tablist">
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  className={`trip-tab ${activeTab === tab.id ? 'trip-tab-active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  type="button"
                >
                  <Icon size={16} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Tab Content */}
      <div className="container-wide trip-content">
        {/* Overview */}
        {activeTab === 'overview' && (
          <div className="trip-overview fade-in-up">
            <div className="overview-grid">
              <div className="overview-main">
                <div className="overview-card">
                  <h2 className="overview-section-title">Trip Summary</h2>
                  <div className="overview-details">
                    <div className="overview-row">
                      <span className="overview-label">Destination</span>
                      <span className="overview-value">{trip.destinationName}, {trip.country}</span>
                    </div>
                    <div className="overview-row">
                      <span className="overview-label">Duration</span>
                      <span className="overview-value">{getDurationText(trip.duration)}</span>
                    </div>
                    <div className="overview-row">
                      <span className="overview-label">Dates</span>
                      <span className="overview-value">{trip.startDate ? formatDateRange(trip.startDate, trip.endDate) : 'Flexible'}</span>
                    </div>
                    <div className="overview-row">
                      <span className="overview-label">Purpose</span>
                      <span className="overview-value">{trip.purpose}</span>
                    </div>
                    <div className="overview-row">
                      <span className="overview-label">Pace</span>
                      <span className="overview-value">{trip.pace}</span>
                    </div>
                    <div className="overview-row">
                      <span className="overview-label">Transport</span>
                      <span className="overview-value">{trip.transport}</span>
                    </div>
                    {trip.budget?.range && (
                      <div className="overview-row">
                        <span className="overview-label">Budget</span>
                        <span className="overview-value">{trip.budget.range} ({trip.budget.type})</span>
                      </div>
                    )}
                  </div>
                </div>

                {trip.interests?.length > 0 && (
                  <div className="overview-card">
                    <h2 className="overview-section-title">Interests</h2>
                    <div className="overview-tags">
                      {trip.interests.map(i => (
                        <span key={i} className="tag">{i}</span>
                      ))}
                    </div>
                  </div>
                )}

                {trip.existingPlans?.length > 0 && (
                  <div className="overview-card">
                    <h2 className="overview-section-title">Your Fixed Events</h2>
                    {trip.existingPlans.map((plan, i) => (
                      <div key={i} className="existing-event">
                        <strong>{plan.title}</strong>
                        {plan.date && <span> — {plan.date}</span>}
                        {plan.time && <span>, {plan.time}</span>}
                        {plan.endTime && <span>–{plan.endTime}</span>}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="overview-sidebar">
                {trip.highlights?.length > 0 && (
                  <div className="overview-card">
                    <h2 className="overview-section-title">Highlights</h2>
                    <div className="overview-tags">
                      {trip.highlights.map(h => (
                        <span key={h} className="tag tag-terracotta">{h}</span>
                      ))}
                    </div>
                  </div>
                )}
                <div className="overview-card overview-budget-preview">
                  <h2 className="overview-section-title">Estimated Budget</h2>
                  <div className="budget-total-big">{formatCurrency(trip.budgetBreakdown?.total)}</div>
                  <button
                    className="btn-secondary"
                    onClick={() => setActiveTab('budget')}
                    style={{ width: '100%', marginTop: '0.75rem' }}
                    type="button"
                  >
                    View Breakdown
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Itinerary */}
        {activeTab === 'itinerary' && (
          <div className="trip-itinerary fade-in-up">
            <h2 className="overview-section-title" style={{ marginBottom: '1.5rem' }}>Day-by-Day Itinerary</h2>
            {trip.itinerary?.map(day => (
              <div key={day.day} className="itin-day">
                <button
                  className="itin-day-header"
                  onClick={() => setExpandedDay(expandedDay === day.day ? null : day.day)}
                  type="button"
                  aria-expanded={expandedDay === day.day}
                >
                  <div className="itin-day-info">
                    <span className="itin-day-num">Day {day.day}</span>
                    <span className="itin-day-title">{day.title}</span>
                    {day.date && <span className="itin-day-date">{day.date}</span>}
                  </div>
                  {expandedDay === day.day ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>

                {expandedDay === day.day && (
                  <div className="itin-day-content">
                    <div className="itin-timeline">
                      {day.activities.map((act, i) => (
                        <div key={i} className={`itin-activity ${act.isExistingPlan ? 'itin-activity-fixed' : ''}`}>
                          <div className="itin-time-col">
                            <span className="itin-time">{act.time}</span>
                            <div className="itin-line" />
                          </div>
                          <div className="itin-activity-card">
                            <div className="itin-activity-header">
                              <h4 className="itin-activity-name">{act.name}</h4>
                              {act.isExistingPlan && <span className="tag tag-terracotta" style={{ fontSize: '0.68rem' }}>Your Event</span>}
                            </div>
                            {act.description && <p className="itin-activity-desc">{act.description}</p>}
                            <div className="itin-activity-meta">
                              {act.duration && <span><Clock size={12} /> {act.duration}</span>}
                              {act.cost > 0 && <span>{formatCurrency(act.cost)}</span>}
                              {act.travelTime && <span><Navigation size={12} /> {act.travelTime}</span>}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Map */}
        {activeTab === 'map' && (
          <div className="trip-map fade-in-up">
            <div className="map-placeholder">
              <div className="map-placeholder-inner">
                <Map size={48} strokeWidth={1.2} />
                <h3 className="map-placeholder-title">Map View</h3>
                <p className="map-placeholder-text">
                  Interactive map coming soon. This will show your itinerary plotted on a map with routes,
                  landmarks, and points of interest in {trip.destinationName}.
                </p>
                <div className="map-placeholder-pins">
                  {trip.itinerary?.slice(0, 3).map(day => (
                    <div key={day.day} className="map-pin-preview">
                      <span className="map-pin-day">Day {day.day}</span>
                      <span className="map-pin-count">{day.activities.length} stops</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Budget */}
        {activeTab === 'budget' && trip.budgetBreakdown && (
          <div className="trip-budget fade-in-up">
            <h2 className="overview-section-title" style={{ marginBottom: '1.5rem' }}>Budget Breakdown</h2>
            <div className="budget-card">
              <div className="budget-rows">
                {[
                  { label: 'Accommodation', value: trip.budgetBreakdown.accommodation, icon: '🏨' },
                  { label: 'Transport', value: trip.budgetBreakdown.transport, icon: '🚗' },
                  { label: 'Activities', value: trip.budgetBreakdown.activities, icon: '🎯' },
                  { label: 'Food', value: trip.budgetBreakdown.food, icon: '🍽️' },
                  { label: 'Miscellaneous', value: trip.budgetBreakdown.miscellaneous, icon: '📦' },
                ].map(item => (
                  <div key={item.label} className="budget-row">
                    <div className="budget-row-label">
                      <span className="budget-row-icon">{item.icon}</span>
                      <span>{item.label}</span>
                    </div>
                    <span className="budget-row-value">{formatCurrency(item.value)}</span>
                  </div>
                ))}
              </div>
              <div className="budget-total-row">
                <span className="budget-total-label">Estimated Total</span>
                <span className="budget-total-value">{formatCurrency(trip.budgetBreakdown.total)}</span>
              </div>
              <p className="budget-note">
                * This is a rough estimate based on average costs. Actual expenses may vary.
              </p>
            </div>

            <div className="budget-per-day">
              <div className="budget-per-day-card">
                <span className="budget-per-day-label">Per Day Average</span>
                <span className="budget-per-day-value">
                  {formatCurrency(Math.round(trip.budgetBreakdown.total / (trip.duration || 1)))}
                </span>
              </div>
              <div className="budget-per-day-card">
                <span className="budget-per-day-label">Trip Duration</span>
                <span className="budget-per-day-value">{getDurationText(trip.duration)}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .trip-hero {
          position: relative;
          height: 300px;
          overflow: hidden;
        }

        .trip-hero-bg {
          position: absolute;
          inset: 0;
        }

        .trip-hero-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .trip-hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.2) 100%);
        }

        .trip-hero-content {
          position: relative;
          z-index: 1;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding-top: 2rem;
          padding-bottom: 2rem;
        }

        .trip-back-link {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          color: rgba(255,255,255,0.8);
          font-size: 0.85rem;
          text-decoration: none;
        }

        .trip-back-link:hover { color: white; }

        .trip-hero-title {
          font-family: var(--font-heading);
          font-size: 2.25rem;
          color: white;
          margin-bottom: 0.5rem;
        }

        @media (min-width: 768px) {
          .trip-hero-title { font-size: 3rem; }
        }

        .trip-hero-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          color: rgba(255,255,255,0.85);
          font-size: 0.88rem;
        }

        .trip-hero-meta span {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
        }

        /* Tabs */
        .trip-tabs-wrapper {
          border-bottom: 1px solid var(--color-border-light);
          background: var(--color-surface);
          position: sticky;
          top: 72px;
          z-index: 50;
        }

        .trip-tabs {
          display: flex;
          gap: 0;
          overflow-x: auto;
        }

        .trip-tab {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          padding: 1rem 1.25rem;
          border: none;
          background: none;
          font-size: 0.88rem;
          font-weight: 450;
          color: var(--color-text-secondary);
          border-bottom: 2px solid transparent;
          transition: all var(--transition-fast);
          white-space: nowrap;
          cursor: pointer;
        }

        .trip-tab:hover { color: var(--color-text); }

        .trip-tab-active {
          color: var(--color-olive);
          border-bottom-color: var(--color-olive);
        }

        .trip-content {
          padding-top: 2.5rem;
          padding-bottom: 3rem;
          max-width: 900px;
        }

        /* Overview */
        .overview-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }

        @media (min-width: 768px) {
          .overview-grid {
            grid-template-columns: 1.5fr 1fr;
          }
        }

        .overview-main { display: flex; flex-direction: column; gap: 1.5rem; }
        .overview-sidebar { display: flex; flex-direction: column; gap: 1.5rem; }

        .overview-card {
          background: var(--color-surface);
          border: 1px solid var(--color-border-light);
          border-radius: var(--radius-lg);
          padding: 1.5rem;
        }

        .overview-section-title {
          font-family: var(--font-heading);
          font-size: 1.15rem;
          font-weight: 600;
          margin-bottom: 1rem;
        }

        .overview-details {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }

        .overview-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.4rem 0;
          border-bottom: 1px solid var(--color-border-light);
        }

        .overview-row:last-child { border-bottom: none; }

        .overview-label {
          font-size: 0.88rem;
          color: var(--color-text-secondary);
        }

        .overview-value {
          font-size: 0.88rem;
          font-weight: 500;
        }

        .overview-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
        }

        .existing-event {
          font-size: 0.9rem;
          padding: 0.6rem 0;
          border-bottom: 1px solid var(--color-border-light);
        }

        .existing-event:last-child { border-bottom: none; }

        .budget-total-big {
          font-family: var(--font-heading);
          font-size: 2rem;
          font-weight: 700;
          color: var(--color-olive);
        }

        /* Itinerary */
        .itin-day {
          margin-bottom: 0.75rem;
          border: 1px solid var(--color-border-light);
          border-radius: var(--radius-lg);
          overflow: hidden;
          background: var(--color-surface);
        }

        .itin-day-header {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1rem 1.25rem;
          border: none;
          background: none;
          cursor: pointer;
          text-align: left;
          color: var(--color-text);
          transition: background var(--transition-fast);
        }

        .itin-day-header:hover {
          background: var(--color-bg-alt);
        }

        .itin-day-info {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex-wrap: wrap;
        }

        .itin-day-num {
          font-weight: 700;
          font-size: 0.78rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--color-olive);
          background: var(--color-olive-bg);
          padding: 0.2rem 0.6rem;
          border-radius: var(--radius-sm);
        }

        .itin-day-title {
          font-family: var(--font-heading);
          font-weight: 600;
          font-size: 1.05rem;
        }

        .itin-day-date {
          font-size: 0.82rem;
          color: var(--color-text-tertiary);
        }

        .itin-day-content {
          padding: 0 1.25rem 1.25rem;
        }

        .itin-timeline {
          display: flex;
          flex-direction: column;
        }

        .itin-activity {
          display: flex;
          gap: 1rem;
          position: relative;
        }

        .itin-time-col {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 52px;
          flex-shrink: 0;
        }

        .itin-time {
          font-size: 0.78rem;
          font-weight: 600;
          color: var(--color-text-secondary);
          white-space: nowrap;
        }

        .itin-line {
          width: 1.5px;
          flex: 1;
          background: var(--color-border);
          margin: 0.35rem 0;
          min-height: 16px;
        }

        .itin-activity:last-child .itin-line { display: none; }

        .itin-activity-card {
          flex: 1;
          padding: 0.75rem 1rem;
          background: var(--color-bg-alt);
          border-radius: var(--radius-md);
          margin-bottom: 0.5rem;
        }

        .itin-activity-fixed .itin-activity-card {
          background: var(--color-terracotta-bg);
          border: 1px solid rgba(196, 112, 75, 0.2);
        }

        .itin-activity-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
          margin-bottom: 0.25rem;
        }

        .itin-activity-name {
          font-size: 0.92rem;
          font-weight: 600;
          font-family: var(--font-body);
        }

        .itin-activity-desc {
          font-size: 0.82rem;
          color: var(--color-text-secondary);
          margin-bottom: 0.4rem;
          line-height: 1.5;
        }

        .itin-activity-meta {
          display: flex;
          gap: 1rem;
          font-size: 0.75rem;
          color: var(--color-text-tertiary);
        }

        .itin-activity-meta span {
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
        }

        /* Map Placeholder */
        .map-placeholder {
          background: var(--color-surface);
          border: 1px solid var(--color-border-light);
          border-radius: var(--radius-lg);
          overflow: hidden;
          min-height: 450px;
          display: flex;
          align-items: center;
          justify-content: center;
          background-image:
            radial-gradient(circle, var(--color-border) 1px, transparent 1px);
          background-size: 24px 24px;
        }

        .map-placeholder-inner {
          text-align: center;
          padding: 3rem 2rem;
          max-width: 420px;
          color: var(--color-text-secondary);
        }

        .map-placeholder-inner svg {
          color: var(--color-olive);
          margin-bottom: 1rem;
        }

        .map-placeholder-title {
          font-family: var(--font-heading);
          font-size: 1.35rem;
          color: var(--color-text);
          margin-bottom: 0.75rem;
        }

        .map-placeholder-text {
          font-size: 0.92rem;
          line-height: 1.6;
          margin-bottom: 1.5rem;
        }

        .map-placeholder-pins {
          display: flex;
          justify-content: center;
          gap: 0.75rem;
          flex-wrap: wrap;
        }

        .map-pin-preview {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 0.6rem 1rem;
          background: var(--color-olive-bg);
          border-radius: var(--radius-md);
        }

        .map-pin-day {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--color-olive);
        }

        .map-pin-count {
          font-size: 0.72rem;
          color: var(--color-text-secondary);
        }

        /* Budget */
        .budget-card {
          background: var(--color-surface);
          border: 1px solid var(--color-border-light);
          border-radius: var(--radius-lg);
          padding: 1.5rem;
        }

        .budget-rows {
          display: flex;
          flex-direction: column;
        }

        .budget-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.85rem 0;
          border-bottom: 1px solid var(--color-border-light);
        }

        .budget-row-label {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          font-size: 0.95rem;
        }

        .budget-row-icon {
          font-size: 1.15rem;
        }

        .budget-row-value {
          font-weight: 600;
          font-size: 0.95rem;
        }

        .budget-total-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.15rem 0 0.5rem;
        }

        .budget-total-label {
          font-weight: 600;
          font-size: 1.05rem;
        }

        .budget-total-value {
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 1.5rem;
          color: var(--color-olive);
        }

        .budget-note {
          font-size: 0.78rem;
          color: var(--color-text-tertiary);
          margin-top: 0.75rem;
          font-style: italic;
        }

        .budget-per-day {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
          margin-top: 1.25rem;
        }

        .budget-per-day-card {
          background: var(--color-olive-bg);
          padding: 1.25rem;
          border-radius: var(--radius-md);
          text-align: center;
        }

        .budget-per-day-label {
          display: block;
          font-size: 0.78rem;
          color: var(--color-text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 0.35rem;
        }

        .budget-per-day-value {
          font-family: var(--font-heading);
          font-size: 1.25rem;
          font-weight: 600;
          color: var(--color-olive);
        }
      `}</style>
    </main>
  );
}
