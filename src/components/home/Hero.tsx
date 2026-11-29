import React from 'react';
import { Link } from 'react-router-dom';
import { HOME_CONTENT } from '../../data/content';
import { getWhatsAppLink } from '../../lib/whatsapp';
import { ArrowRight, MessageSquare, Sparkles } from 'lucide-react';

export const Hero: React.FC = () => {
  const { eyebrow, title, subtitle, lead, badge } = HOME_CONTENT.hero;

  return (
    <section
      aria-label="Welcome to Hillside"
      className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28 border-b border-sand/60 bg-cream"
    >
      {/* Subtle Warm Decorative Background Blobs */}
      <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 rounded-full bg-orange/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-96 h-96 rounded-full bg-tomato/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          {/* Eyebrow & Fresh Badge */}
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-paper border border-sand text-xs font-sans font-bold text-tomato uppercase tracking-widest shadow-warm-sm">
              <Sparkles className="w-3.5 h-3.5 text-orange" />
              <span>{eyebrow}</span>
            </span>
            <span className="text-xs font-sans font-medium text-charcoal/70 bg-cream/80 px-3 py-1 rounded-full border border-sand/60">
              {badge}
            </span>
          </div>

          {/* Main H1 */}
          <h1 className="font-serif font-bold text-4xl sm:text-5xl lg:text-6xl text-charcoal tracking-tight leading-[1.08] mb-4">
            {title}
          </h1>

          {/* Editorial Supporting Heading */}
          <p className="font-serif italic text-xl sm:text-2xl text-tomato font-semibold mb-4 leading-snug">
            {subtitle}
          </p>

          {/* Lead Text */}
          <p className="font-sans text-base sm:text-lg text-charcoal/80 leading-relaxed max-w-2xl mb-8 text-pretty">
            {lead}
          </p>

          {/* Dual CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
            <Link
              to="/menu"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-charcoal text-paper font-sans font-semibold text-base hover:bg-tomato transition-all duration-200 shadow-warm active:scale-98 group"
            >
              <span>Explore Complete Menu</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-paper border border-sand text-charcoal font-sans font-semibold text-base hover:border-tomato hover:text-tomato transition-all duration-200 shadow-warm-sm active:scale-98"
            >
              <MessageSquare className="w-4 h-4 text-leaf" />
              <span>Order on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
