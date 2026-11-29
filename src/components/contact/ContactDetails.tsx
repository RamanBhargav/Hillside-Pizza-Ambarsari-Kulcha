import React, { useMemo } from 'react';
import { SITE } from '../../data/site';
import { getKitchenStatus } from '../../lib/hours';
import { getWhatsAppLink } from '../../lib/whatsapp';
import { MapPin, Mail, Clock, ExternalLink } from 'lucide-react';
import { WhatsAppIcon, SolidPhoneIcon } from '../common/Icons';

export const ContactDetails: React.FC = () => {
  const status = useMemo(() => getKitchenStatus(), []);

  return (
    <div className="space-y-6">
      {/* Quick Contact Info Card */}
      <div className="bg-paper rounded-card-lg p-6 sm:p-8 border border-sand shadow-warm space-y-6">
        <div>
          <h2 className="font-serif font-bold text-2xl text-charcoal mb-1">
            Get in Touch
          </h2>
          <p className="font-sans text-sm text-charcoal/70">
            We are here to help with your orders, catering requests, and dining questions.
          </p>
        </div>

        <ul className="space-y-4 font-sans text-sm text-charcoal/80">
          <li className="flex items-start gap-3 p-4 rounded-xl bg-cream/70 border border-sand/60">
            <MapPin className="w-5 h-5 text-tomato flex-shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-charcoal text-base">575 Main Street, Unit 4</div>
              <div className="text-charcoal/70 text-xs sm:text-sm">Dartmouth, NS B2W 6A4, Canada</div>
              <a
                href={SITE.address.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-tomato hover:underline mt-2"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </li>

          <li className="flex items-center gap-3 p-4 rounded-xl bg-cream/70 border border-sand/60">
            <SolidPhoneIcon className="w-5 h-5 text-tomato flex-shrink-0" />
            <div>
              <div className="text-xs text-charcoal/50 font-bold uppercase tracking-wider">Phone</div>
              <a href={SITE.contact.phoneHref} className="font-bold text-charcoal hover:text-tomato text-base">
                {SITE.contact.phone}
              </a>
            </div>
          </li>

          <li className="flex items-center gap-3 p-4 rounded-xl bg-cream/70 border border-sand/60">
            <Mail className="w-5 h-5 text-tomato flex-shrink-0" />
            <div className="overflow-hidden">
              <div className="text-xs text-charcoal/50 font-bold uppercase tracking-wider">Email</div>
              <a href={SITE.contact.emailHref} className="font-bold text-charcoal hover:text-tomato text-xs sm:text-sm truncate block" title={SITE.contact.email}>
                {SITE.contact.email}
              </a>
            </div>
          </li>
        </ul>

        {/* Direct Call & WhatsApp Buttons */}
        <div className="pt-2 space-y-3">
          <a
            href={SITE.contact.phoneHref}
            className="w-full py-3.5 px-6 rounded-full bg-charcoal text-paper font-sans font-semibold text-sm flex items-center justify-center gap-2 hover:bg-tomato shadow-warm transition-transform active:scale-98"
          >
            <SolidPhoneIcon className="w-4 h-4 text-tomato" />
            <span>Call {SITE.contact.phone}</span>
          </a>

          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 px-6 rounded-full bg-[#25D366] text-white font-sans font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#20ba5a] shadow-[0_4px_16px_rgba(37,211,102,0.35)] transition-transform active:scale-98 group"
          >
            <WhatsAppIcon className="w-4 h-4 text-white group-hover:scale-110 transition-transform" />
            <span>Chat Directly on WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Kitchen Hours Card */}
      <div className="bg-paper rounded-card-lg p-6 sm:p-8 border border-sand shadow-warm space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-sand/60">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-orange" />
            <h3 className="font-serif font-bold text-lg text-charcoal">{SITE.hours.label}</h3>
          </div>
          <span
            className={`text-[11px] font-sans font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
              status.isOpen ? 'bg-leaf/15 text-leaf' : 'bg-tomato/15 text-tomato'
            }`}
          >
            {status.statusText}
          </span>
        </div>

        <ul className="space-y-2 font-sans text-xs sm:text-sm">
          {SITE.hours.days.map((item) => {
            const isToday = item.day.toLowerCase() === status.currentDayName.toLowerCase();
            return (
              <li
                key={item.day}
                className={`flex justify-between py-1.5 px-2.5 rounded-lg ${
                  isToday ? 'bg-cream font-bold text-tomato' : 'text-charcoal/80'
                }`}
              >
                <span>{item.day}</span>
                <span className={item.open ? 'text-charcoal' : 'text-charcoal/70 font-semibold'}>
                  {item.time}
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Google Maps Embed (Lazy Loaded) */}
      <div className="bg-paper rounded-card-lg p-2 border border-sand shadow-warm overflow-hidden">
        <iframe
          title="Hillside Pizza and Ambarsari Kulcha Location Map"
          src={SITE.address.embedUrl}
          width="100%"
          height="240"
          style={{ border: 0, borderRadius: '16px' }}
          allowFullScreen={false}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
};
