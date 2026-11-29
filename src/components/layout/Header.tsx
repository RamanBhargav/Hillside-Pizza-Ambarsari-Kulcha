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
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-cream/92 backdrop-blur-md shadow-warm-sm border-b border-sand/60 py-2.5'
            : 'bg-cream py-4 border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center group" aria-label="Hillside Pizza & Ambarsari Kulcha Home">
            <Logo variant="horizontal" />
          </Link>

          {/* Desktop Nav with Animated Pill Indicator */}
          <nav className="hidden lg:flex items-center gap-1 bg-paper/90 backdrop-blur-sm border border-sand/70 rounded-full p-1.5 shadow-warm-sm">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `relative px-4 py-1.5 rounded-full font-sans text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-paper font-semibold'
                      : 'text-charcoal/75 hover:text-charcoal hover:bg-cream/50'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 bg-charcoal rounded-full -z-10 shadow-sm"
                        transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                      />
                    )}
                    <span>{link.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right Action: Call CTA + WhatsApp CTA (desktop) & Quick Call + Hamburger (mobile) */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Call Button (Desktop / Tablet) */}
            <a
              href={SITE.contact.phoneHref}
              className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full bg-paper border border-sand/80 text-charcoal font-sans font-semibold text-xs sm:text-sm hover:bg-cream hover:border-tomato/40 hover:-translate-y-0.5 shadow-warm-sm transition-all active:scale-95"
              aria-label={`Call ${SITE.contact.phone}`}
            >
              <SolidPhoneIcon className="w-4 h-4 text-tomato" />
              <span className="hidden xl:inline">{SITE.contact.phone}</span>
              <span className="inline xl:hidden">Call Us</span>
            </a>

            {/* WhatsApp CTA (Tablet / Desktop) */}
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#25D366] text-white font-sans font-semibold text-xs sm:text-sm hover:bg-[#20ba5a] hover:-translate-y-0.5 shadow-[0_4px_14px_rgba(37,211,102,0.35)] transition-all active:scale-95"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span className="hidden md:inline">Order on WhatsApp</span>
              <span className="inline md:hidden">WhatsApp</span>
            </a>

            {/* Quick Call Button on Mobile */}
            <a
              href={SITE.contact.phoneHref}
              className="sm:hidden p-2.5 rounded-full bg-paper border border-sand/70 text-tomato shadow-warm-sm hover:bg-cream hover:-translate-y-0.5 transition-all active:scale-95"
              aria-label={`Call ${SITE.contact.phone}`}
            >
              <SolidPhoneIcon className="w-4 h-4" />
            </a>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setIsMobileNavOpen(true)}
              className="lg:hidden p-2.5 rounded-full bg-paper border border-sand/70 text-charcoal shadow-warm-sm hover:bg-cream hover:-translate-y-0.5 transition-all active:scale-95"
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
