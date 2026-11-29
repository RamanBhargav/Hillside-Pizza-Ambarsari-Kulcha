import React from 'react';
import { HOME_CONTENT } from '../../data/content';
import { Reveal, RevealGroup, RevealItem, MotionCard } from '../../lib/motion';
import { Utensils, Check, Leaf, Heart } from 'lucide-react';

export const WhyChoose: React.FC = () => {
  const { title, subtitle, pillars } = HOME_CONTENT.whyChooseUs;

  // The 4 icons matching the original design: Fork & Knife, Checkmark, Leaf, Heart
  const icons = [
    <Utensils key="1" className="w-6 h-6" strokeWidth={2.2} />,
    <Check key="2" className="w-6 h-6" strokeWidth={2.5} />,
    <Leaf key="3" className="w-6 h-6" strokeWidth={2.2} />,
    <Heart key="4" className="w-6 h-6" strokeWidth={2.2} />,
  ];

  return (
    <section
      aria-labelledby="why-choose-heading"
      className="relative bg-cream overflow-hidden pt-6 pb-6"
    >
      {/* Top Arched Curve Transition */}
      <div className="w-full overflow-hidden leading-none -mb-px">
        <svg
          viewBox="0 0 1440 54"
          fill="none"
          className="w-full h-8 sm:h-12 lg:h-14 block"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0,54 Q720,0 1440,54 L1440,54 L0,54 Z" fill="#3E140F" />
        </svg>
      </div>

      {/* Main Rich Burgundy-Terracotta Body */}
      <div className="bg-[#3E140F] py-14 sm:py-20 lg:py-24 relative z-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <Reveal className="text-center max-w-2xl mx-auto mb-14 sm:mb-18">
            <span className="block text-xs sm:text-sm font-sans font-bold tracking-[0.2em] uppercase text-orange mb-2">
              The Hillside Difference
            </span>

            <h2
              id="why-choose-heading"
              className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-paper tracking-tight"
            >
              {title}
            </h2>

            {/* Amber Accent Bar */}
            <div className="w-12 h-1 bg-orange rounded-full mx-auto my-3.5 shadow-sm" />

            <p className="font-sans text-sm sm:text-base text-paper/80 leading-relaxed max-w-xl mx-auto">
              {subtitle}
            </p>
          </Reveal>

          {/* 4 Cards Grid with Color Shadow Hover Effects */}
          <RevealGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-6">
            {pillars.map((pillar, idx) => (
              <RevealItem key={pillar.title} className="h-full">
                <MotionCard
                  className="group relative p-7 sm:p-8 rounded-3xl bg-[#4D1B15]/90 border border-white/10 shadow-lg hover:shadow-[0_22px_45px_-8px_rgba(232,137,43,0.38),0_12px_22px_-6px_rgba(200,50,31,0.28)] hover:border-orange/60 hover:bg-[#581F18] hover:-translate-y-2 flex flex-col items-center text-center justify-between h-full transition-all duration-300 ease-out"
                >
                  <div className="flex flex-col items-center text-center w-full">
                    {/* Centered Circular Icon Badge with Color Shadow Glow on Hover */}
                    <div className="w-14 h-14 rounded-full bg-[#5D221B] border border-orange/30 text-orange flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-orange group-hover:text-paper group-hover:border-orange group-hover:shadow-[0_0_24px_rgba(232,137,43,0.7)] transition-all duration-300">
                      {icons[idx]}
                    </div>

                    {/* Card Title */}
                    <h3 className="font-serif font-bold text-xl sm:text-2xl text-paper mb-3 group-hover:text-orange transition-colors duration-200">
                      {pillar.title}
                    </h3>

                    {/* Card Description */}
                    <p className="font-sans text-xs sm:text-sm text-paper/75 leading-relaxed text-center text-pretty">
                      {pillar.description}
                    </p>
                  </div>
                </MotionCard>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>

      {/* Bottom Arched Curve Transition */}
      <div className="w-full overflow-hidden leading-none -mt-px">
        <svg
          viewBox="0 0 1440 54"
          fill="none"
          className="w-full h-8 sm:h-12 lg:h-14 block"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0,0 Q720,54 1440,0 L1440,0 L0,0 Z" fill="#3E140F" />
        </svg>
      </div>
    </section>
  );
};
