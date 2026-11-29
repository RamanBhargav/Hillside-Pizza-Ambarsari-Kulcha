import React from 'react';
import { SITE } from '../../data/site';
import { getWhatsAppLink } from '../../lib/whatsapp';
import { WhatsAppIcon, SolidPhoneIcon } from '../common/Icons';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <aside
      aria-label="Direct Call and WhatsApp Contact"
      className="fixed bottom-6 right-6 z-40 print:hidden flex flex-col items-end gap-3.5"
    >
      {/* Floating Call Button */}
      <a
        href={SITE.contact.phoneHref}
        aria-label={`Call Hillside at ${SITE.contact.phone}`}
        className="group relative flex items-center justify-center w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-tomato text-white shadow-[0_8px_20px_rgba(200,50,31,0.35)] hover:shadow-[0_12px_28px_rgba(200,50,31,0.6)] hover:scale-110 active:scale-95 transition-all duration-300 border-2 border-white focus:outline-none focus:ring-4 focus:ring-tomato/30"
      >
        <SolidPhoneIcon className="w-5 h-5 sm:w-6 sm:h-6 text-white group-hover:rotate-12 transition-transform duration-300" />
        <span className="sr-only">Call {SITE.contact.phone}</span>

        {/* Tooltip on desktop */}
        <span className="hidden md:group-hover:inline-block absolute right-full mr-3 px-3 py-1.5 rounded-xl bg-charcoal text-paper text-xs font-sans font-semibold whitespace-nowrap shadow-warm pointer-events-none transition-opacity">
          Call {SITE.contact.phone}
        </span>
      </a>

      {/* Floating Official WhatsApp Button */}
      <a
        href={getWhatsAppLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Hillside on WhatsApp"
        className="group relative flex items-center justify-center w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#25D366] text-white shadow-[0_8px_20px_rgba(37,211,102,0.4)] hover:shadow-[0_12px_28px_rgba(37,211,102,0.65)] hover:scale-110 active:scale-95 transition-all duration-300 border-2 border-white focus:outline-none focus:ring-4 focus:ring-[#25D366]/40"
      >
        <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7 text-white group-hover:scale-110 transition-transform duration-300" />
        <span className="sr-only">Chat with Hillside on WhatsApp</span>

        {/* Tooltip on desktop */}
        <span className="hidden md:group-hover:inline-block absolute right-full mr-3 px-3 py-1.5 rounded-xl bg-charcoal text-paper text-xs font-sans font-semibold whitespace-nowrap shadow-warm pointer-events-none transition-opacity">
          Chat on WhatsApp
        </span>
      </a>
    </aside>
  );
};
