import React from 'react';
import { MessageSquare, Phone } from 'lucide-react';
import { SITE } from '../../data/site';
import { getWhatsAppLink } from '../../lib/whatsapp';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <aside
      aria-label="Direct Call and WhatsApp Contact"
      className="fixed bottom-6 right-6 z-40 print:hidden flex flex-col items-end gap-3"
    >
      {/* Floating Call Button */}
      <a
        href={SITE.contact.phoneHref}
        aria-label={`Call Hillside at ${SITE.contact.phone}`}
        className="group relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-charcoal text-paper shadow-warm-lg hover:bg-tomato hover:scale-105 active:scale-95 transition-all duration-200 border-2 border-paper focus:outline-none focus:ring-4 focus:ring-charcoal/30"
      >
        <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-tomato group-hover:text-paper group-hover:rotate-12 transition-transform" />
        <span className="sr-only">Call {SITE.contact.phone}</span>
        {/* Tooltip on desktop */}
        <span className="hidden md:group-hover:inline-block absolute right-full mr-3 px-3 py-1.5 rounded-lg bg-charcoal text-paper text-xs font-sans font-semibold whitespace-nowrap shadow-warm pointer-events-none">
          Call {SITE.contact.phone}
        </span>
      </a>

      {/* Floating WhatsApp Button */}
      <a
        href={getWhatsAppLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Hillside on WhatsApp"
        className="group relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-leaf text-paper shadow-warm-lg hover:scale-105 active:scale-95 transition-all duration-200 border-2 border-paper focus:outline-none focus:ring-4 focus:ring-leaf/30"
      >
        <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6 fill-current group-hover:rotate-6 transition-transform" />
        <span className="sr-only">Chat with Hillside on WhatsApp</span>
        {/* Tooltip on desktop */}
        <span className="hidden md:group-hover:inline-block absolute right-full mr-3 px-3 py-1.5 rounded-lg bg-leaf text-paper text-xs font-sans font-semibold whitespace-nowrap shadow-warm pointer-events-none">
          Chat on WhatsApp
        </span>
      </a>
    </aside>
  );
};
