import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { FloatingWhatsApp } from './components/layout/FloatingWhatsApp';
import { ScrollProgress } from './components/layout/ScrollProgress';
import { HomePage } from './pages/Home';
import { AboutPage } from './pages/About';
import { MenuPage } from './pages/Menu';
import { ContactPage } from './pages/Contact';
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
      <div className="min-h-screen flex flex-col bg-cream text-charcoal font-sans antialiased selection:bg-tomato/20 selection:text-charcoal">
        <ScrollProgress />
        <Header />
        
        <main className="flex-1 w-full" id="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <Footer />
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
};
