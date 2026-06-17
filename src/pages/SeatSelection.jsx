import React, { useContext, useState, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import { Info, Lock, ShoppingBag } from 'lucide-react';

export default function SeatSelection() {
  const {
    selectedShow,
    selectedSeats,
    redisLocks,
    bookings,
    currentUser,
    setIsAuthModalOpen,
    toggleSeatSelection,
    navigateTo
  } = useContext(AppContext);

  const [timeLeft, setTimeLeft] = useState('');

  if (!selectedShow) {
    return (
      <div className="container mt-8 text-center">
        <h3>No Show Selected</h3>
        <button className="btn-primary mt-4" onClick={() => navigateTo('home')}>Go Home</button>
      </div>
    );
  }

  const { showId, movie, theater, date, time } = selectedShow;

  // Seating grid configuration
  const rows = ['H', 'G', 'F', 'E', 'D', 'C', 'B', 'A']; // G-H: VIP, C-F: Premium, A-B: Executive
  const seatNums = Array.from({ length: 15 }, (_, i) => i + 1);

  const getSeatCategory = (row) => {
    if (['G', 'H'].includes(row)) return { name: 'VIP', price: 350 };
    if (['C', 'D', 'E', 'F'].includes(row)) return { name: 'PREMIUM', price: 250 };
    return { name: 'EXECUTIVE', price: 180 };
  };

  // Determine if seat is already booked (simulated PostgreSQL database)
  const isSeatBooked = (seatId) => {
    return bookings.some(
      (b) => b.showId === showId && b.seats.includes(seatId)
    );
  };

  // Countdown timer logic based on Redis locks TTL
  useEffect(() => {
    if (selectedSeats.length === 0) {
      setTimeLeft('');
      return;
    }

    const interval = setInterval(() => {
      const now = Date.now();
      const expiries = selectedSeats.map((seatId) => {
        const lockKey = `${showId}::${seatId}`;
        return redisLocks[lockKey] || 0;
      }).filter(exp => exp > 0);

      if (expiries.length === 0) {
        setTimeLeft('');
        clearInterval(interval);
        return;
      }

      // Min expiry determines session timeout
      const minExpiry = Math.min(...expiries);
      const diff = minExpiry - now;

      if (diff <= 0) {
        setTimeLeft('Expired');
        clearInterval(interval);
      } else {
        const m = Math.floor(diff / 60000);
        const s = Math.floor((diff % 60000) / 1000);
        setTimeLeft(`${m}:${s.toString().padStart(2, '0')}`);
      }
    }, 500);

    return () => clearInterval(interval);
  }, [selectedSeats, redisLocks, showId]);

  // Calculate Subtotal
  const calculateSubtotal = () => {
    return selectedSeats.reduce((sum, seatId) => {
      const row = seatId.charAt(0);
      return sum + getSeatCategory(row).price;
    }, 0);
  };

  const handleCheckoutClick = () => {
    if (selectedSeats.length === 0) return;
    
    if (!currentUser) {
      setIsAuthModalOpen(true);
    } else {
      navigateTo('checkout');
    }
  };

  return (
    <div className="seat-selection-page fade-in">
      {/* Mini details Header */}
      <div className="seat-page-header">
        <div className="container header-flex">
          <div>
            <h2>{movie.title}</h2>
            <p className="seat-header-meta">
              <span>{theater.name}</span>
              <span>|</span>
              <span>{date}</span>
              <span>|</span>
              <span>{time}</span>
            </p>
          </div>
          <button className="change-show-btn" onClick={() => navigateTo('shows')}>
            Change Showtime
          </button>
        </div>
      </div>

      <div className="seat-layout-container container">
        {/* Screen Indicator */}
        <div className="screen-wrapper">
          <div className="curved-screen"></div>
          <p className="screen-label">All eyes this way (Screen)</p>
        </div>

        {/* Seating Grid */}
        <div className="seating-grid">
          {rows.map((row) => {
            const cat = getSeatCategory(row);
            return (
              <div key={row} className="seat-row">
                <span className="row-label">{row}</span>
                
                <div className="row-seats">
                  {seatNums.map((num) => {
                    const seatId = `${row}${num}`;
                    const booked = isSeatBooked(seatId);
                    const selected = selectedSeats.includes(seatId);
                    const lockKey = `${showId}::${seatId}`;
                    const isLockedBySelf = selected;
                    const isLockedByOther = redisLocks[lockKey] && !selected;

                    let seatClass = 'seat available';
                    if (booked) seatClass = 'seat booked';
                    else if (selected) seatClass = 'seat selected';
                    else if (isLockedByOther) seatClass = 'seat locked-external';

                    return (
                      <button
                        key={seatId}
                        className={seatClass}
                        disabled={booked || isLockedByOther}
                        onClick={() => toggleSeatSelection(seatId)}
                        title={`Seat ${seatId} - ₹${cat.price} (${cat.name})`}
                      >
                        {isLockedByOther ? (
                          <Lock size={10} className="seat-lock-icon" />
                        ) : (
                          num
                        )}
                      </button>
                    );
                  })}
                </div>
                
                <span className="row-label right-side">{row}</span>
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="seating-legend">
          <div className="legend-item">
            <span className="legend-box seat available"></span>
            <span>Available</span>
          </div>
          <div className="legend-item">
            <span className="legend-box seat selected"></span>
            <span>Selected</span>
          </div>
          <div className="legend-item">
            <span className="legend-box seat booked"></span>
            <span>Sold</span>
          </div>
          <div className="legend-item">
            <span className="legend-box seat locked-external">
              <Lock size={10} />
            </span>
            <span>Locked (Other)</span>
          </div>
        </div>

        {/* Pricing Category Guidelines */}
        <div className="pricing-categories-info">
          <div className="category-info-card vip">
            <h5>VIP</h5>
            <p>Rows G-H • ₹350</p>
          </div>
          <div className="category-info-card premium">
            <h5>Premium</h5>
            <p>Rows C-F • ₹250</p>
          </div>
          <div className="category-info-card executive">
            <h5>Executive</h5>
            <p>Rows A-B • ₹180</p>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Bar */}
      {selectedSeats.length > 0 && (
        <div className="booking-summary-sticky-bar fade-in">
          <div className="container sticky-flex">
            <div className="sticky-seats-info">
              <span className="seats-count">{selectedSeats.length} Seats Selected</span>
              <div className="seats-list">
                {selectedSeats.map(s => (
                  <span key={s} className="seat-summary-badge">{s}</span>
                ))}
              </div>
            </div>

            {timeLeft && (
              <div className="sticky-timer-box">
                <Info size={14} />
                <span>Redis lock hold: <strong className={timeLeft === 'Expired' || timeLeft.startsWith('0:') ? 'warning-timer' : ''}>{timeLeft}</strong></span>
              </div>
            )}

            <div className="sticky-proceed-box">
              <div className="price-summary-box">
                <span className="total-label">Subtotal:</span>
                <span className="total-val">₹{calculateSubtotal()}</span>
              </div>
              <button 
                className="proceed-checkout-btn"
                onClick={handleCheckoutClick}
              >
                <ShoppingBag size={16} />
                <span>{currentUser ? 'Proceed to Pay' : 'Sign In & Pay'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
