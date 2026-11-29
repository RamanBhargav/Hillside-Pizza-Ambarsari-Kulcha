import React from 'react';
import { MessageSquare } from 'lucide-react';
import { getWhatsAppLink } from '../../lib/whatsapp';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <aside
      aria-label="Direct WhatsApp Contact"
      className="fixed bottom-6 right-6 z-40 print:hidden"
    >
      <a
        href={getWhatsAppLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Hillside on WhatsApp"
        className="w-14 h-14 rounded-full bg-leaf text-paper shadow-warm-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-all duration-200 border-2 border-paper focus:outline-none focus:ring-4 focus:ring-leaf/30 group"
      >
        <MessageSquare className="w-7 h-7 fill-current group-hover:rotate-6 transition-transform" />
        <span className="sr-only">Chat with Hillside on WhatsApp</span>
      </a>
    </aside>
  );
};
