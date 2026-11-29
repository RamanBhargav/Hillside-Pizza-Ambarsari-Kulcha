import React from 'react';
import { EnquiryForm } from '../components/contact/EnquiryForm';
import { ContactDetails } from '../components/contact/ContactDetails';
import { Reveal } from '../lib/motion';

export const ContactPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-cream py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Title */}
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-sans font-bold tracking-widest uppercase text-tomato mb-2">
            <span className="w-6 h-px bg-tomato" />
            <span>Connect with Us</span>
            <span className="w-6 h-px bg-tomato" />
          </div>
          <h1 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-charcoal tracking-tight">
            Contact &amp; WhatsApp Enquiry
          </h1>
          <p className="font-sans text-sm sm:text-base text-charcoal/70 mt-3">
            Reach out directly for party platters, catering queries, menu questions, or general feedback.
          </p>
        </Reveal>

        {/* Two-column on desktop, Form first on mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Details Column: order-2 on mobile, order-1 on desktop */}
          <Reveal className="order-2 lg:order-1 lg:col-span-5 w-full">
            <ContactDetails />
          </Reveal>

          {/* Form Column: order-1 on mobile, order-2 on desktop */}
          <Reveal className="order-1 lg:order-2 lg:col-span-7 w-full">
            <EnquiryForm />
          </Reveal>
        </div>
      </div>
    </div>
  );
};
