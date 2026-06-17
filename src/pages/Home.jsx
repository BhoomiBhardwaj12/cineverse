import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { Play, Star, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Home() {
  const { movies, navigateTo, searchQuery, selectedCity } = useContext(AppContext);
  const [activeSlide, setActiveSlide] = useState(0);

  // Filter movies based on search query
  const filteredMovies = movies.filter(movie => 
    movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    movie.genre.toLowerCase().includes(searchQuery.toLowerCase()) ||
    movie.language.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const heroBanners = [
    {
      id: 'm3',
      title: 'Spider-Man: Beyond the Spider-Verse',
      subtitle: 'Experience the Multiverse in IMAX 3D',
      bg: 'linear-gradient(to right, rgba(11, 12, 16, 0.95), rgba(11, 12, 16, 0.4)), url("https://images.unsplash.com/photo-1635805737707-575885ab0820?auto=format&fit=crop&w=1200&q=80")',
      desc: 'The final chapter of the Spider-Verse trilogy arrives. Miles Morales faces his ultimate battle to save his family and the multiverse.'
    },
    {
      id: 'm1',
      title: 'Dune: Part Two',
      subtitle: 'The Cinematic Masterpiece Returns',
      bg: 'linear-gradient(to right, rgba(11, 12, 16, 0.95), rgba(11, 12, 16, 0.4)), url("https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=80")',
      desc: 'Follow the mythical journey of Paul Atreides as he unites with Chani and the Fremen to seek revenge against the conspirators.'
    }
  ];

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % heroBanners.length);
  };

  const handlePrevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + heroBanners.length) % heroBanners.length);
  };

  const activeMovie = movies.find(m => m.id === heroBanners[activeSlide].id);

  return (
    <div className="home-page fade-in">
      {/* Hero Carousel Banner */}
      {!searchQuery && (
        <div 
          className="hero-slider"
          style={{ backgroundImage: `linear-gradient(to right, #0b0c10 30%, rgba(11, 12, 16, 0.6) 70%, rgba(11, 12, 16, 0.2) 100%), ${heroBanners[activeSlide].bg.substring(heroBanners[activeSlide].bg.indexOf('url'))}` }}
        >
          <div className="hero-content container">
            <span className="hero-badge">RECOMMENDED FOR YOU</span>
            <h1 className="hero-title">{heroBanners[activeSlide].title}</h1>
            <p className="hero-subtitle">{heroBanners[activeSlide].subtitle}</p>
            <p className="hero-desc">{heroBanners[activeSlide].desc}</p>
            <div className="hero-actions">
              <button 
                className="hero-book-btn"
                onClick={() => activeMovie && navigateTo('movie-details', activeMovie)}
              >
                <Play size={18} fill="currentColor" />
                <span>Book Tickets</span>
              </button>
            </div>
          </div>
          
          <button className="slider-nav prev" onClick={handlePrevSlide}>
            <ChevronLeft size={24} />
          </button>
          <button className="slider-nav next" onClick={handleNextSlide}>
            <ChevronRight size={24} />
          </button>
        </div>
      )}

      {/* Movies Grid */}
      <div className="movies-section container">
        <div className="section-header">
          <h2>Recommended Movies in <span className="text-primary">{selectedCity}</span></h2>
          <p>Showing current active releases</p>
        </div>

        {filteredMovies.length === 0 ? (
          <div className="no-movies-found">
            <h3>No movies found matching "{searchQuery}"</h3>
            <p>Try searching for other terms like Sci-Fi, English, Action, or specific movie names.</p>
          </div>
        ) : (
          <div className="movies-grid">
            {filteredMovies.map((movie) => (
              <div 
                key={movie.id} 
                className="movie-card"
                onClick={() => navigateTo('movie-details', movie)}
              >
                <div className="movie-poster-container" style={{ background: movie.posterBg }}>
                  <div className="movie-poster-overlay">
                    <button className="card-book-btn">View Details</button>
                  </div>
                  {/* Styled fallback poster look */}
                  <div className="fallback-poster-content">
                    <span className="fallback-poster-icon">🎬</span>
                    <span className="fallback-poster-title">{movie.title}</span>
                    <span className="fallback-poster-lang">{movie.language.split(',')[0]}</span>
                  </div>
                  
                  {/* Rating Badge Overlay */}
                  <div className="poster-rating-badge">
                    <Star size={14} className="star-rating-icon" />
                    <span className="rating-num">{movie.rating}</span>
                    <span className="rating-votes">({movie.votes})</span>
                  </div>
                </div>
                
                <div className="movie-card-info">
                  <h3 className="movie-card-title">{movie.title}</h3>
                  <div className="movie-card-meta">
                    <span className="movie-card-format">{movie.format.split(',')[0]}</span>
                    <span className="dot-divider">•</span>
                    <span className="movie-card-genre">{movie.genre.split(' / ')[0]}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Corporate Features Banners (matching BookMyShow) */}
      <div className="promotions-section container">
        <div className="promo-grid">
          <div className="promo-card bg-gradient-red">
            <h3>🎟️ ShowTime Stream</h3>
            <p>New movies every week. Rent or buy titles directly from your comfort.</p>
          </div>
          <div className="promo-card bg-gradient-blue">
            <h3>🎭 Live Events & Plays</h3>
            <p>Explore concerts, local standup shows, and theatrical plays in your city.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
