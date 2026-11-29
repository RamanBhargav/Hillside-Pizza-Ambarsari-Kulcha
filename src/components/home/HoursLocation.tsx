import React, { useMemo } from 'react';
import { SITE } from '../../data/site';
import { getKitchenStatus } from '../../lib/hours';
import { getWhatsAppLink } from '../../lib/whatsapp';
import { Reveal } from '../../lib/motion';
import { MapPin, Mail, ExternalLink, Clock } from 'lucide-react';
import { WhatsAppIcon, SolidPhoneIcon } from '../common/Icons';

export const HoursLocation: React.FC = () => {
  const status = useMemo(() => getKitchenStatus(), []);

  return (
    <section aria-labelledby="hours-location-heading" className="py-16 sm:py-24 bg-paper border-b border-sand/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-sans font-bold tracking-widest uppercase text-tomato mb-2">
            <span className="w-6 h-px bg-tomato" />
            <span>Dartmouth, Nova Scotia</span>
            <span className="w-6 h-px bg-tomato" />
          </div>
          <h2 id="hours-location-heading" className="font-serif font-bold text-3xl sm:text-4xl text-charcoal">
            Hours &amp; Location
          </h2>
          <p className="font-sans text-sm sm:text-base text-charcoal/70 mt-2">
            Freshly prepared comfort food ready for pick-up and dining in.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Kitchen Hours Table Card */}
          <Reveal className="lg:col-span-6 h-full">
            <div className="bg-cream rounded-card-lg p-6 sm:p-8 border border-sand shadow-warm-sm hover:shadow-card-hover transition-shadow h-full">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-sand/60">
                <div className="flex items-center gap-2.5">
                  <Clock className="w-5 h-5 text-tomato" />
                  <h3 className="font-serif font-bold text-xl text-charcoal">{SITE.hours.label}</h3>
                </div>

                {/* Live Status Pill */}
                <div
                  className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-sans font-bold tracking-wide uppercase ${
                    status.isOpen
                      ? 'bg-leaf/15 text-leaf border border-leaf/30'
                      : 'bg-tomato/15 text-tomato border border-tomato/30'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${status.isOpen ? 'bg-leaf animate-pulse' : 'bg-tomato'}`} />
                  <span>{status.statusText}</span>
                </div>
              </div>

              <ul className="space-y-2.5 font-sans text-sm">
                {SITE.hours.days.map((item) => {
                  const isToday = item.day.toLowerCase() === status.currentDayName.toLowerCase();

                  return (
                    <li
                      key={item.day}
                      className={`flex items-center justify-between p-3 rounded-xl transition-colors ${
                        isToday
                          ? 'bg-paper border border-tomato/40 shadow-sm font-semibold'
                          : 'hover:bg-paper/50'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className={isToday ? 'text-tomato font-bold' : 'text-charcoal/80'}>
                          {item.day}
                        </span>
                        {isToday && (
                          <span className="text-[10px] font-sans px-2 py-0.5 rounded-full bg-tomato text-paper uppercase font-bold tracking-wider">
                            Today
                          </span>
                        )}
                      </div>
                      <span className={item.open ? 'text-charcoal font-medium' : 'text-charcoal/70 font-semibold'}>
                        {item.time}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 pt-4 border-t border-sand/50 text-xs font-sans text-charcoal/60 text-center">
                Timezone: Halifax, Atlantic Standard Time (AST/ADT)
              </div>
            </div>
          </Reveal>

          {/* Location & Quick Contact Card */}
          <Reveal className="lg:col-span-6 h-full">
            <div className="bg-cream rounded-card-lg p-6 sm:p-8 border border-sand shadow-warm-sm hover:shadow-card-hover transition-shadow flex flex-col justify-between h-full space-y-6">
              <div>
                <div className="flex items-center gap-2.5 mb-6 pb-4 border-b border-sand/60">
                  <MapPin className="w-5 h-5 text-tomato" />
                  <h3 className="font-serif font-bold text-xl text-charcoal">Location &amp; Contact</h3>
                </div>

                <div className="space-y-4 font-sans text-sm text-charcoal/80">
                  <div className="p-4 rounded-xl bg-paper border border-sand/70 shadow-sm">
                    <div className="text-xs font-bold uppercase tracking-wider text-charcoal/50 mb-1">
                      Restaurant Address
                    </div>
                    <div className="font-serif font-bold text-lg text-charcoal mb-2">
                      575 Main Street, Unit 4
                    </div>
                    <div className="text-sm text-charcoal/70">
                      Dartmouth, Nova Scotia B2W 6A4, Canada
                    </div>
                    <div className="mt-3">
                      <a
                        href={SITE.address.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-tomato hover:underline"
                      >
                        <span>Get Directions (Google Maps)</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-4 rounded-xl bg-paper border border-sand/70 shadow-sm">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-charcoal/50 mb-1">
                        <SolidPhoneIcon className="w-3.5 h-3.5 text-tomato" />
                        <span>Phone</span>
                      </div>
                      <a href={SITE.contact.phoneHref} className="font-bold text-charcoal hover:text-tomato text-sm sm:text-base transition-colors">
                        {SITE.contact.phone}
                      </a>
                    </div>

                    <div className="p-4 rounded-xl bg-paper border border-sand/70 shadow-sm">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-charcoal/50 mb-1">
                        <Mail className="w-3.5 h-3.5 text-tomato" />
                        <span>Email</span>
                      </div>
                      <a href={SITE.contact.emailHref} className="font-bold text-charcoal hover:text-tomato text-xs truncate block transition-colors" title={SITE.contact.email}>
                        {SITE.contact.email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={SITE.contact.phoneHref}
                  className="w-full py-3.5 px-5 rounded-full bg-charcoal text-paper font-sans font-semibold text-sm flex items-center justify-center gap-2 hover:bg-tomato hover:-translate-y-0.5 shadow-warm transition-all active:scale-98"
                >
                  <SolidPhoneIcon className="w-4 h-4 text-tomato" />
                  <span>Call {SITE.contact.phone}</span>
                </a>

                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-5 rounded-full bg-[#25D366] text-white font-sans font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#20ba5a] hover:-translate-y-0.5 shadow-[0_4px_14px_rgba(37,211,102,0.35)] transition-all active:scale-98"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Order on WhatsApp</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
