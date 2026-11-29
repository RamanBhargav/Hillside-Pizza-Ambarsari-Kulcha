import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { fadeUp, stagger } from '../../lib/motion';

export const Hero: React.FC = () => {
  return (
    <section
      aria-label="Welcome to Hillside Pizza & Ambarsari Kulcha"
      className="relative w-full h-[75vh] min-h-[520px] max-h-[820px] overflow-hidden flex items-center justify-center bg-charcoal"
    >
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        poster="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1920&q=80"
        className="absolute inset-0 w-full h-full object-cover"
        aria-hidden="true"
      >
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>

      {/* Cinematic Overlays for Optimal Text Legibility & Contrast */}
      <div
        className="absolute inset-0 bg-black/45 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-black/30 to-black/40 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_rgba(0,0,0,0.5)_100%)] pointer-events-none"
        aria-hidden="true"
      />

      {/* Centered Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center justify-center">
        <motion.div
          variants={stagger(0.12, 0.1)}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center text-center max-w-4xl"
        >
          {/* Main Heading */}
          <motion.h1
            variants={fadeUp}
            className="font-serif font-bold text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-white tracking-tight leading-[1.08] text-balance drop-shadow-[0_4px_24px_rgba(0,0,0,0.7)]"
          >
            Hillside Pizza &amp; Ambarsari Kulcha
          </motion.h1>

          {/* Single CTA Button: Explore Our Menu */}
          <motion.div variants={fadeUp} className="mt-8 sm:mt-10">
            <Link
              to="/menu"
              className="inline-flex items-center justify-center gap-3 px-8 sm:px-10 py-4 sm:py-4.5 rounded-full bg-tomato text-white font-sans font-semibold text-base sm:text-lg hover:bg-tomato/90 hover:scale-105 active:scale-98 transition-all duration-300 shadow-[0_8px_30px_rgba(200,50,31,0.55)] border border-tomato/30 group"
            >
              <span>Explore Our Menu</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform duration-200" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
