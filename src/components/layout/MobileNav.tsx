import React, { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { X, MapPin } from 'lucide-react';
import { WhatsAppIcon, SolidPhoneIcon } from '../common/Icons';
import { Logo } from '../brand/Logo';
import { SITE } from '../../data/site';
import { getWhatsAppLink } from '../../lib/whatsapp';
import { ease } from '../../lib/motion';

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

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About Us' },
    { to: '/menu', label: 'Menu' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
          className="fixed inset-0 z-50 lg:hidden flex justify-end"
        >
          {/* Animated Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease }}
            className="fixed inset-0 bg-charcoal/60 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Animated Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.32, ease }}
            className="relative w-full max-w-xs sm:max-w-sm bg-paper h-full flex flex-col shadow-warm-lg z-10 p-6 border-l border-sand"
          >
            {/* Top Header */}
            <div className="flex items-center justify-between pb-6 border-b border-sand/60">
              <Logo variant="horizontal" className="scale-90 origin-left" />
              <button
                type="button"
                onClick={onClose}
                className="w-10 h-10 rounded-full bg-cream border border-sand/70 flex items-center justify-center text-charcoal hover:bg-paper transition-colors"
                aria-label="Close navigation"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Links with Staggered Entrance */}
            <nav className="py-6 flex-1 flex flex-col justify-start space-y-2">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * (idx + 1), duration: 0.3, ease }}
                >
                  <NavLink
                    to={link.to}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `block px-4 py-3 rounded-xl font-serif text-xl font-bold transition-colors ${
                        isActive
                          ? 'bg-cream text-tomato'
                          : 'text-charcoal hover:bg-cream/60'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            {/* Contact Strip & Action CTAs */}
            <div className="pt-6 border-t border-sand/60 space-y-3">
              <a
                href={SITE.contact.phoneHref}
                className="w-full py-3.5 px-4 rounded-full bg-charcoal text-paper font-sans font-semibold text-sm flex items-center justify-center gap-2 shadow-warm active:scale-98 transition-transform"
              >
                <SolidPhoneIcon className="w-4 h-4 text-tomato" />
                <span>Call {SITE.contact.phone}</span>
              </a>

              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-4 rounded-full bg-[#25D366] text-white font-sans font-semibold text-sm flex items-center justify-center gap-2 shadow-[0_4px_14px_rgba(37,211,102,0.35)] active:scale-98 transition-transform"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Order on WhatsApp</span>
              </a>

              <div className="space-y-2 text-xs font-sans text-charcoal/70 pt-2">
                <div className="flex items-center gap-2">
                  <SolidPhoneIcon className="w-3.5 h-3.5 text-tomato flex-shrink-0" />
                  <a href={SITE.contact.phoneHref} className="hover:text-charcoal">{SITE.contact.phone}</a>
                </div>
                <div className="flex items-center gap-2">
                  <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366] flex-shrink-0" />
                  <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="hover:text-charcoal">{SITE.contact.phone} (WhatsApp)</a>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-tomato flex-shrink-0" />
                  <span>575 Main St #4, Dartmouth, NS</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
