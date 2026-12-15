import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { StoryProvider } from './context/StoryContext';
import Navbar from './components/Navbar';
import DimensionStrip from './components/DimensionStrip';
import AnnouncementTicker from './components/AnnouncementTicker';
import AmbientEffects from './components/AmbientEffects';
import Footer from './components/Footer';
import FloatingAssistant from './components/FloatingAssistant';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import DimensionsPage from './pages/DimensionsPage';
import DimensionDetailPage from './pages/DimensionDetailPage';
import EventsPage from './pages/EventsPage';
import EventDetailPage from './pages/EventDetailPage';
import SchedulePage from './pages/SchedulePage';
import RulesPage from './pages/RulesPage';
import PrizesPage from './pages/PrizesPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <StoryProvider>
        <ScrollToTop />
        <div className="min-h-dvh flex flex-col bg-[#050508] text-slate-100 bg-noir-grid">
          {/* 1. Responsive Navigation Bar */}
          <Navbar />

          {/* 2. Horizontal Seven Dimensions Navigation Strip (immediately below navbar) */}
          <DimensionStrip />

          {/* 3. Slim Announcement Ticker (normal flow directly below strip) */}
          <AnnouncementTicker />

          <div className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/dimensions" element={<DimensionsPage />} />
              <Route path="/dimensions/:slug" element={<DimensionDetailPage />} />
              <Route path="/events" element={<EventsPage />} />
              <Route path="/events/:eventSlug" element={<EventDetailPage />} />
              <Route path="/schedule" element={<SchedulePage />} />
              <Route path="/rules" element={<RulesPage />} />
              <Route path="/prizes" element={<PrizesPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </div>

          {/* 13. Command-Centre Footer */}
          <Footer />

          {/* Global Interactive Overlays & Site-wide Ambient Layer */}
          <AmbientEffects />
          <FloatingAssistant />
        </div>
      </StoryProvider>
    </BrowserRouter>
  );
}
