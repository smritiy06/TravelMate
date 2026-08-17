import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';

export default function SearchBar({ placeholder, onSearch, large, showPopular = false }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const popularSearches = ['Kyoto', 'Bali', 'Jaipur', 'Goa', 'Cappadocia', 'Hallstatt'];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(query);
    } else if (query.trim()) {
      navigate(`/explore?q=${encodeURIComponent(query.trim())}`);
    }
  };

  const handlePopularClick = (term) => {
    setQuery(term);
    if (onSearch) {
      onSearch(term);
    } else {
      navigate(`/explore?q=${encodeURIComponent(term)}`);
    }
  };

  return (
    <div className="search-bar-wrapper">
      <form onSubmit={handleSubmit} className={`search-bar ${large ? 'search-bar-large' : ''}`} role="search">
        <Search size={large ? 22 : 18} className="search-bar-icon" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder || 'Search destinations, places, experiences…'}
          className="search-bar-input"
          aria-label="Search destinations"
        />
        <button type="submit" className="btn-primary search-bar-btn" aria-label="Search">
          Search
        </button>
      </form>

      {showPopular && (
        <div className="search-popular">
          <span className="search-popular-label">Popular:</span>
          {popularSearches.map(term => (
            <button
              key={term}
              className="search-popular-tag"
              onClick={() => handlePopularClick(term)}
              type="button"
            >
              {term}
            </button>
          ))}
        </div>
      )}

      <style>{`
        .search-bar-wrapper {
          width: 100%;
          max-width: 640px;
        }

        .search-bar {
          display: flex;
          align-items: center;
          background: var(--color-surface);
          border: 1.5px solid var(--color-border);
          border-radius: var(--radius-lg);
          padding: 0.35rem 0.35rem 0.35rem 1rem;
          transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
        }

        .search-bar:focus-within {
          border-color: var(--color-olive);
          box-shadow: 0 0 0 3px rgba(61, 90, 62, 0.1);
        }

        .search-bar-large {
          padding: 0.5rem 0.5rem 0.5rem 1.25rem;
        }

        .search-bar-icon {
          color: var(--color-text-tertiary);
          flex-shrink: 0;
        }

        .search-bar-input {
          flex: 1;
          border: none;
          outline: none;
          background: none;
          font-size: 0.95rem;
          color: var(--color-text);
          padding: 0.5rem 0.75rem;
          min-width: 0;
        }

        .search-bar-large .search-bar-input {
          font-size: 1.05rem;
          padding: 0.6rem 0.75rem;
        }

        .search-bar-input::placeholder {
          color: var(--color-text-tertiary);
        }

        .search-bar-btn {
          padding: 0.6rem 1.25rem;
          border-radius: var(--radius-md);
          font-size: 0.85rem;
          flex-shrink: 0;
        }

        .search-bar-large .search-bar-btn {
          padding: 0.7rem 1.5rem;
          font-size: 0.9rem;
        }

        .search-popular {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.5rem;
          margin-top: 1rem;
        }

        .search-popular-label {
          font-size: 0.82rem;
          color: var(--color-text-tertiary);
        }

        .search-popular-tag {
          font-size: 0.8rem;
          color: var(--color-text-secondary);
          background: rgba(255,255,255,0.6);
          border: 1px solid rgba(255,255,255,0.3);
          padding: 0.25rem 0.65rem;
          border-radius: 100px;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .search-popular-tag:hover {
          background: white;
          color: var(--color-text);
          border-color: var(--color-border);
        }
      `}</style>
    </div>
  );
}
