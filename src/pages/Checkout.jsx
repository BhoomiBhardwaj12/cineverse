import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { CreditCard, Smartphone, ShieldCheck, Cpu } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Checkout() {
  const { selectedShow, selectedSeats, completeBooking, navigateTo } = useContext(AppContext);
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [donate, setDonate] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState(0);

  if (!selectedShow || selectedSeats.length === 0) {
    return (
      <div className="container mt-8 text-center">
        <h3>No Seats Selected for Checkout</h3>
        <button className="btn-primary mt-4" onClick={() => navigateTo('home')}>Go Home</button>
      </div>
    );
  }

  const { movie, theater, date, time } = selectedShow;

  const getSeatCategory = (row) => {
    if (['G', 'H'].includes(row)) return 350;
    if (['C', 'D', 'E', 'F'].includes(row)) return 250;
    return 180;
  };

  // Calculations
  const basePrice = selectedSeats.reduce((sum, seatId) => {
    return sum + getSeatCategory(seatId.charAt(0));
  }, 0);

  const convenienceFee = selectedSeats.length * 28; // ₹28 per ticket fee
  const gst = Math.round(convenienceFee * 0.18); // 18% GST on convenience fee
  const charityAmount = donate ? selectedSeats.length * 2 : 0; // ₹2 per ticket charity
  const grandTotal = basePrice + convenienceFee + gst + charityAmount;

  // Simulated PG steps
  const simulatedSteps = [
    { title: 'Contacting Payment Gateway', desc: 'Secure connection established. Routing transaction.' },
    { title: 'Verifying Token Signatures', desc: 'Validating JWT credential claims and anti-CSRF signatures.' },
    { title: 'Writing Transaction Status', desc: 'Registering PENDING record in PostgreSQL schema.' },
    { title: 'Finalizing Seat Lock Release', desc: 'Clearing transient Redis locks for booking confirmation.' },
    { title: 'Enqueueing Notification Broker', desc: 'Publishing routing payload into RabbitMQ exchange.' }
  ];

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setProcessingStep(0);

    // Step 0 -> Step 1 -> Step 2 -> Step 3 -> Step 4 -> Complete
    const stepTimers = [];
    simulatedSteps.forEach((_, idx) => {
      const timer = setTimeout(() => {
        setProcessingStep(idx);
      }, idx * 600);
      stepTimers.push(timer);
    });

    const completionTimer = setTimeout(() => {
      // Trigger confetti
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });

      // Complete booking state in context
      completeBooking({
        totalAmount: grandTotal,
        method: paymentMethod.toUpperCase()
      });
    }, simulatedSteps.length * 600 + 400);

    return () => {
      stepTimers.forEach(t => clearTimeout(t));
      clearTimeout(completionTimer);
    };
  };

  return (
    <div className="checkout-page fade-in">
      {isProcessing ? (
        /* Processing Payment Overlay screen */
        <div className="payment-processing-overlay">
          <div className="processing-card">
            <div className="payment-loader-spinner"></div>
            <h3>Processing Your Ticket Payment</h3>
            <p className="payment-sub">Awaiting confirmation from bank networks...</p>
            
            <div className="processing-progress-list">
              {simulatedSteps.map((step, idx) => {
                let status = 'pending';
                if (idx < processingStep) status = 'completed';
                else if (idx === processingStep) status = 'active';

                return (
                  <div key={idx} className={`progress-step-item ${status}`}>
                    <div className="step-bullet">
                      {status === 'completed' ? '✓' : idx + 1}
                    </div>
                    <div className="step-text-content">
                      <div className="step-title">{step.title}</div>
                      <div className="step-desc">{step.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>
            
            <div className="architectural-tag">
              <Cpu size={14} className="icon-pulse" />
              <span>Simulated backend execution trace</span>
            </div>
          </div>
        </div>
      ) : (
        /* Regular Checkout Screen */
        <div className="checkout-container container">
          <div className="checkout-main-grid">
            
            {/* Left Column: Payment Options */}
            <div className="payment-section-col">
              <div className="checkout-section-card">
                <h3>Select Payment Method</h3>
                <p className="section-subtitle">Choose from secure banking options</p>
                
                <form onSubmit={handlePaymentSubmit}>
                  <div className="payment-methods-grid">
                    <label className={`pay-method-label ${paymentMethod === 'upi' ? 'selected' : ''}`}>
                      <input 
                        type="radio" 
                        name="pay-method" 
                        value="upi"
                        checked={paymentMethod === 'upi'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                      />
                      <Smartphone className="method-icon" />
                      <div>
                        <h5>UPI (Unified Payment Interface)</h5>
                        <p>Google Pay, PhonePe, Paytm, BHIM</p>
                      </div>
                    </label>

                    <label className={`pay-method-label ${paymentMethod === 'card' ? 'selected' : ''}`}>
                      <input 
                        type="radio" 
                        name="pay-method" 
                        value="card"
                        checked={paymentMethod === 'card'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                      />
                      <CreditCard className="method-icon" />
                      <div>
                        <h5>Credit / Debit Card</h5>
                        <p>Visa, MasterCard, RuPay, Diners Club</p>
                      </div>
                    </label>
                  </div>

                  {paymentMethod === 'upi' && (
                    <div className="upi-input-group animate-fade">
                      <label>Enter Virtual Payment Address (VPA) / UPI ID</label>
                      <input 
                        type="text" 
                        placeholder="username@okaxis" 
                        required 
                        className="checkout-input"
                      />
                      <span className="input-helper">Eg: john@upi or 9876543210@paytm</span>
                    </div>
                  )}

                  {paymentMethod === 'card' && (
                    <div className="card-input-group animate-fade">
                      <div className="form-group">
                        <label>Card Number</label>
                        <input 
                          type="text" 
                          placeholder="4111 2222 3333 4444" 
                          maxLength={19}
                          required 
                          className="checkout-input"
                        />
                      </div>
                      <div className="form-row-2">
                        <div className="form-group">
                          <label>Expiry Date</label>
                          <input 
                            type="text" 
                            placeholder="MM/YY" 
                            maxLength={5}
                            required 
                            className="checkout-input"
                          />
                        </div>
                        <div className="form-group">
                          <label>CVV / CVC</label>
                          <input 
                            type="password" 
                            placeholder="***" 
                            maxLength={3}
                            required 
                            className="checkout-input"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="checkout-trust-badge">
                    <ShieldCheck size={16} className="text-success" />
                    <span>Your transaction is secured with industry-standard TLS encryption.</span>
                  </div>

                  <button type="submit" className="pay-amount-btn">
                    Pay ₹{grandTotal}
                  </button>
                </form>
              </div>
            </div>

            {/* Right Column: Bill Summary */}
            <div className="summary-section-col">
              <div className="checkout-section-card summary-card">
                <h3>Order Summary</h3>
                <div className="summary-movie-info">
                  <h4>{movie.title}</h4>
                  <p className="summary-theater-name">{theater.name}</p>
                  <p className="summary-showtime">{date} | {time}</p>
                  <p className="summary-seats">
                    Seats: <span>{selectedSeats.join(', ')}</span> ({selectedSeats.length} Tickets)
                  </p>
                </div>

                <hr className="summary-divider" />

                <div className="bill-details-table">
                  <div className="bill-row">
                    <span>Ticket Subtotal</span>
                    <span>₹{basePrice}</span>
                  </div>
                  <div className="bill-row">
                    <span>Convenience Fee</span>
                    <span>₹{convenienceFee}</span>
                  </div>
                  <div className="bill-row">
                    <span>GST (18% on convenience fee)</span>
                    <span>₹{gst}</span>
                  </div>
                  
                  <div className="bill-row charity-checkbox-row">
                    <label className="charity-checkbox-label">
                      <input 
                        type="checkbox" 
                        checked={donate} 
                        onChange={(e) => setDonate(e.target.checked)}
                      />
                      <div>
                        <strong>Donate to BookASmile</strong>
                        <p>₹2 per ticket contribution for children in need.</p>
                      </div>
                    </label>
                    <span>₹{charityAmount}</span>
                  </div>

                  <hr className="summary-divider" />

                  <div className="bill-row grand-total-row">
                    <span>Amount Payable</span>
                    <span>₹{grandTotal}</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
