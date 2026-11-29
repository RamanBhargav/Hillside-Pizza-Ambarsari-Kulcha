import React, { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { X, MessageSquare, Phone, MapPin } from 'lucide-react';
import { Logo } from '../brand/Logo';
import { SITE } from '../../data/site';
import { getWhatsAppLink } from '../../lib/whatsapp';

export interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About Us' },
    { to: '/menu', label: 'Menu' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation Menu"
      className="fixed inset-0 z-50 lg:hidden flex justify-end"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-charcoal/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div className="relative w-full max-w-xs sm:max-w-sm bg-paper h-full flex flex-col shadow-warm-lg z-10 p-6 border-l border-sand">
        {/* Top Header */}
        <div className="flex items-center justify-between pb-6 border-b border-sand/60">
          <Logo variant="horizontal" className="scale-90 origin-left" />
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-cream border border-sand/70 flex items-center justify-center text-charcoal"
            aria-label="Close navigation"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Links */}
        <nav className="py-6 flex-1 flex flex-col justify-start space-y-2">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={onClose}
              className={({ isActive }) =>
                `px-4 py-3 rounded-xl font-serif text-xl font-bold transition-colors ${
                  isActive
                    ? 'bg-cream text-tomato'
                    : 'text-charcoal hover:bg-cream/60'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Contact Strip & WhatsApp CTA */}
        <div className="pt-6 border-t border-sand/60 space-y-4">
          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 px-4 rounded-full bg-tomato text-paper font-sans font-semibold text-sm flex items-center justify-center gap-2 shadow-warm active:scale-98 transition-transform"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Order on WhatsApp</span>
          </a>

          <div className="space-y-2 text-xs font-sans text-charcoal/70 pt-2">
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-tomato flex-shrink-0" />
              <a href={SITE.contact.phoneHref} className="hover:text-charcoal">{SITE.contact.phone}</a>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-tomato flex-shrink-0" />
              <span>575 Main Street, Unit 4, Dartmouth</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
