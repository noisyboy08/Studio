import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navigation from './components/Navigation';
import VideoBackground from './components/VideoBackground';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import { ScrollProgress, ScrollToTop } from './components/ScrollUtilities';
import { PageWrapper } from './components/PageWrapper';

// Pages
import Home     from './pages/Home';
import Services from './pages/Services';
import Work     from './pages/Work';
import About    from './pages/About';
import Pricing  from './pages/Pricing';
import FAQ      from './pages/FAQ';
import Contact  from './pages/Contact';
import NotFound   from './pages/NotFound';
import CaseStudy  from './pages/CaseStudy';

/** Only render the video bg on the home route */
const VideoOnHome: React.FC = () => {
  const { pathname } = useLocation();
  return pathname === '/' ? <VideoBackground /> : null;
};

const App: React.FC = () => (
  <Router>
    <div className="noise" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: '#fff', position: 'relative' }}>
      <CustomCursor />
      <ScrollProgress />
      <ScrollToTop />
      
      {/* Fixed navigation — always visible */}
      <Navigation />

      {/* Cinematic video background — home only */}
      <VideoOnHome />

      {/* Main content grows to fill viewport */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Routes>
          <Route path="/"         element={<PageWrapper><Home /></PageWrapper>}     />
          <Route path="/services" element={<PageWrapper><Services /></PageWrapper>} />
          <Route path="/work"     element={<PageWrapper><Work /></PageWrapper>}     />
          <Route path="/work/:id" element={<PageWrapper><CaseStudy /></PageWrapper>}  />
          <Route path="/about"    element={<PageWrapper><About /></PageWrapper>}    />
          <Route path="/pricing"  element={<PageWrapper><Pricing /></PageWrapper>}  />
          <Route path="/faq"      element={<PageWrapper><FAQ /></PageWrapper>}      />
          <Route path="/contact"  element={<PageWrapper><Contact /></PageWrapper>}  />
          <Route path="*"         element={<PageWrapper><NotFound /></PageWrapper>} />
        </Routes>
      </main>

      {/* Footer — always visible */}
      <Footer />
    </div>
  </Router>
);

export default App;
