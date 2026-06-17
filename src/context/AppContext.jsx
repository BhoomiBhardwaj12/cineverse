import React, { createContext, useState, useEffect, useRef } from 'react';

export const AppContext = createContext();

// Mock Initial Movie Data
const INITIAL_MOVIES = [
  {
    id: 'm1',
    title: 'Dune: Part Two',
    genre: 'Sci-Fi / Adventure / Action',
    rating: '9.3',
    votes: '245.8K',
    duration: '2h 46m',
    language: 'English, Hindi',
    format: '2D, 3D, IMAX 2D',
    releaseDate: 'Mar 1, 2026',
    posterBg: 'linear-gradient(135deg, #2c1b18 0%, #0d0807 100%)',
    accentColor: '#e0a96d',
    synopsis: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family. Facing a choice between the love of his life and the fate of the universe, he endeavors to prevent a terrible future only he can foresee.',
    cast: [
      { name: 'Timothée Chalamet', role: 'Paul Atreides', image: 'TC' },
      { name: 'Zendaya', role: 'Chani', image: 'Z' },
      { name: 'Rebecca Ferguson', role: 'Lady Jessica', image: 'RF' },
      { name: 'Austin Butler', role: 'Feyd-Rautha Harkonnen', image: 'AB' }
    ]
  },
  {
    id: 'm2',
    title: 'Pushpa 2: The Rule',
    genre: 'Action / Thriller / Drama',
    rating: '9.1',
    votes: '512.4K',
    duration: '3h 01m',
    language: 'Telugu, Hindi, Tamil, Kannada, Malayalam',
    format: '2D, 3D',
    releaseDate: 'Dec 5, 2025',
    posterBg: 'linear-gradient(135deg, #1b2614 0%, #090e06 100%)',
    accentColor: '#a1e06d',
    synopsis: 'The clash continues between Pushpa Raj and Bhanwar Singh Shekhawat. Pushpa, now a powerful syndicate head, rules the red sandalwood smuggling empire, facing political rivals and law enforcement with his signature style and swagger.',
    cast: [
      { name: 'Allu Arjun', role: 'Pushpa Raj', image: 'AA' },
      { name: 'Rashmika Mandanna', role: 'Srivalli', image: 'RM' },
      { name: 'Fahadh Faasil', role: 'Bhanwar Singh Shekhawat', image: 'FF' }
    ]
  },
  {
    id: 'm3',
    title: 'Spider-Man: Beyond the Spider-Verse',
    genre: 'Animation / Action / Sci-Fi',
    rating: '9.6',
    votes: '189.2K',
    duration: '2h 20m',
    language: 'English, Hindi, Tamil, Telugu',
    format: '2D, 3D, 4DX',
    releaseDate: 'May 15, 2026',
    posterBg: 'linear-gradient(135deg, #18223c 0%, #080b14 100%)',
    accentColor: '#f84464',
    synopsis: 'Miles Morales traverses the multiverse with Gwen Stacy and a new team of Spider-People to face off with a villain more powerful than anything they have ever encountered, trying to save his father and rewrite his own destiny.',
    cast: [
      { name: 'Shameik Moore', role: 'Miles Morales', image: 'SM' },
      { name: 'Hailee Steinfeld', role: 'Gwen Stacy', image: 'HS' },
      { name: 'Oscar Isaac', role: 'Miguel O\'Hara', image: 'OI' }
    ]
  },
  {
    id: 'm4',
    title: 'Gladiator II',
    genre: 'Action / Drama / Historical',
    rating: '8.8',
    votes: '95.6K',
    duration: '2h 30m',
    language: 'English',
    format: '2D, IMAX 2D',
    releaseDate: 'Nov 15, 2025',
    posterBg: 'linear-gradient(135deg, #2b1d1d 0%, #0f0a0a 100%)',
    accentColor: '#cda869',
    synopsis: 'Years after witnessing the death of the revered hero Maximus at the hands of his uncle, Lucius is forced to enter the Colosseum after his home is conquered by the tyrannical Emperors who now lead Rome with an iron fist.',
    cast: [
      { name: 'Paul Mescal', role: 'Lucius Verus', image: 'PM' },
      { name: 'Pedro Pascal', role: 'Marcus Acacius', image: 'PP' },
      { name: 'Denzel Washington', role: 'Macrinus', image: 'DW' }
    ]
  }
];

