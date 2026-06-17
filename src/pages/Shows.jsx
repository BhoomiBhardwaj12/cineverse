import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { Calendar, Search } from 'lucide-react';

export default function Shows() {
  const { selectedMovie, theaters, navigateTo } = useContext(AppContext);
  const [selectedDateIndex, setSelectedDateIndex] = useState(0);

  if (!selectedMovie) {
    return (
      <div className="container mt-8 text-center">
        <h3>No Movie Selected</h3>
        <button className="btn-primary mt-4" onClick={() => navigateTo('home')}>Go Home</button>
      </div>
    );
  }

  // Generate 4 mock dates starting from today
  const getMockDates = () => {
    const dates = [];
    const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
    const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    
    for (let i = 0; i < 4; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      dates.push({
        dayName: days[d.getDay()],
        dayNum: d.getDate(),
        month: months[d.getMonth()],
        fullString: d.toDateString()
      });
    }
    return dates;
  };

  const dates = getMockDates();

  // Mock Show Times with status (available, fast, full) and price
  const SHOW_TIMES_CONFIG = [
    { time: '10:00 AM', status: 'available', price: 180 },
    { time: '01:15 PM', status: 'filling-fast', price: 250 },
    { time: '04:30 PM', status: 'available', price: 250 },
    { time: '08:00 PM', status: 'filling-fast', price: 350 },
    { time: '10:45 PM', status: 'available', price: 180 }
  ];

  const handleTimeSelection = (theater, timeObj) => {
    const showId = `${selectedMovie.id}_${theater.id}_${dates[selectedDateIndex].dayNum}_${timeObj.time.replace(/\s+/g, '')}`;
    
    const showDetails = {
      showId,
      movie: selectedMovie,
      theater: theater,
      date: dates[selectedDateIndex].fullString,
      time: timeObj.time,
      price: timeObj.price
    };

    navigateTo('seat-selection', showDetails);
  };

  return (
    <div className="shows-page fade-in">
      {/* Page Header */}
      <div className="shows-page-header">
        <div className="container header-flex">
          <div>
            <h1>{selectedMovie.title}</h1>
            <div className="shows-meta-info">
              <span className="rating-badge">★ {selectedMovie.rating}</span>
              <span>{selectedMovie.genre}</span>
              <span>•</span>
              <span>{selectedMovie.duration}</span>
            </div>
          </div>
          <button className="change-movie-btn" onClick={() => navigateTo('home')}>
            Change Movie
          </button>
        </div>
      </div>

      {/* Date Selector Strip */}
      <div className="date-selector-strip">
        <div className="container date-flex">
          <div className="dates-row">
            {dates.map((date, idx) => (
              <button
                key={idx}
                className={`date-btn-card ${selectedDateIndex === idx ? 'active' : ''}`}
                onClick={() => setSelectedDateIndex(idx)}
              >
                <span className="date-card-day">{date.dayName}</span>
                <span className="date-card-num">{date.dayNum}</span>
                <span className="date-card-month">{date.month}</span>
              </button>
            ))}
          </div>
          <div className="date-indicator">
            <Calendar size={16} />
            <span>Selected Date: {dates[selectedDateIndex].fullString}</span>
          </div>
        </div>
      </div>

      {/* Theaters & Showtimes List */}
      <div className="theater-listings container">
        <div className="listings-legend">
          <span className="legend-item"><span className="dot legend-avail"></span> Available</span>
          <span className="legend-item"><span className="dot legend-fast"></span> Filling Fast</span>
          <span className="legend-item"><span className="dot legend-full"></span> Sold Out</span>
        </div>

        <div className="theaters-list-container">
          {theaters.map((theater) => (
            <div key={theater.id} className="theater-card-item">
              <div className="theater-info-side">
                <h3 className="theater-name">{theater.name}</h3>
                <p className="theater-location">📍 {theater.location}</p>
                <div className="theater-amenities">
                  <span className="amenity">M-Ticket</span>
                  <span className="amenity">Food & Beverage</span>
                </div>
              </div>
              
              <div className="theater-times-side">
                {SHOW_TIMES_CONFIG.map((timeObj, tIdx) => (
                  <div key={tIdx} className="showtime-block">
                    <button
                      className={`time-chip-btn ${timeObj.status}`}
                      onClick={() => handleTimeSelection(theater, timeObj)}
                    >
                      {timeObj.time}
                    </button>
                    <span className="time-chip-price">₹{timeObj.price}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
