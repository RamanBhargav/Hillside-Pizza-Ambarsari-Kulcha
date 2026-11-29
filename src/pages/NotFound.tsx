import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Utensils, MessageSquare } from 'lucide-react';
import { Logo } from '../components/brand/Logo';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[70vh] bg-cream flex items-center justify-center py-16 px-4">
      <div className="max-w-md w-full bg-paper rounded-card-lg p-8 sm:p-10 border border-sand shadow-warm text-center space-y-6">
        <div className="w-20 h-20 mx-auto rounded-full bg-cream border border-sand flex items-center justify-center p-3">
          <Logo variant="icon" />
        </div>

        <div>
          <span className="font-serif font-bold text-5xl text-tomato block mb-1">404</span>
          <h1 className="font-serif font-bold text-2xl text-charcoal mb-2">Page Not Found</h1>
          <p className="font-sans text-sm text-charcoal/70 leading-relaxed">
            The page you are looking for might have been moved or does not exist. Explore our menu or return home.
          </p>
        </div>

        <div className="space-y-2 pt-2">
          <Link
            to="/"
            className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-charcoal text-paper font-sans font-semibold text-sm hover:bg-tomato transition-colors shadow-warm-sm"
          >
            <Home className="w-4 h-4" />
            <span>Return to Home</span>
          </Link>

          <Link
            to="/menu"
            className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-cream border border-sand text-charcoal font-sans font-semibold text-sm hover:bg-paper transition-colors"
          >
            <Utensils className="w-4 h-4 text-tomato" />
            <span>Explore Complete Menu</span>
          </Link>

          <Link
            to="/contact"
            className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-cream border border-sand text-charcoal font-sans font-semibold text-sm hover:bg-paper transition-colors"
          >
            <MessageSquare className="w-4 h-4 text-leaf" />
            <span>Contact &amp; Enquiry</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
