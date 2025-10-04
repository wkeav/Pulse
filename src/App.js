import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { EventsProvider } from './context/EventsContext';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import CalendarPage from './components/CalendarPage';
import MapPage from './components/MapPage';
import './App.css';

function App() {
  return (
    <EventsProvider>
      <Router>
        <div className="App">
          <Navbar />
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/calendar" element={<CalendarPage />} />
            <Route path="/map" element={<MapPage />} />
          </Routes>
        </div>
      </Router>
    </EventsProvider>
  );
}

export default App;
