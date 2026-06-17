import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { Ticket, User, Mail, Calendar, Compass, ShieldCheck } from 'lucide-react';

export default function Dashboard() {
  const { currentUser, bookings, logout, navigateTo } = useContext(AppContext);

  if (!currentUser) {
    return (
      <div className="container mt-8 text-center py-12 fade-in">
        <div className="empty-dashboard-card">
          <Ticket size={48} className="empty-icon text-muted" />
          <h3>Access Denied</h3>
          <p className="mt-2 text-gray">Please sign in to view your tickets and profile dashboard.</p>
          <button className="btn-primary mt-6" onClick={() => navigateTo('home')}>
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  // Generate stylized custom QR patterns for ticket renders
  const renderQRCodeWidget = (bookingId) => {
    return (
      <div className="custom-qr-code" title={`Ref: ${bookingId}`}>
        {/* QR Corner Anchor Boxes */}
        <div className="qr-anchor top-left"></div>
        <div className="qr-anchor top-right"></div>
        <div className="qr-anchor bottom-left"></div>
        
        {/* Fill random mini blocks inside */}
        <div className="qr-dots-grid">
          {Array.from({ length: 49 }, (_, i) => {
            const isFilled = (i * 3 + bookingId.charCodeAt(i % bookingId.length)) % 2 === 0;
            return (
              <span 
                key={i} 
                className={`qr-dot ${isFilled ? 'filled' : ''}`}
              ></span>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="dashboard-page container fade-in">
      <div className="dashboard-grid">
        
        {/* Profile Card Sidebar */}
        <div className="profile-sidebar-col">
          <div className="profile-details-card">
            <div className="profile-avatar">
              <span>{currentUser.name.split(' ').map(n => n[0]).join('')}</span>
            </div>
            
            <h3 className="profile-name">{currentUser.name}</h3>
            <p className="profile-meta-email">
              <Mail size={14} />
              <span>{currentUser.email}</span>
            </p>

            <div className="jwt-session-box">
              <div className="jwt-header">
                <ShieldCheck size={14} />
                <span>Active JWT Session token</span>
              </div>
              <textarea 
                readOnly 
                value={currentUser.token}
                className="jwt-token-textarea"
              />
              <span className="jwt-desc-helper">Decoded in Auth microservice. Roles: [USER]</span>
            </div>

            <button className="dashboard-logout-btn" onClick={logout}>
              Sign Out
            </button>
          </div>
        </div>

        {/* Tickets Columns */}
        <div className="tickets-display-col">
          <div className="section-title-header mb-6">
            <h2>Your Booking History</h2>
            <p>Displaying confirmed tickets from PostgreSQL bookings ledger</p>
          </div>

          {bookings.length === 0 ? (
            <div className="empty-tickets-card">
              <Ticket size={36} />
              <h4>No Tickets Booked Yet</h4>
              <p>Explore recommended movies in your city and book some tickets!</p>
              <button 
                className="explore-movies-btn"
                onClick={() => navigateTo('home')}
              >
                Explore Movies
              </button>
            </div>
          ) : (
            <div className="bookings-list">
              {bookings.map((booking) => {
                const isUpcoming = new Date(booking.date) >= new Date().setHours(0,0,0,0);
                return (
                  <div key={booking.id} className="ticket-card fade-in">
                    
                    {/* Left Section: Details */}
                    <div className="ticket-details-pane">
                      <div className="ticket-status-row">
                        <span className={`status-pill ${isUpcoming ? 'upcoming' : 'past'}`}>
                          {isUpcoming ? 'Upcoming Show' : 'Completed'}
                        </span>
                        <span className="ticket-ref-id">ID: {booking.id}</span>
                      </div>
                      
                      <h3 className="ticket-movie-title">{booking.movie.title}</h3>
                      <p className="ticket-theater">{booking.theater.name}</p>
                      
                      <div className="ticket-date-time-row">
                        <div className="meta-box">
                          <Calendar size={14} />
                          <span>{booking.date}</span>
                        </div>
                        <div className="meta-box">
                          <Compass size={14} />
                          <span>{booking.time}</span>
                        </div>
                      </div>

                      <div className="ticket-seats-amount">
                        <div className="seats-box">
                          <span>Seats:</span>
                          <strong>{booking.seats.join(', ')}</strong>
                        </div>
                        <div className="amount-box">
                          <span>Amount Paid:</span>
                          <strong>₹{booking.amount}</strong>
                        </div>
                      </div>
                    </div>

                    {/* Dotted Divider Line (Ticket tear style) */}
                    <div className="ticket-divider-gutter">
                      <div className="tear-notch top"></div>
                      <div className="dashed-line"></div>
                      <div className="tear-notch bottom"></div>
                    </div>

                    {/* Right Section: QR Barcode */}
                    <div className="ticket-qr-pane">
                      {renderQRCodeWidget(booking.id)}
                      <span className="scan-instructions">Scan at Cinema Entry</span>
                    </div>

                  </div>
                );
              })}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
