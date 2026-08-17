import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass } from 'lucide-react';
import SearchBar from '../components/common/SearchBar.jsx';
import DestinationCard from '../components/common/DestinationCard.jsx';
import CategoryCard from '../components/common/CategoryCard.jsx';
import { destinations } from '../data/destinations.js';
import { categories } from '../data/categories.js';
import { useSavedItems } from '../hooks/useSavedItems.js';

const inspirationPosts = [
  {
    id: 1,
    title: '10 Temples in Kyoto You Shouldn\'t Miss',
    excerpt: 'From the golden Kinkaku-ji to the serene Ryoan-ji, explore Kyoto\'s most stunning spiritual sites.',
    category: 'Culture',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&q=80',
    readTime: '5 min read',
  },
  {
    id: 2,
    title: 'A First-Timer\'s Guide to Bali',
    excerpt: 'Everything you need to know before your first trip to the Island of Gods.',
    category: 'Travel Guide',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80',
    readTime: '8 min read',
  },
  {
    id: 3,
    title: 'Rajasthan\'s Pink City: Beyond the Forts',
    excerpt: 'Discover Jaipur\'s hidden gems — from block-printing workshops to rooftop cafés.',
    category: 'Hidden Gems',
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=600&q=80',
    readTime: '6 min read',
  },
];

