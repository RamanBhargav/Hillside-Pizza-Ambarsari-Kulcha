import React from 'react';
import { Link } from 'react-router-dom';
import { ABOUT_CONTENT } from '../data/content';
import { ArrowRight, Flame, Pizza, Heart, CheckCircle2 } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { hero, stats, story, crafts, passion, special, ownersMessage } = ABOUT_CONTENT;

  return (
    <div className="min-h-screen bg-cream">
      {/* Hero Section */}
      <section className="pt-16 pb-20 sm:pt-20 sm:pb-24 border-b border-sand/60 bg-cream relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 text-xs font-sans font-bold tracking-widest uppercase text-tomato mb-3">
            <span className="w-6 h-px bg-tomato" />
            <span>Dartmouth, Nova Scotia</span>
            <span className="w-6 h-px bg-tomato" />
          </div>

          <h1 className="font-serif font-bold text-4xl sm:text-5xl lg:text-6xl text-charcoal tracking-tight mb-6">
            {hero.title}
          </h1>

          <p className="font-sans text-base sm:text-xl text-charcoal/80 leading-relaxed max-w-3xl mx-auto text-pretty">
            {hero.subtitle}
          </p>
        </div>
      </section>

      {/* Three Stat Tiles */}
      <section className="py-12 bg-paper border-b border-sand/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="p-8 rounded-card bg-cream/70 border border-sand/80 shadow-warm-sm text-center flex flex-col items-center justify-center space-y-2"
              >
                <div className="font-serif font-bold text-2xl sm:text-3xl text-charcoal">
                  {stat.value}
                </div>
                <div className="font-sans text-xs sm:text-sm font-semibold tracking-wider uppercase text-tomato">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story / Two Worlds Meet */}
      <section className="py-16 sm:py-24 bg-cream border-b border-sand/60">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif font-bold text-3xl sm:text-4xl text-charcoal mb-4">
              {story.title}
            </h2>
          </div>

          <div className="space-y-6 font-sans text-base sm:text-lg text-charcoal/85 leading-relaxed bg-paper rounded-card-lg p-8 sm:p-12 border border-sand shadow-warm">
            {story.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Two Facing Panels: Kulcha Heritage & Pizza Craftsmanship */}
      <section className="py-16 sm:py-24 bg-paper border-b border-sand/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Kulcha Panel */}
            <div className="p-8 sm:p-10 rounded-card-lg bg-cream/70 border border-sand shadow-warm-sm flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-orange/15 text-orange flex items-center justify-center mb-6">
                  <Flame className="w-6 h-6" />
                </div>
                <h3 className="font-serif font-bold text-2xl text-charcoal mb-3">
                  {crafts.kulcha.title}
                </h3>
                <p className="font-sans text-sm sm:text-base text-charcoal/80 leading-relaxed">
                  {crafts.kulcha.description}
                </p>
              </div>
              <div className="pt-6 border-t border-sand/60 mt-8 flex items-center gap-2 text-xs font-sans font-semibold text-charcoal/60">
                <span>Baked fresh daily in authentic clay tandoor ovens</span>
              </div>
            </div>

            {/* Pizza Panel */}
            <div className="p-8 sm:p-10 rounded-card-lg bg-cream/70 border border-sand shadow-warm-sm flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-tomato/15 text-tomato flex items-center justify-center mb-6">
                  <Pizza className="w-6 h-6" />
                </div>
                <h3 className="font-serif font-bold text-2xl text-charcoal mb-3">
                  {crafts.pizza.title}
                </h3>
                <p className="font-sans text-sm sm:text-base text-charcoal/80 leading-relaxed">
                  {crafts.pizza.description}
                </p>
              </div>
              <div className="pt-6 border-t border-sand/60 mt-8 flex items-center gap-2 text-xs font-sans font-semibold text-charcoal/60">
                <span>Stone-baked to order with creamy real mozzarella</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Passion for Food & Quality Commitment */}
      <section className="py-16 sm:py-24 bg-cream border-b border-sand/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-sans font-bold tracking-widest uppercase text-tomato">
                <span className="w-6 h-px bg-tomato" />
                <span>Our Devotion</span>
              </div>
              <h2 className="font-serif font-bold text-3xl sm:text-4xl text-charcoal">
                {passion.title}
              </h2>
              <p className="font-sans text-base text-charcoal/80 leading-relaxed">
                {passion.intro}
              </p>

              <div className="pt-6">
                <div className="p-6 rounded-card bg-paper border border-sand/80 shadow-warm-sm flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-cream flex items-center justify-center text-tomato flex-shrink-0">
                    <Heart className="w-6 h-6" />
                  </div>
                  <div className="font-sans text-sm text-charcoal/80">
                    "From the moment you walk through our doors, our warm Punjabi hospitality welcomes you as part of our family."
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3">
              {passion.points.map((point, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-paper border border-sand/70 shadow-warm-sm flex items-start gap-4"
                >
                  <CheckCircle2 className="w-5 h-5 text-leaf flex-shrink-0 mt-0.5" />
                  <span className="font-sans text-sm sm:text-base text-charcoal/85 leading-relaxed">
                    {point}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What Makes Us Special (4 Pillars) */}
      <section className="py-16 sm:py-24 bg-paper border-b border-sand/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-serif font-bold text-3xl sm:text-4xl text-charcoal mb-3">
              {special.title}
            </h2>
            <p className="font-sans text-sm sm:text-base text-charcoal/70">
              {special.intro}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {special.pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="p-6 rounded-card bg-cream/70 border border-sand/80 shadow-warm-sm flex flex-col justify-between hover:bg-cream transition-colors"
              >
                <div>
                  <h3 className="font-serif font-bold text-xl text-charcoal mb-2">
                    {pillar.title}
                  </h3>
                  <p className="font-sans text-sm text-charcoal/75 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Owner's Message (Editorial Pull-Quote Block) */}
      <section className="py-16 sm:py-24 bg-charcoal text-paper relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 text-xs font-sans font-bold tracking-widest uppercase text-orange mb-6">
            <span className="w-6 h-px bg-orange" />
            <span>{ownersMessage.title}</span>
            <span className="w-6 h-px bg-orange" />
          </div>

          <blockquote className="space-y-6 mb-10">
            <p className="font-serif italic text-xl sm:text-2xl lg:text-3xl text-paper leading-snug">
              {ownersMessage.quote[0]}
            </p>
            <p className="font-sans text-base sm:text-lg text-paper/85 leading-relaxed max-w-2xl mx-auto">
              {ownersMessage.quote[1]}
            </p>
            <p className="font-sans text-sm sm:text-base text-paper/75 leading-relaxed max-w-2xl mx-auto">
              {ownersMessage.quote[2]}
            </p>
          </blockquote>

          {/* Signature */}
          <div className="inline-flex flex-col items-center pt-4 border-t border-paper/15">
            <div className="font-serif font-bold text-2xl text-paper tracking-wide">
              {ownersMessage.name}
            </div>
            <div className="font-sans text-xs uppercase tracking-widest text-orange mt-1">
              {ownersMessage.role}
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-16 sm:py-20 bg-cream text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-charcoal">
            Ready to Taste the Craft?
          </h2>
          <p className="font-sans text-base text-charcoal/75">
            Explore our stone-baked gourmet pizzas and authentic clay-oven Ambarsari stuffed kulchas.
          </p>
          <div>
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-tomato text-paper font-sans font-semibold text-base hover:bg-tomato/90 transition-transform active:scale-95 shadow-warm"
            >
              <span>Explore Complete Menu</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
