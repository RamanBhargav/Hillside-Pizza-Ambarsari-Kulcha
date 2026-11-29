import React from 'react';
import { Link } from 'react-router-dom';
import { HOME_CONTENT } from '../../data/content';
import { Logo } from '../brand/Logo';
import { Reveal } from '../../lib/motion';
import { ArrowRight } from 'lucide-react';

export const AboutTeaser: React.FC = () => {
  const { title, lead, text, owner, role } = HOME_CONTENT.aboutTeaser;

  return (
    <section aria-labelledby="about-teaser-heading" className="py-16 sm:py-24 bg-cream border-b border-sand/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="bg-paper rounded-card-lg p-8 sm:p-12 lg:p-16 border border-sand shadow-warm hover:shadow-card-hover transition-shadow grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Emblem Visual */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-48 h-48 sm:w-60 sm:h-60 rounded-full bg-cream/80 border-2 border-sand flex items-center justify-center p-6 shadow-warm-sm group hover:scale-105 transition-transform duration-300">
              <Logo variant="icon" className="w-full h-full" />
            </div>
          </div>

          {/* Right Text */}
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-sans font-bold tracking-widest uppercase text-tomato">
              <span className="w-6 h-px bg-tomato" />
              <span>Behind the Kitchen</span>
            </div>

            <h2 id="about-teaser-heading" className="font-serif font-bold text-3xl sm:text-4xl text-charcoal">
              {title}
            </h2>

            <p className="font-sans text-base sm:text-lg text-charcoal/90 font-medium">
              {lead}
            </p>

            <p className="font-sans text-sm sm:text-base text-charcoal/75 leading-relaxed">
              {text}
            </p>

            <div className="pt-2 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-orange/20 text-charcoal font-serif font-bold flex items-center justify-center text-sm">
                LS
              </div>
              <div>
                <div className="font-serif font-bold text-base text-charcoal">{owner}</div>
                <div className="font-sans text-xs text-charcoal/60">{role}</div>
              </div>
            </div>

            <div className="pt-4">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-charcoal text-paper font-sans font-semibold text-sm hover:bg-tomato hover:-translate-y-0.5 transition-all shadow-warm-sm active:scale-95 group"
              >
                <span>Read our full story</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
