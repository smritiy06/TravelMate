import { Link } from 'react-router-dom';
import { Trees, Landmark, Mountain, Waves, Castle, Building2, Flower2, Camera } from 'lucide-react';

const iconMap = {
  Trees, Landmark, Mountain, Waves, Castle, Building2, Flower2, Camera,
};

export default function CategoryCard({ category }) {
  const IconComponent = iconMap[category.icon] || Landmark;

  return (
    <Link
      to={`/explore?category=${encodeURIComponent(category.name)}`}
      className="cat-card"
      aria-label={`Browse ${category.name} destinations`}
    >
      <div className="cat-card-icon-wrapper">
        <IconComponent size={24} />
      </div>
      <span className="cat-card-name">{category.name}</span>

      <style>{`
        .cat-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.75rem;
          padding: 1.5rem 1rem;
          border-radius: var(--radius-lg);
          background: var(--color-surface);
          border: 1.5px solid var(--color-border-light);
          text-decoration: none;
          color: var(--color-text);
          transition: all var(--transition-base);
          text-align: center;
        }

        .cat-card:hover {
          border-color: var(--color-olive);
          transform: translateY(-3px);
          box-shadow: var(--shadow-card-hover);
        }

        .cat-card:hover .cat-card-icon-wrapper {
          background: var(--color-olive);
          color: white;
        }

        .cat-card-icon-wrapper {
          width: 52px;
          height: 52px;
          border-radius: 50%;
          background: var(--color-olive-bg);
          color: var(--color-olive);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all var(--transition-base);
        }

        .cat-card-name {
          font-size: 0.88rem;
          font-weight: 500;
          color: var(--color-text);
        }
      `}</style>
    </Link>
  );
}
