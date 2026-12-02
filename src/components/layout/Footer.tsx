import React from 'react';
import { Link } from 'react-router-dom';
import { Logo } from '../brand/Logo';
import { SITE } from '../../data/site';
import { getWhatsAppLink } from '../../lib/whatsapp';
import { RevealGroup, RevealItem } from '../../lib/motion';
import { Mail, MapPin, Clock, ExternalLink } from 'lucide-react';
import { WhatsAppIcon, SolidPhoneIcon } from '../common/Icons';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-paper pt-16 pb-12 border-t border-charcoal/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-paper/10">
          {/* Col 1: Brand & Positioning */}
          <RevealItem className="lg:col-span-4 space-y-4">
            <Link to="/" aria-label="Hillside Pizza & Ambarsari Kulcha Home" className="inline-block group">
              <Logo variant="mono-light" />
            </Link>
            <p className="font-sans text-sm text-paper/70 leading-relaxed max-w-sm pt-2">
              Two distinct traditions under one roof: authentic clay-oven Amritsari stuffed kulchas and stone-baked gourmet pizzas in Dartmouth, Nova Scotia.
            </p>
            <div className="pt-2">
              <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full bg-paper/10 text-orange border border-paper/15">
                {SITE.badge}
              </span>
            </div>
          </RevealItem>

          {/* Col 2: Navigation Links */}
          <RevealItem className="lg:col-span-2 space-y-3">
            <h4 className="font-serif font-bold text-lg text-paper tracking-wide mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 font-sans text-sm text-paper/75">
              <li>
                <Link to="/" className="hover:text-orange hover:translate-x-1 inline-block transition-all duration-200">Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-orange hover:translate-x-1 inline-block transition-all duration-200">About Us</Link>
              </li>
              <li>
                <Link to="/menu" className="hover:text-orange hover:translate-x-1 inline-block transition-all duration-200">Complete Menu</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-orange hover:translate-x-1 inline-block transition-all duration-200">Contact &amp; Enquiries</Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-orange hover:translate-x-1 inline-block transition-all duration-200">Privacy Policy</Link>
              </li>
            </ul>
          </RevealItem>

          {/* Col 3: Kitchen Hours */}
          <RevealItem className="lg:col-span-3 space-y-3">
            <h4 className="font-serif font-bold text-lg text-paper tracking-wide mb-4 flex items-center gap-2">
              <Clock className="w-4 h-4 text-orange" />
              <span>{SITE.hours.label}</span>
            </h4>
            <ul className="space-y-1.5 font-sans text-xs text-paper/75">
              <li className="flex justify-between py-1 border-b border-paper/10">
                <span className="font-medium">Monday – Friday</span>
                <span className="text-paper font-semibold">10:00 AM – 10:00 PM</span>
              </li>
              <li className="flex justify-between py-1 border-b border-paper/10">
                <span className="font-medium">Saturday</span>
                <span className="text-orange font-semibold">Closed</span>
              </li>
              <li className="flex justify-between py-1">
                <span className="font-medium">Sunday</span>
                <span className="text-orange font-semibold">Closed</span>
              </li>
            </ul>
          </RevealItem>

          {/* Col 4: Contact & Location */}
          <RevealItem className="lg:col-span-3 space-y-3">
            <h4 className="font-serif font-bold text-lg text-paper tracking-wide mb-4">
              Visit &amp; Contact
            </h4>
            <ul className="space-y-3 font-sans text-sm text-paper/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-orange flex-shrink-0 mt-1" />
                <div className="text-xs leading-relaxed">
                  <span>{SITE.address.full}</span>
                  <a
                    href={SITE.address.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-orange hover:underline mt-1 font-semibold"
                  >
                    <span>View on Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5 text-xs">
                <SolidPhoneIcon className="w-4 h-4 text-orange flex-shrink-0" />
                <a href={SITE.contact.phoneHref} className="hover:text-paper font-medium transition-colors">
                  {SITE.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-xs">
                <Mail className="w-4 h-4 text-orange flex-shrink-0" />
                <a href={SITE.contact.emailHref} className="hover:text-paper truncate transition-colors">
                  {SITE.contact.email}
                </a>
              </li>
            </ul>

            <div className="pt-2 flex flex-wrap gap-2">
              <a
                href={SITE.contact.phoneHref}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-paper/10 border border-paper/20 text-paper text-xs font-semibold hover:bg-paper/20 hover:-translate-y-0.5 transition-all active:scale-95"
              >
                <SolidPhoneIcon className="w-3.5 h-3.5 text-orange" />
                <span>Call Us</span>
              </a>

              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#25D366] text-white text-xs font-semibold hover:bg-[#20ba5a] hover:-translate-y-0.5 shadow-[0_4px_12px_rgba(37,211,102,0.35)] transition-all active:scale-95 group"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 text-white group-hover:scale-110 transition-transform" />
                <span>Message on WhatsApp</span>
              </a>
            </div>
          </RevealItem>
        </RevealGroup>

        {/* Bottom Bar: Copyright & Note */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-paper/50 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1">
            <span>&copy; {currentYear} {SITE.name}. All rights reserved.</span>
            <span aria-hidden="true">&middot;</span>
            <Link to="/privacy-policy" className="hover:text-orange underline underline-offset-2 transition-colors">
              Privacy Policy
            </Link>
          </div>
          <div className="text-[11px]">
            575 Main Street, Unit 4, Dartmouth, NS · Authentic Clay Ovens &amp; Stone Pizza Ovens
          </div>
        </div>
      </div>
    </footer>
  );
};