export default function Home() {
  const { toggleSave } = useSavedItems();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main>
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg">
          <img
            src="https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=1600&q=80"
            alt="Beautiful tropical coastline"
            className="hero-bg-img"
          />
          <div className="hero-overlay" />
        </div>
        <div className="container-wide hero-content">
          <h1 className="hero-title fade-in-up">Where will you go next?</h1>
          <p className="hero-subtitle fade-in-up-delay-1">
            Discover places. Plan smart itineraries. Travel your way.
          </p>
          <div className="hero-search fade-in-up-delay-2">
            <SearchBar large showPopular />
          </div>
          <div className="hero-cta fade-in-up-delay-3">
            <Link to="/plan" className="btn-primary hero-btn">
              <Compass size={18} />
              Start Planning
            </Link>
          </div>
        </div>
      </section>

      {/* Trending Destinations */}
      <section className="section-block">
        <div className="container-wide">
          <div className="section-header">
            <div>
              <h2 className="section-heading">Trending Destinations</h2>
              <p className="section-subheading">Places travellers are loving right now</p>
            </div>
            <Link to="/explore" className="section-link">
              View all <ArrowRight size={16} />
            </Link>
          </div>
          <div className="dest-grid">
            {destinations.map(dest => (
              <DestinationCard
                key={dest.id}
                destination={dest}
                onToggleSave={toggleSave}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="section-block section-alt">
        <div className="container-wide">
          <div className="section-header">
            <div>
              <h2 className="section-heading">Find Your Kind of Trip</h2>
              <p className="section-subheading">Explore destinations by what excites you most</p>
            </div>
          </div>
          <div className="cat-grid">
            {categories.map(cat => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
        </div>
      </section>

      {/* Travel Inspiration */}
      <section className="section-block">
        <div className="container-wide">
          <div className="section-header">
            <div>
              <h2 className="section-heading">Travel Inspiration</h2>
              <p className="section-subheading">Stories, guides, and ideas for your next adventure</p>
            </div>
          </div>
          <div className="inspo-grid">
            {inspirationPosts.map(post => (
              <article key={post.id} className="inspo-card card">
                <div className="inspo-card-img-wrapper">
                  <img src={post.image} alt={post.title} className="inspo-card-img" loading="lazy" />
                  <span className="tag inspo-card-tag">{post.category}</span>
                </div>
                <div className="inspo-card-content">
                  <h3 className="inspo-card-title">{post.title}</h3>
                  <p className="inspo-card-excerpt">{post.excerpt}</p>
                  <span className="inspo-card-meta">{post.readTime}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="section-block">
        <div className="container-wide">
          <div className="cta-banner">
            <div className="cta-banner-content">
              <h2 className="cta-banner-title">Ready to plan your next trip?</h2>
              <p className="cta-banner-text">
                Tell us where you want to go, and we'll create a personalised itinerary for you.
              </p>
              <Link to="/plan" className="btn-primary">
                <Compass size={18} />
                Start Planning
              </Link>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        /* Hero */
        .hero {
          position: relative;
          min-height: 85vh;
          display: flex;
          align-items: center;
          overflow: hidden;
        }

        .hero-bg {
          position: absolute;
          inset: 0;
          z-index: 0;
        }

        .hero-bg-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            rgba(0,0,0,0.25) 0%,
            rgba(0,0,0,0.45) 60%,
            rgba(0,0,0,0.6) 100%
          );
        }

        .hero-content {
          position: relative;
          z-index: 1;
          padding: 6rem 1.5rem 4rem;
          max-width: 700px;
        }

        @media (min-width: 768px) {
          .hero-content {
            padding: 8rem 2rem 6rem;
          }
        }

        .hero-title {
          font-family: var(--font-heading);
          font-size: 2.5rem;
          font-weight: 700;
          color: white;
          line-height: 1.15;
          margin-bottom: 1rem;
        }

        @media (min-width: 768px) {
          .hero-title {
            font-size: 3.5rem;
          }
        }

        @media (min-width: 1024px) {
          .hero-title {
            font-size: 4rem;
          }
        }

        .hero-subtitle {
          font-size: 1.05rem;
          color: rgba(255,255,255,0.85);
          margin-bottom: 2rem;
          line-height: 1.6;
        }

        @media (min-width: 768px) {
          .hero-subtitle {
            font-size: 1.2rem;
          }
        }

        .hero-search {
          margin-bottom: 1.5rem;
        }

        .hero-cta {
          display: flex;
        }

        .hero-btn {
          font-size: 1rem;
          padding: 0.85rem 2rem;
        }

        /* Sections */
        .section-block {
          padding: var(--spacing-section-sm) 0;
        }

        @media (min-width: 768px) {
          .section-block {
            padding: var(--spacing-section) 0;
          }
        }

        .section-alt {
          background: var(--color-bg-alt);
        }

        .section-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          margin-bottom: 2.5rem;
          gap: 1rem;
        }

        .section-link {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.9rem;
          font-weight: 500;
          color: var(--color-olive);
          text-decoration: none;
          white-space: nowrap;
          transition: gap var(--transition-fast);
        }

        .section-link:hover {
          gap: 0.65rem;
        }

        /* Destination Grid */
        .dest-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }

        @media (min-width: 640px) {
          .dest-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (min-width: 1024px) {
          .dest-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        /* Category Grid */
        .cat-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
        }

        @media (min-width: 640px) {
          .cat-grid {
            grid-template-columns: repeat(4, 1fr);
          }
        }

        @media (min-width: 1024px) {
          .cat-grid {
            grid-template-columns: repeat(4, 1fr);
            gap: 1.25rem;
          }
        }

        /* Inspiration Grid */
        .inspo-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }

        @media (min-width: 768px) {
          .inspo-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        .inspo-card {
          cursor: pointer;
        }

        .inspo-card-img-wrapper {
          position: relative;
          aspect-ratio: 16 / 10;
          overflow: hidden;
        }

        .inspo-card-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .inspo-card:hover .inspo-card-img {
          transform: scale(1.05);
        }

        .inspo-card-tag {
          position: absolute;
          top: 0.75rem;
          left: 0.75rem;
        }

        .inspo-card-content {
          padding: 1.15rem;
        }

        .inspo-card-title {
          font-family: var(--font-heading);
          font-size: 1.05rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
          line-height: 1.35;
        }

        .inspo-card-excerpt {
          font-size: 0.88rem;
          color: var(--color-text-secondary);
          line-height: 1.5;
          margin-bottom: 0.75rem;
        }

        .inspo-card-meta {
          font-size: 0.78rem;
          color: var(--color-text-tertiary);
        }

        /* CTA Banner */
        .cta-banner {
          background: var(--color-olive);
          border-radius: var(--radius-xl);
          padding: 3rem 2rem;
          text-align: center;
        }

        @media (min-width: 768px) {
          .cta-banner {
            padding: 4rem 3rem;
          }
        }

        .cta-banner-title {
          font-family: var(--font-heading);
          font-size: 1.75rem;
          color: white;
          margin-bottom: 0.75rem;
        }

        @media (min-width: 768px) {
          .cta-banner-title {
            font-size: 2.25rem;
          }
        }

        .cta-banner-text {
          color: rgba(255,255,255,0.8);
          font-size: 1rem;
          margin-bottom: 2rem;
          max-width: 480px;
          margin-left: auto;
          margin-right: auto;
        }

        .cta-banner .btn-primary {
          background: white;
          color: var(--color-olive);
        }

        .cta-banner .btn-primary:hover {
          background: var(--color-bg);
        }
      `}</style>
    </main>
  );
}
