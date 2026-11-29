import React from 'react';
import { HOME_CONTENT } from '../../data/content';
import { Reveal } from '../../lib/motion';
import { Flame } from 'lucide-react';

export const CraftBand: React.FC = () => {
  const { title, description } = HOME_CONTENT.craftBand;

  return (
    <section aria-label="Craft dedication" className="py-14 sm:py-18 bg-charcoal text-paper relative overflow-hidden">
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#FFFDF8_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      <Reveal className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-paper/10 text-orange text-xs font-sans font-semibold tracking-wider uppercase mb-4">
          <Flame className="w-3.5 h-3.5 fill-current" />
          <span>Intense Hearth Craft</span>
        </div>

        <h2 className="font-serif font-bold text-2xl sm:text-3xl lg:text-4xl text-paper tracking-tight mb-4">
          {title}
        </h2>

        <p className="font-sans text-sm sm:text-base text-paper/80 leading-relaxed max-w-2xl mx-auto">
          {description}
        </p>
      </Reveal>
    </section>
  );
};
