import React, { useContext } from 'react';
import { AppProvider, AppContext } from './context/AppContext';
import Navbar from './components/Navbar';
import VisualizerPanel from './components/VisualizerPanel';
import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';
import Shows from './pages/Shows';
import SeatSelection from './pages/SeatSelection';
import Checkout from './pages/Checkout';
import Dashboard from './pages/Dashboard';
import './styles/App.css';
import './styles/Visualizer.css';

function MainAppContent() {
  const { currentPage } = useContext(AppContext);

  const renderActivePage = () => {
    switch (currentPage) {
      case 'home':
        return <Home />;
      case 'movie-details':
        return <MovieDetails />;
      case 'shows':
        return <Shows />;
      case 'seat-selection':
        return <SeatSelection />;
      case 'checkout':
        return <Checkout />;
      case 'dashboard':
        return <Dashboard />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="app-wrapper">
      {/* Navigation Bar */}
      <Navbar />

      {/* Main Page Area */}
      <main className="main-content">
        {renderActivePage()}
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <div className="container footer-content">
          <p>© 2026 ShowTime Clone. Built with React, Vite, and Vanilla CSS.</p>
          <div className="footer-links">
            <span>Terms of Service</span>
            <span>Privacy Policy</span>
            <span>System Architecture</span>
          </div>
        </div>
      </footer>

      {/* Float Dev Console Panel */}
      <VisualizerPanel />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}
