import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { HOME_CONTENT } from '../../data/content';
import { SITE } from '../../data/site';
import { getWhatsAppLink } from '../../lib/whatsapp';
import { fadeUp, stagger } from '../../lib/motion';
import { ArrowRight, Flame, Sparkles, Star } from 'lucide-react';
import { WhatsAppIcon, SolidPhoneIcon } from '../common/Icons';

export const Hero: React.FC = () => {
  const { eyebrow, title, subtitle, lead, badge } = HOME_CONTENT.hero;

  return (
    <section
      aria-label="Welcome to Hillside"
      className="relative overflow-hidden pt-10 pb-16 lg:pt-16 lg:pb-24 border-b border-sand/60 bg-cream"
    >
      {/* Subtle Warm Decorative Background Blobs */}
      <div className="absolute top-0 right-0 -mt-16 -mr-16 w-[500px] h-[500px] rounded-full bg-orange/15 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -mb-16 -ml-16 w-[450px] h-[450px] rounded-full bg-tomato/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Typography & CTAs */}
          <motion.div
            variants={stagger(0.08, 0.04)}
            initial="hidden"
            animate="show"
            className="lg:col-span-7"
          >
            {/* Eyebrow & Fresh Badge */}
            <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-2.5 mb-5">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-paper border border-sand text-xs font-sans font-bold text-tomato uppercase tracking-widest shadow-warm-sm">
                <Sparkles className="w-3.5 h-3.5 text-orange" />
                <span>{eyebrow}</span>
              </span>
              <span className="text-xs font-sans font-medium text-charcoal/70 bg-cream/90 px-3 py-1 rounded-full border border-sand/70">
                {badge}
              </span>
            </motion.div>

            {/* Main H1 */}
            <motion.h1
              variants={fadeUp}
              className="font-serif font-bold text-3xl sm:text-5xl lg:text-6xl text-charcoal tracking-tight leading-[1.08] mb-4 text-balance"
            >
              {title}
            </motion.h1>

            {/* Editorial Supporting Heading */}
            <motion.p
              variants={fadeUp}
              className="font-serif italic text-lg sm:text-2xl text-tomato font-semibold mb-4 leading-snug"
            >
              {subtitle}
            </motion.p>

            {/* Lead Text */}
            <motion.p
              variants={fadeUp}
              className="font-sans text-sm sm:text-base lg:text-lg text-charcoal/80 leading-relaxed max-w-2xl mb-8 text-pretty"
            >
              {lead}
            </motion.p>

            {/* Action CTAs: Menu + Call + WhatsApp */}
            <motion.div
              variants={fadeUp}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
            >
              <Link
                to="/menu"
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 rounded-full bg-charcoal text-paper font-sans font-semibold text-sm sm:text-base hover:bg-tomato hover:-translate-y-0.5 transition-all duration-200 shadow-warm active:scale-98 group"
              >
                <span>Explore Complete Menu</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <a
                href={SITE.contact.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 rounded-full bg-tomato text-paper font-sans font-semibold text-sm sm:text-base hover:bg-tomato/90 hover:-translate-y-0.5 transition-all duration-200 shadow-warm active:scale-98"
              >
                <SolidPhoneIcon className="w-4 h-4 text-white" />
                <span>Call {SITE.contact.phone}</span>
              </a>

              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 rounded-full bg-paper border border-sand text-charcoal font-sans font-semibold text-sm sm:text-base hover:border-[#25D366] hover:text-[#25D366] hover:-translate-y-0.5 transition-all duration-200 shadow-warm-sm active:scale-98 group"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#25D366] group-hover:scale-110 transition-transform" />
                <span>Order on WhatsApp</span>
              </a>
            </motion.div>

            {/* Three Culinary Highlights Pills */}
            <motion.div
              variants={fadeUp}
              className="mt-8 pt-6 border-t border-sand/50 grid grid-cols-3 gap-2 sm:gap-4 text-center sm:text-left"
            >
              <div>
                <span className="block font-serif font-bold text-base sm:text-lg text-charcoal">Clay Tandoor</span>
                <span className="font-sans text-[11px] sm:text-xs text-charcoal/65">Authentic Ambarsari Kulchas</span>
              </div>
              <div className="border-x border-sand/60 px-2 sm:px-4">
                <span className="block font-serif font-bold text-base sm:text-lg text-charcoal">Stone-Baked</span>
                <span className="font-sans text-[11px] sm:text-xs text-charcoal/65">Gourmet Fusion Pizzas</span>
              </div>
              <div>
                <span className="block font-serif font-bold text-base sm:text-lg text-charcoal">Dartmouth, NS</span>
                <span className="font-sans text-[11px] sm:text-xs text-charcoal/65">Local Handcrafted Food</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Layered Premium Food Photography Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            className="lg:col-span-5 relative"
          >
            {/* Visual Frame */}
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Main Food Showcase Box */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-paper bg-charcoal aspect-[4/3] sm:aspect-[1/1] lg:aspect-[4/3] group">
                <img
                  src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1000&q=80"
                  alt="Freshly baked artisan stone-oven pizza and tandoori kulcha specialties"
                  loading="eager"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Gradient Shadow Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-black/20" />

                {/* Bottom Overlay Label */}
                <div className="absolute bottom-4 left-4 right-4 text-paper z-10 flex items-center justify-between">
                  <div>
                    <span className="text-[11px] font-sans uppercase font-bold tracking-wider text-orange flex items-center gap-1">
                      <Flame className="w-3.5 h-3.5" /> Two Traditions Under One Roof
                    </span>
                    <h3 className="font-serif font-bold text-lg text-paper">
                      Stone-Baked &amp; Clay-Oven Baked
                    </h3>
                  </div>
                  <Link
                    to="/menu"
                    className="px-3.5 py-1.5 rounded-full bg-paper/90 backdrop-blur-sm text-charcoal text-xs font-semibold hover:bg-tomato hover:text-paper transition-colors shadow-sm"
                  >
                    View Menu
                  </Link>
                </div>
              </div>

              {/* Floating Badge 1: Top-Left Amritsari Kulcha Highlight */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="absolute -top-4 -left-3 sm:-left-6 z-20 bg-paper/95 backdrop-blur-md rounded-2xl p-3 shadow-warm border border-sand/80 max-w-[210px] hidden sm:flex items-center gap-3 hover:-translate-y-1 transition-transform"
              >
                <img
                  src="https://images.unsplash.com/photo-1697155406014-04dc649b0953?auto=format&fit=crop&w=150&q=80"
                  alt="Aloo Kulcha thumbnail"
                  className="w-12 h-12 rounded-xl object-cover flex-shrink-0 border border-sand"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1 text-[11px] font-semibold text-leaf">
                    <span>Aloo Kulcha</span>
                  </div>
                  <div className="font-serif font-bold text-xs text-charcoal truncate">$14.99 · Fresh Chole</div>
                  <div className="flex items-center text-orange text-[10px] mt-0.5">
                    <Star className="w-2.5 h-2.5 fill-current" />
                    <Star className="w-2.5 h-2.5 fill-current" />
                    <Star className="w-2.5 h-2.5 fill-current" />
                    <Star className="w-2.5 h-2.5 fill-current" />
                    <Star className="w-2.5 h-2.5 fill-current" />
                  </div>
                </div>
              </motion.div>

              {/* Floating Badge 2: Bottom-Right Pizza Highlight */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="absolute -bottom-4 -right-3 sm:-right-6 z-20 bg-paper/95 backdrop-blur-md rounded-2xl p-3 shadow-warm border border-sand/80 max-w-[230px] hidden sm:flex items-center gap-3 hover:-translate-y-1 transition-transform"
              >
                <img
                  src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=150&q=80"
                  alt="Butter Chicken Pizza thumbnail"
                  className="w-12 h-12 rounded-xl object-cover flex-shrink-0 border border-sand"
                />
                <div className="flex-1 min-w-0">
                  <div className="text-[11px] font-semibold text-tomato uppercase tracking-wider">
                    Gourmet Fusion
                  </div>
                  <div className="font-serif font-bold text-xs text-charcoal truncate">Butter Chicken Pizza</div>
                  <div className="font-sans text-[11px] font-semibold text-charcoal/70">From $17.99 · S to XL</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
