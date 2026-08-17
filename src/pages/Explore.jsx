import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import SearchBar from '../components/common/SearchBar.jsx';
import DestinationCard from '../components/common/DestinationCard.jsx';
import CategoryCard from '../components/common/CategoryCard.jsx';
import { destinations, searchDestinations } from '../data/destinations.js';
import { categories } from '../data/categories.js';
import { useSavedItems } from '../hooks/useSavedItems.js';

export default function Explore() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const initialCategory = searchParams.get('category') || '';

  const [query, setQuery] = useState(initialQuery);
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const { toggleSave } = useSavedItems();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    setQuery(searchParams.get('q') || '');
    setActiveCategory(searchParams.get('category') || '');
  }, [searchParams]);

  const handleSearch = (q) => {
    setQuery(q);
    setActiveCategory('');
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    setSearchParams(params);
  };

  const handleCategoryClick = (catName) => {
    const newCat = catName === activeCategory ? '' : catName;
    setActiveCategory(newCat);
    setQuery('');
    const params = new URLSearchParams();
    if (newCat) params.set('category', newCat);
    setSearchParams(params);
  };

  // Filter destinations
  let filtered = destinations;
  if (query) {
    filtered = searchDestinations(query);
  }
  if (activeCategory) {
    filtered = filtered.filter(d =>
      d.category.toLowerCase() === activeCategory.toLowerCase()
    );
  }

  return (
    <main className="explore-page">
      {/* Header */}
      <section className="explore-header">
        <div className="container-wide">
          <h1 className="section-heading" style={{ marginBottom: '0.75rem' }}>Explore Destinations</h1>
          <p className="section-subheading" style={{ marginBottom: '2rem' }}>
            Find your next adventure from our curated collection of destinations
          </p>
          <SearchBar
            placeholder="Search destinations, countries, categories…"
            onSearch={handleSearch}
          />
        </div>
      </section>

      {/* Categories */}
      <section className="explore-categories">
        <div className="container-wide">
          <div className="explore-cat-scroll no-scrollbar">
            {categories.map(cat => (
              <button
                key={cat.id}
                className={`explore-cat-btn ${activeCategory === cat.name ? 'explore-cat-btn-active' : ''}`}
                onClick={() => handleCategoryClick(cat.name)}
                type="button"
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="explore-results">
        <div className="container-wide">
          {(query || activeCategory) && (
            <div className="explore-results-info">
              <p>
                {filtered.length} destination{filtered.length !== 1 ? 's' : ''} found
                {query && <> for "<strong>{query}</strong>"</>}
                {activeCategory && <> in <strong>{activeCategory}</strong></>}
              </p>
              {(query || activeCategory) && (
                <button
                  className="explore-clear-btn"
                  onClick={() => { setQuery(''); setActiveCategory(''); setSearchParams({}); }}
                  type="button"
                >
                  Clear filters
                </button>
              )}
            </div>
          )}

          {filtered.length > 0 ? (
            <div className="dest-grid">
              {filtered.map(dest => (
                <DestinationCard
                  key={dest.id}
                  destination={dest}
                  onToggleSave={toggleSave}
                />
              ))}
            </div>
          ) : (
            <div className="explore-empty">
              <p className="explore-empty-title">No destinations found</p>
              <p className="explore-empty-text">Try a different search term or browse by category</p>
            </div>
          )}
        </div>
      </section>

      {/* Browse by Category */}
      {!query && !activeCategory && (
        <section className="section-block section-alt">
          <div className="container-wide">
            <h2 className="section-heading">Browse by Category</h2>
            <p className="section-subheading" style={{ marginBottom: '2rem' }}>
              Explore destinations by what excites you most
            </p>
            <div className="cat-grid">
              {categories.map(cat => (
                <CategoryCard key={cat.id} category={cat} />
              ))}
            </div>
          </div>
        </section>
      )}

      <style>{`
        .explore-header {
          padding: 3rem 0 2rem;
        }

        @media (min-width: 768px) {
          .explore-header {
            padding: 4rem 0 2.5rem;
          }
        }

        .explore-categories {
          padding: 0 0 2rem;
        }

        .explore-cat-scroll {
          display: flex;
          gap: 0.5rem;
          overflow-x: auto;
          padding-bottom: 0.5rem;
        }

        .explore-cat-btn {
          flex-shrink: 0;
          padding: 0.5rem 1.15rem;
          border-radius: 100px;
          border: 1.5px solid var(--color-border);
          background: var(--color-surface);
          font-size: 0.85rem;
          font-weight: 450;
          color: var(--color-text-secondary);
          cursor: pointer;
          transition: all var(--transition-fast);
          white-space: nowrap;
        }

        .explore-cat-btn:hover {
          border-color: var(--color-olive);
          color: var(--color-olive);
        }

        .explore-cat-btn-active {
          background: var(--color-olive);
          border-color: var(--color-olive);
          color: white;
        }

        .explore-cat-btn-active:hover {
          background: var(--color-olive-light);
          color: white;
        }

        .explore-results {
          padding: 0 0 3rem;
        }

        .explore-results-info {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.5rem;
          font-size: 0.9rem;
          color: var(--color-text-secondary);
        }

        .explore-clear-btn {
          background: none;
          border: none;
          font-size: 0.85rem;
          color: var(--color-olive);
          font-weight: 500;
          cursor: pointer;
          text-decoration: underline;
          text-underline-offset: 2px;
        }

        .explore-empty {
          text-align: center;
          padding: 4rem 2rem;
        }

        .explore-empty-title {
          font-family: var(--font-heading);
          font-size: 1.35rem;
          margin-bottom: 0.5rem;
        }

        .explore-empty-text {
          color: var(--color-text-secondary);
        }
      `}</style>
    </main>
  );
}
