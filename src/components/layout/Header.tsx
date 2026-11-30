import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Menu } from 'lucide-react';
import { WhatsAppIcon, SolidPhoneIcon } from '../common/Icons';
import { Logo } from '../brand/Logo';
import { MobileNav } from './MobileNav';
import { SITE } from '../../data/site';
import { getWhatsAppLink } from '../../lib/whatsapp';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile nav on route change
  useEffect(() => {
    setIsMobileNavOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About Us' },
    { to: '/menu', label: 'Menu' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 bg-[#161311] border-b border-white/10 ${
          isScrolled
            ? 'py-2.5 sm:py-3 shadow-[0_4px_24px_rgba(0,0,0,0.55)]'
            : 'py-3.5 sm:py-4 shadow-[0_2px_16px_rgba(0,0,0,0.35)]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo with high-contrast light text & gold badge */}
          <Link to="/" className="flex items-center group" aria-label="Hillside Pizza & Ambarsari Kulcha Home">
            <Logo variant="mono-light" />
          </Link>

          {/* Desktop Nav with High-Contrast Pill Indicator */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#26211D] border border-white/15 rounded-full p-1.5 shadow-md">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `relative px-4 py-1.5 rounded-full font-sans text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-white font-semibold'
                      : 'text-white/90 hover:text-white hover:bg-white/10'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 bg-tomato rounded-full z-0 shadow-[0_2px_12px_rgba(200,50,31,0.55)]"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right Action: Call CTA + WhatsApp CTA (visible on all screens) & Hamburger (mobile) */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Call Button (Mobile icon / Tablet 'Call Us' / Desktop Phone No.) */}
            <a
              href={SITE.contact.phoneHref}
              className="inline-flex items-center justify-center gap-2 p-2.5 sm:px-4 sm:py-2.5 rounded-full bg-paper border border-sand/80 text-charcoal font-sans font-semibold text-xs sm:text-sm hover:bg-cream hover:border-tomato/40 hover:-translate-y-0.5 shadow-warm-sm transition-all active:scale-95 whitespace-nowrap"
              aria-label={`Call ${SITE.contact.phone}`}
              title={`Call ${SITE.contact.phone}`}
            >
              <SolidPhoneIcon className="w-4 h-4 text-tomato flex-shrink-0" />
              <span className="hidden sm:inline xl:hidden">Call Us</span>
              <span className="hidden xl:inline">{SITE.contact.phone}</span>
            </a>

            {/* WhatsApp CTA (Mobile green icon / Tablet 'WhatsApp' / Desktop 'Order on WhatsApp') */}
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 p-2.5 sm:px-4 sm:py-2.5 md:px-5 rounded-full bg-[#25D366] text-white font-sans font-semibold text-xs sm:text-sm hover:bg-[#20ba5a] hover:-translate-y-0.5 shadow-[0_4px_14px_rgba(37,211,102,0.35)] transition-all active:scale-95 whitespace-nowrap"
              aria-label={`Order on WhatsApp: ${SITE.contact.phone}`}
              title={`Order on WhatsApp: ${SITE.contact.phone}`}
            >
              <WhatsAppIcon className="w-4 h-4 flex-shrink-0" />
              <span className="hidden sm:inline md:hidden">WhatsApp</span>
              <span className="hidden md:inline">Order on WhatsApp</span>
            </a>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setIsMobileNavOpen(true)}
              className="lg:hidden p-2.5 rounded-full bg-paper border border-sand/70 text-charcoal shadow-warm-sm hover:bg-cream hover:-translate-y-0.5 transition-all active:scale-95 inline-flex items-center justify-center"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileNav
        isOpen={isMobileNavOpen}
        onClose={() => setIsMobileNavOpen(false)}
      />
    </>
  );
};