const CITIES = ['Mumbai', 'Delhi NCR', 'Bengaluru', 'Hyderabad', 'Chennai', 'Pune', 'Kolkata'];

const THEATERS = [
  { id: 't1', name: 'PVR IMAX: Forum Mall', location: 'Koramangala' },
  { id: 't2', name: 'INOX Multiplex: Lido Mall', location: 'Ulsoor' },
  { id: 't3', name: 'Cinepolis: Royal Meenakshi Mall', location: 'Bannerghatta Road' },
  { id: 't4', name: 'Miraj Cinemas: Elements Mall', location: 'Thanisandra' }
];

export const AppProvider = ({ children }) => {
  // Navigation & User State
  const [currentPage, setCurrentPage] = useState('home'); // home, movie-details, shows, seat-selection, checkout, dashboard
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [selectedShow, setSelectedShow] = useState(null); // { movie, theater, date, time, price, showId }
  const [selectedCity, setSelectedCity] = useState('Bengaluru');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Auth state (simulated JWT & User Management)
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('bms_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // Database / Stores State
  const [movies] = useState(INITIAL_MOVIES);
  const [theaters] = useState(THEATERS);
  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem('bms_bookings');
    return saved ? JSON.parse(saved) : [];
  });
  
  // Simulated Redis Store for Seat Locks: { [showId_seatId]: expiryTimestamp }
  const [redisLocks, setRedisLocks] = useState({});
  // Selected seats for the current booking session
  const [selectedSeats, setSelectedSeats] = useState([]);
  
  // RabbitMQ Message Queue simulator: array of events waiting to be processed
  const [rabbitMQQueue, setRabbitMQQueue] = useState([]);
  const [processedNotifications, setProcessedNotifications] = useState([]);
  const [activeNotification, setActiveNotification] = useState(null);

  // Microservices Visualizer Log Stream
  const [architectureLogs, setArchitectureLogs] = useState([]);
  const logCounter = useRef(0);

  // Lock expiry sweep timer reference
  const timerRef = useRef(null);

  // Helper: Append a new log to the architecture visualizer console
  const logArchitecture = (service, message, details = {}) => {
    logCounter.current += 1;
    const newLog = {
      id: `log_${logCounter.current}_${Date.now()}`,
      timestamp: new Date().toLocaleTimeString(),
      service,
      message,
      details: JSON.stringify(details, null, 2)
    };
    setArchitectureLogs((prev) => [newLog, ...prev].slice(0, 100)); // limit to last 100 logs
  };

  // Setup periodic sweeps for expired Redis seat locks (TTL)
  useEffect(() => {
    timerRef.current = setInterval(() => {
      const now = Date.now();
      let expiredFound = false;
      setRedisLocks((prevLocks) => {
        const newLocks = { ...prevLocks };
        Object.entries(newLocks).forEach(([lockKey, expiry]) => {
          if (now > expiry) {
            delete newLocks[lockKey];
            expiredFound = true;
            
            // Log lock expiration
            const [showId, seatId] = lockKey.split('::');
            logArchitecture('REDIS', `Seat lock expired for seat ${seatId} on show ${showId} (TTL expired)`, {
              seatId,
              showId,
              action: 'AUTO_RELEASE'
            });
          }
        });
        return expiredFound ? newLocks : prevLocks;
      });
    }, 1000);

    // Initial logs on load
    logArchitecture('GATEWAY', 'Spring Cloud Gateway initialized. Listening for client requests.', {
      port: 8080,
      filters: ['RateLimitFilter', 'JWTValidationFilter', 'RouteManagementFilter']
    });
    logArchitecture('DISCOVERY', 'Eureka Discovery Server active. Registered services: [AUTH, MOVIE, SHOW, BOOKING, PAYMENT, NOTIFICATION].');
    logArchitecture('MONGODB', 'Connected to MovieCatalog clusters (MongoDB). Collection count: movies=4, categories=5.');
    logArchitecture('POSTGRES', 'Connected to relational database (PostgreSQL). Ready for Auth, Booking, and Payment write transactions.');

    return () => clearInterval(timerRef.current);
  }, []);

  // Handle auto-clearing selected seats if they expire in Redis
  useEffect(() => {
    if (selectedSeats.length > 0 && selectedShow) {
      const now = Date.now();
      const currentShowId = selectedShow.showId;
      const validSeats = selectedSeats.filter((seatId) => {
        const lockKey = `${currentShowId}::${seatId}`;
        const expiry = redisLocks[lockKey];
        return expiry && expiry > now;
      });

      if (validSeats.length !== selectedSeats.length) {
        setSelectedSeats(validSeats);
        if (validSeats.length === 0) {
          logArchitecture('BOOKING_SERVICE', 'Session expired. All selected seats released due to lock timeout.', {
            showId: currentShowId,
            reason: 'SEAT_LOCK_TTL'
          });
        }
      }
    }
  }, [redisLocks, selectedSeats, selectedShow]);

  // RabbitMQ consumer simulation
  useEffect(() => {
    if (rabbitMQQueue.length > 0) {
      const nextMessage = rabbitMQQueue[0];
      
      // Simulating network delay for consumer worker
      const processTimer = setTimeout(() => {
        logArchitecture('NOTIFICATION_SERVICE', `RabbitMQ consumer picked up message for routing: ${nextMessage.routingKey}`, nextMessage);
        
        // Deliver the notification (SMS/Email/Push)
        const notification = {
          id: nextMessage.id,
          type: nextMessage.type,
          recipient: nextMessage.recipient,
          message: nextMessage.body.text,
          timestamp: new Date().toLocaleTimeString()
        };

        setProcessedNotifications(prev => [notification, ...prev]);
        setActiveNotification(notification);
        
        // Log final DB write and routing completion
        logArchitecture('NOTIFICATION_SERVICE', `Successfully dispatched ${nextMessage.type} notification to gateway client.`, {
          status: 'DELIVERED',
          recipient: nextMessage.recipient
        });

        // Dequeue
        setRabbitMQQueue(prev => prev.slice(1));
      }, 3000);

      return () => clearTimeout(processTimer);
    }
  }, [rabbitMQQueue]);

  // Navigation handlers with architectural logging
  const navigateTo = (page, data = null) => {
    setCurrentPage(page);
    if (page === 'home') {
      setSelectedMovie(null);
      setSelectedShow(null);
      setSelectedSeats([]);
      logArchitecture('GATEWAY', 'Client navigated to HOME page. Fetching active movies.', { route: '/' });
      logArchitecture('MOVIE_CATALOG_SERVICE', 'Fetching recommended movies list.', { filter: 'popular', city: selectedCity });
      logArchitecture('MONGODB', 'Selected all active movies matching current active regions.');
    } else if (page === 'movie-details' && data) {
      setSelectedMovie(data);
      logArchitecture('GATEWAY', `Routing request for movie ID: ${data.id}`, { route: `/movie/${data.id}` });
      logArchitecture('MOVIE_CATALOG_SERVICE', `Fetching full metadata for movie: ${data.title}`, { id: data.id });
      logArchitecture('MONGODB', `Query completed: db.movies.findOne({_id: "${data.id}"})`);
    } else if (page === 'shows' && selectedMovie) {
      logArchitecture('GATEWAY', `Routing request for showtimes of: ${selectedMovie.title}`, { route: `/buytickets/${selectedMovie.id}` });
      logArchitecture('SHOW_SERVICE', `Retrieving available theaters and showtimes for ${selectedMovie.title} in ${selectedCity}`);
      logArchitecture('MONGODB', `Query completed: db.shows.find({movieId: "${selectedMovie.id}", city: "${selectedCity}"})`);
    } else if (page === 'seat-selection' && data) {
      setSelectedShow(data);
      setSelectedSeats([]);
      logArchitecture('GATEWAY', `Routing request for seat layout of show: ${data.showId}`, { route: `/booking/seats/${data.showId}` });
      logArchitecture('BOOKING_SERVICE', `Querying current seat map for show ${data.showId}`);
      logArchitecture('POSTGRES', `SELECT seat_id, status FROM show_seats WHERE show_id = '${data.showId}'`);
    } else if (page === 'checkout') {
      logArchitecture('GATEWAY', 'Routing request for checkout session.', { route: '/booking/checkout' });
      logArchitecture('BOOKING_SERVICE', 'Calculating tax, fees, and ticket prices.', {
        seats: selectedSeats,
        showId: selectedShow?.showId
      });
    } else if (page === 'dashboard') {
      logArchitecture('GATEWAY', 'Routing request to User Dashboard.', { route: '/dashboard' });
      logArchitecture('AUTH_SERVICE', 'Validating JWT Token for session restoration.', { token: 'Bearer eyJhbGciOiJIUzI1Ni...' });
      logArchitecture('BOOKING_SERVICE', 'Retrieving user historical transaction records.');
      logArchitecture('POSTGRES', `SELECT * FROM bookings WHERE user_id = '${currentUser?.email}'`);
    }
  };

  // Auth Operations
  const login = (email, name) => {
    const mockToken = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.${btoa(JSON.stringify({ email, name, role: 'USER' }))}.signature`;
    const user = { email, name, token: mockToken };
    setCurrentUser(user);
    localStorage.setItem('bms_user', JSON.stringify(user));
    setIsAuthModalOpen(false);

    logArchitecture('GATEWAY', 'JWT Signature detected. Performing JWT validation & Rate check.', { status: 'SUCCESS' });
    logArchitecture('AUTH_SERVICE', `Successfully authenticated credentials for user: ${email}`, {
      email,
      name,
      role: 'USER',
      jwt_issued: true
    });
    logArchitecture('POSTGRES', `SELECT * FROM users WHERE email = '${email}'`);
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('bms_user');
    navigateTo('home');
    logArchitecture('AUTH_SERVICE', 'User session invalidated. Token revoked.', {
      user: currentUser?.email
    });
  };

  // Lock Seat (Redis Simulation)
  const toggleSeatSelection = (seatId) => {
    if (!selectedShow) return;
    const showId = selectedShow.showId;
    const lockKey = `${showId}::${seatId}`;
    const now = Date.now();

    // Check if seat already taken permanently
    const seatAlreadyBooked = bookings.some(
      (b) => b.showId === showId && b.seats.includes(seatId)
    );
    if (seatAlreadyBooked) {
      logArchitecture('BOOKING_SERVICE', `Lock request rejected. Seat ${seatId} already booked in database.`, {
        seatId,
        showId
      });
      return;
    }

    if (selectedSeats.includes(seatId)) {
      // Release seat
      setSelectedSeats((prev) => prev.filter((s) => s !== seatId));
      setRedisLocks((prev) => {
        const copy = { ...prev };
        delete copy[lockKey];
        return copy;
      });
      logArchitecture('BOOKING_SERVICE', `Releasing seat lock for seat ${seatId}.`, { seatId, showId });
      logArchitecture('REDIS', `DEL key: "lock::${showId}::${seatId}"`, { key: lockKey });
    } else {
      // Limit to max 10 seats
      if (selectedSeats.length >= 10) {
        alert("You can select up to 10 seats at a time.");
        return;
      }

      // Check if another client has locked this seat (Simulated collision prevention)
      if (redisLocks[lockKey] && redisLocks[lockKey] > now) {
        logArchitecture('BOOKING_SERVICE', `Lock collision! Seat ${seatId} is locked by another transaction in Redis.`, {
          seatId,
          showId,
          ttl_left: `${Math.round((redisLocks[lockKey] - now) / 1000)}s`
        });
        alert(`Seat ${seatId} is currently held by another user. Please choose another seat.`);
        return;
      }

      // Add selection and set lock TTL in Redis (5 minutes = 300 seconds)
      const expiry = now + 5 * 60 * 1000;
      setSelectedSeats((prev) => [...prev, seatId]);
      setRedisLocks((prev) => ({
        ...prev,
        [lockKey]: expiry
      }));

      logArchitecture('BOOKING_SERVICE', `Initiating seat lock request for seat ${seatId}.`, { seatId, showId });
      logArchitecture('REDIS', `SETEX key: "lock::${showId}::${seatId}" value: "LOCKED" ttl: 300s`, {
        key: lockKey,
        expiresAt: new Date(expiry).toLocaleTimeString()
      });
    }
  };

  // Complete Booking Flow (Simulating PG and DB writes, then MQ Notification pub)
  const completeBooking = (paymentDetails) => {
    if (!currentUser) {
      setIsAuthModalOpen(true);
      return;
    }

    if (selectedSeats.length === 0 || !selectedShow) return;

    logArchitecture('PAYMENT_SERVICE', 'Payment transaction initiated.', {
      amount: paymentDetails.totalAmount,
      method: paymentDetails.method,
      user: currentUser.email
    });
    
    // Simulate PG validation
    logArchitecture('PAYMENT_SERVICE', 'Contacting banking gateway / UPI webhook interface. Awaiting verification.');

    setTimeout(() => {
      // 1. Payment SUCCESS
      logArchitecture('PAYMENT_SERVICE', 'Webhook response received. Transaction completed successfully.', {
        transactionId: `TXN_${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
        status: 'SUCCESS'
      });

      // 2. Booking Service writes to PostgreSQL
      const bookingId = `BMS_${Math.random().toString(36).substr(2, 8).toUpperCase()}`;
      const newBooking = {
        id: bookingId,
        movie: selectedShow.movie,
        theater: selectedShow.theater,
        date: selectedShow.date,
        time: selectedShow.time,
        seats: selectedSeats,
        amount: paymentDetails.totalAmount,
        showId: selectedShow.showId,
        timestamp: new Date().toLocaleString(),
        userEmail: currentUser.email,
        qrCode: `BOOKING_REF::${bookingId}::${selectedShow.showId}::${selectedSeats.join(',')}`
      };

      setBookings((prev) => {
        const copy = [newBooking, ...prev];
        localStorage.setItem('bms_bookings', JSON.stringify(copy));
        return copy;
      });

      logArchitecture('BOOKING_SERVICE', 'Persisting booking record in PostgreSQL relational engine.', newBooking);
      logArchitecture('POSTGRES', `INSERT INTO bookings (id, user_id, show_id, seats, total_cost, status) VALUES ('${bookingId}', '${currentUser.email}', '${selectedShow.showId}', '{${selectedSeats.join(',')}}', ${paymentDetails.totalAmount}, 'CONFIRMED')`);

      // 3. Booking Service releases Redis locks
      selectedSeats.forEach((seatId) => {
        const lockKey = `${selectedShow.showId}::${seatId}`;
        setRedisLocks((prev) => {
          const copy = { ...prev };
          delete copy[lockKey];
          return copy;
        });
        logArchitecture('REDIS', `DEL key: "lock::${selectedShow.showId}::${seatId}" (Seat booking confirmed, lock released)`, { key: lockKey });
      });

      // 4. Booking Service publishes event to RabbitMQ
      const mqMessage = {
        id: `mq_${Math.random().toString(36).substr(2, 9)}`,
        routingKey: 'booking.confirmed',
        exchange: 'notification.exchange',
        type: 'SMS & Email',
        recipient: currentUser.email,
        body: {
          text: `Hi ${currentUser.name}! Booking confirmed! ${selectedShow.movie.title} at ${selectedShow.theater.name}. Seats: ${selectedSeats.join(', ')}. Show: ${selectedShow.date} @ ${selectedShow.time}. Ref: ${bookingId}`,
          bookingId: bookingId
        }
      };

      logArchitecture('BOOKING_SERVICE', 'Publishing transaction confirmation to RabbitMQ messaging exchange.', {
        exchange: mqMessage.exchange,
        routingKey: mqMessage.routingKey
      });

      setRabbitMQQueue((prev) => [...prev, mqMessage]);

      logArchitecture('RABBITMQ', `Message enqueued into 'booking.notifications' queue. Active consumers listening...`, mqMessage);

      // 5. Navigate to Dashboard
      setSelectedSeats([]);
      navigateTo('dashboard');
    }, 2500); // 2.5s simulated payment delay
  };

  return (
    <AppContext.Provider
      value={{
        currentPage,
        selectedMovie,
        selectedShow,
        selectedCity,
        searchQuery,
        currentUser,
        isAuthModalOpen,
        movies,
        theaters,
        bookings,
        redisLocks,
        selectedSeats,
        rabbitMQQueue,
        processedNotifications,
        activeNotification,
        architectureLogs,
        CITIES,
        setSelectedCity,
        setSearchQuery,
        setIsAuthModalOpen,
        navigateTo,
        login,
        logout,
        toggleSeatSelection,
        completeBooking,
        setActiveNotification,
        logArchitecture
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
