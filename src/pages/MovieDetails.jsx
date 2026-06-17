import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { Star, Clock, Calendar, Heart, Shield } from 'lucide-react';

export default function MovieDetails() {
  const { selectedMovie, navigateTo } = useContext(AppContext);

  if (!selectedMovie) {
    return (
      <div className="container mt-8 text-center">
        <h3>No Movie Selected</h3>
        <button className="btn-primary mt-4" onClick={() => navigateTo('home')}>Go Home</button>
      </div>
    );
  }

  return (
    <div className="movie-details-page fade-in">
      {/* Hero Header Area */}
      <div 
        className="movie-details-hero"
        style={{ background: `linear-gradient(to right, #0b0c10 20%, rgba(11, 12, 16, 0.8) 60%, rgba(11, 12, 16, 0.4) 100%), ${selectedMovie.posterBg}` }}
      >
        <div className="details-hero-container container">
          {/* Poster Box */}
          <div className="details-poster-box" style={{ background: selectedMovie.posterBg }}>
            <div className="details-poster-fallback">
              <span className="poster-icon">🍿</span>
              <span className="poster-title">{selectedMovie.title}</span>
            </div>
          </div>

          {/* Details Content */}
          <div className="details-text-box">
            <h1 className="details-movie-title">{selectedMovie.title}</h1>
            
            <div className="details-rating-strip">
              <div className="rating-pill">
                <Star size={18} fill="#f84464" stroke="#f84464" />
                <span className="rating-value">{selectedMovie.rating}/10</span>
                <span className="rating-votes-count">({selectedMovie.votes} Votes)</span>
              </div>
              <button className="rate-now-btn">
                <Heart size={14} />
                <span>Rate now</span>
              </button>
            </div>

            <div className="details-formats-row">
              {selectedMovie.format.split(', ').map(f => (
                <span key={f} className="format-tag">{f}</span>
              ))}
              <span className="middot">•</span>
              {selectedMovie.language.split(', ').map(l => (
                <span key={l} className="lang-tag">{l}</span>
              ))}
            </div>

            <div className="details-duration-row">
              <span className="meta-item">
                <Clock size={14} />
                <span>{selectedMovie.duration}</span>
              </span>
              <span className="middot">•</span>
              <span className="meta-item">
                <Calendar size={14} />
                <span>{selectedMovie.releaseDate}</span>
              </span>
            </div>

            <button 
              className="book-tickets-cta"
              onClick={() => navigateTo('shows')}
            >
              Book Tickets
            </button>
          </div>
        </div>
      </div>

      {/* Main Info Section */}
      <div className="details-info-section container">
        <div className="info-grid">
          {/* Left Side: About & Cast */}
          <div className="info-main-col">
            <div className="about-movie-box">
              <h3>About the Movie</h3>
              <p className="movie-synopsis">{selectedMovie.synopsis}</p>
            </div>

            <hr className="details-divider" />

            <div className="cast-box">
              <h3>Cast</h3>
              <div className="cast-avatars-row">
                {selectedMovie.cast.map((member, i) => (
                  <div key={i} className="cast-card">
                    <div className="cast-avatar-circle">
                      <span>{member.image}</span>
                    </div>
                    <div className="cast-name">{member.name}</div>
                    <div className="cast-role">{member.role}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side: Offers & Info */}
          <div className="info-side-col">
            <div className="offers-card">
              <h4>Applicable Offers</h4>
              <ul className="offers-list">
                <li>
                  <span className="offer-tag">BANK OFFER</span>
                  <p>Get 20% discount up to ₹120 using select Credit Cards.</p>
                </li>
                <li>
                  <span className="offer-tag">STREAM SPECIAL</span>
                  <p>Book this ticket and get a free stream voucher code.</p>
                </li>
              </ul>
            </div>

            <div className="safety-card">
              <Shield size={18} className="safety-icon" />
              <div>
                <h5>ShowTime Safety Shield</h5>
                <p>Contactless ticketing, sanitised auditoriums, and temperature checks at entry gates.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
