import React from 'react';
import { Link } from 'react-router-dom';
import { HOME_CONTENT } from '../../data/content';
import { ArrowRight, Flame, Pizza } from 'lucide-react';

export const StoryStrip: React.FC = () => {
  const { title, tagline, paragraphs } = HOME_CONTENT.story;

  return (
    <section aria-labelledby="story-strip-heading" className="py-16 sm:py-24 bg-paper border-b border-sand/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Column: Storytelling */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-sans font-bold tracking-widest uppercase text-tomato">
              <span className="w-6 h-px bg-tomato" />
              <span>{tagline}</span>
            </div>

            <h2 id="story-strip-heading" className="font-serif font-bold text-3xl sm:text-4xl text-charcoal leading-tight">
              {title}
            </h2>

            <div className="space-y-4 font-sans text-base sm:text-lg text-charcoal/80 leading-relaxed">
              {paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 font-sans font-semibold text-tomato hover:text-tomato/85 text-sm sm:text-base group"
              >
                <span>Read more about our heritage &amp; founder</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Right Column: Visual Feature Grid */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <div className="p-6 rounded-card bg-cream border border-sand shadow-warm-sm flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-orange/15 text-orange flex items-center justify-center flex-shrink-0">
                <Flame className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg text-charcoal mb-1">Amritsari Clay Ovens</h3>
                <p className="font-sans text-xs sm:text-sm text-charcoal/70 leading-relaxed">
                  Flaky, multi-layered stuffed kulchas roasted against blazing clay walls, paired with chole and tangy imli chutney.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-card bg-cream border border-sand shadow-warm-sm flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-tomato/15 text-tomato flex items-center justify-center flex-shrink-0">
                <Pizza className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg text-charcoal mb-1">Stone-Baked Pizzas</h3>
                <p className="font-sans text-xs sm:text-sm text-charcoal/70 leading-relaxed">
                  Artisanal dough stretched with care, baked on authentic hearth stones with pure mozzarella and balanced herbs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
