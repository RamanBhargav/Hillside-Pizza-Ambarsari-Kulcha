import React from 'react';
import { Link } from 'react-router-dom';
import { HOME_CONTENT } from '../../data/content';
import { SITE } from '../../data/site';
import { getWhatsAppLink } from '../../lib/whatsapp';
import { Reveal } from '../../lib/motion';
import { ArrowRight } from 'lucide-react';
import { WhatsAppIcon, SolidPhoneIcon } from '../common/Icons';

export const ClosingCta: React.FC = () => {
  const { title, lead } = HOME_CONTENT.closingCta;

  return (
    <section aria-labelledby="closing-cta-heading" className="py-20 sm:py-28 bg-cream relative overflow-hidden">
      <Reveal className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 id="closing-cta-heading" className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-charcoal tracking-tight mb-4">
          {title}
        </h2>

        <p className="font-sans text-base sm:text-lg text-charcoal/75 leading-relaxed max-w-2xl mx-auto mb-8">
          {lead}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <Link
            to="/menu"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-charcoal text-paper font-sans font-semibold text-base hover:bg-tomato hover:-translate-y-0.5 transition-all duration-200 shadow-warm active:scale-98 group"
          >
            <span>View Our Menu</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>

          <a
            href={SITE.contact.phoneHref}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-tomato text-paper font-sans font-semibold text-base hover:bg-tomato/90 hover:-translate-y-0.5 transition-all duration-200 shadow-warm active:scale-98"
          >
            <SolidPhoneIcon className="w-4 h-4 text-white" />
            <span>Call {SITE.contact.phone}</span>
          </a>

          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#25D366] text-white font-sans font-semibold text-base hover:bg-[#20ba5a] hover:-translate-y-0.5 transition-all duration-200 shadow-[0_4px_16px_rgba(37,211,102,0.35)] active:scale-98 group"
          >
            <WhatsAppIcon className="w-4 h-4 text-white group-hover:scale-110 transition-transform" />
            <span>Order on WhatsApp</span>
          </a>
        </div>
      </Reveal>
    </section>
  );
};
