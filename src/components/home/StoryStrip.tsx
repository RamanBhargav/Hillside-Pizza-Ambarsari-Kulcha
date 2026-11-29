import React from 'react';
import { Link } from 'react-router-dom';
import { HOME_CONTENT } from '../../data/content';
import { Reveal, RevealGroup, RevealItem, MotionCard } from '../../lib/motion';
import { ArrowRight, Flame, Pizza, Sparkles } from 'lucide-react';

export const StoryStrip: React.FC = () => {
  const { title, tagline, paragraphs } = HOME_CONTENT.story;

  return (
    <section aria-labelledby="story-strip-heading" className="py-16 sm:py-24 bg-paper border-b border-sand/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Column: Storytelling */}
          <Reveal className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-sans font-bold tracking-widest uppercase text-tomato">
              <Sparkles className="w-3.5 h-3.5 text-orange" />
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
          </Reveal>

          {/* Right Column: Visual Dual-Pillars Cards with Real Food Imagery */}
          <RevealGroup className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
            <RevealItem>
              <MotionCard className="rounded-2xl bg-cream border border-sand shadow-warm-sm hover:shadow-card-hover overflow-hidden transition-all group">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1697155406014-04dc649b0953?auto=format&fit=crop&w=700&q=80"
                    alt="Authentic Amritsari Clay Oven Kulcha"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-paper/95 backdrop-blur-sm text-tomato px-3 py-1 rounded-full text-xs font-sans font-bold flex items-center gap-1.5 shadow-xs border border-sand/60">
                    <Flame className="w-3.5 h-3.5 text-orange" />
                    <span>Amritsari Clay Ovens</span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-serif font-bold text-lg text-charcoal mb-1.5">
                    Authentic Amritsari Kulchas
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-charcoal/70 leading-relaxed">
                    Flaky, multi-layered stuffed kulchas roasted against blazing clay walls, paired with chole and tangy imli chutney.
                  </p>
                </div>
              </MotionCard>
            </RevealItem>

            <RevealItem>
              <MotionCard className="rounded-2xl bg-cream border border-sand shadow-warm-sm hover:shadow-card-hover overflow-hidden transition-all group">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1618213837799-25d5552820d3?auto=format&fit=crop&w=700&q=80"
                    alt="Stone-baked gourmet artisan pizza"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-paper/95 backdrop-blur-sm text-charcoal px-3 py-1 rounded-full text-xs font-sans font-bold flex items-center gap-1.5 shadow-xs border border-sand/60">
                    <Pizza className="w-3.5 h-3.5 text-tomato" />
                    <span>Stone-Baked Pizzas</span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-serif font-bold text-lg text-charcoal mb-1.5">
                    Artisanal Stone-Oven Crusts
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-charcoal/70 leading-relaxed">
                    Hand-stretched gourmet pies loaded with real mozzarella and baked on stone hearths for a crisp, blistered edge.
                  </p>
                </div>
              </MotionCard>
            </RevealItem>
          </RevealGroup>
        </div>
      </div>
    </section>
  );
};
