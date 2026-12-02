import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig, AnimatePresence } from 'motion/react';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { ScrollProgress } from './components/layout/ScrollProgress';
import { PageTransition } from './lib/motion';
import { HomePage } from './pages/Home';
import { AboutPage } from './pages/About';
import { MenuPage } from './pages/Menu';
import { ContactPage } from './pages/Contact';
import { PrivacyPolicyPage } from './pages/PrivacyPolicy';
import { NotFoundPage } from './pages/NotFound';
import { SEO_PAGES } from './lib/seo';

export const App: React.FC = () => {
  const location = useLocation();

  // Scroll to top on route change unless hash is present, and set document title
  React.useEffect(() => {
    if (!location.hash) {
      window.scrollTo(0, 0);
    }
    const seoFn = SEO_PAGES[location.pathname] || SEO_PAGES['*'];
    if (seoFn) {
      document.title = seoFn().title;
    }
  }, [location.pathname, location.hash]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-cream text-charcoal font-sans antialiased">
        <ScrollProgress />
        <Header />
        
        <main className="flex-1 w-full" id="main-content">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<PageTransition><HomePage /></PageTransition>} />
              <Route path="/about" element={<PageTransition><AboutPage /></PageTransition>} />
              <Route path="/menu" element={<PageTransition><MenuPage /></PageTransition>} />
              <Route path="/contact" element={<PageTransition><ContactPage /></PageTransition>} />
              <Route path="/privacy-policy" element={<PageTransition><PrivacyPolicyPage /></PageTransition>} />
              <Route path="*" element={<PageTransition><NotFoundPage /></PageTransition>} />
            </Routes>
          </AnimatePresence>
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
};
