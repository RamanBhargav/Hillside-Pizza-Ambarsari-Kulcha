import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Mail, MapPin, Phone, ArrowRight } from 'lucide-react';
import { SITE } from '../data/site';
import { Reveal } from '../lib/motion';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-cream py-10 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <Reveal className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-sans font-bold tracking-widest uppercase text-tomato mb-2">
            <span className="w-6 h-px bg-tomato" />
            <span>Legal &amp; Transparency</span>
            <span className="w-6 h-px bg-tomato" />
          </div>
          <h1 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-charcoal tracking-tight">
            Privacy Policy
          </h1>
          <p className="font-sans text-sm sm:text-base text-charcoal/70 mt-3">
            How {SITE.name} collects, uses, and protects your personal information.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-paper border border-sand text-xs font-sans font-medium text-charcoal/75 shadow-warm-sm">
            <ShieldCheck className="w-3.5 h-3.5 text-leaf" />
            <span>Effective Date: December 2026</span>
          </div>
        </Reveal>

        {/* Policy Content Card */}
        <Reveal>
          <article className="bg-paper rounded-card-lg p-6 sm:p-10 lg:p-12 border border-sand shadow-warm space-y-8 font-sans text-sm sm:text-[15px] text-charcoal/85 leading-relaxed">
            <section className="space-y-3">
              <h2 className="font-serif font-bold text-xl sm:text-2xl text-charcoal">
                1. Overview
              </h2>
              <p>
                {SITE.name} (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;), located at {SITE.address.full}, respects your privacy and is committed to protecting the personal information you share with us. This Privacy Policy explains what information we collect when you visit our website or contact us, how we use it, and your rights under applicable Canadian privacy laws, including the Personal Information Protection and Electronic Documents Act (PIPEDA).
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-serif font-bold text-xl sm:text-2xl text-charcoal">
                2. Information We Collect
              </h2>
              <p>
                We only collect personal information that you voluntarily provide when you reach out to us for menu questions, catering enquiries, feedback, or orders:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-charcoal/80">
                <li>
                  <strong className="text-charcoal">Contact Details:</strong> Your name, phone number, and optional email address submitted through our Contact &amp; WhatsApp Enquiry form.
                </li>
                <li>
                  <strong className="text-charcoal">Enquiry Content:</strong> Your selected enquiry category and message details (such as catering dates, guest counts, or dish questions).
                </li>
                <li>
                  <strong className="text-charcoal">Basic Technical Data:</strong> Standard, non-identifying technical data (such as browser type, device screen size, and pages visited) automatically processed by our web hosting provider to keep the site fast and secure.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="font-serif font-bold text-xl sm:text-2xl text-charcoal">
                3. How We Use Your Information
              </h2>
              <p>We use the information you provide strictly for legitimate restaurant and customer-service purposes:</p>
              <ul className="list-disc pl-5 space-y-1.5 text-charcoal/80">
                <li>To respond to your menu, takeout, or catering enquiries promptly.</li>
                <li>To coordinate party platters, special food requests, or customer feedback.</li>
                <li>To maintain and improve website performance, accessibility, and security.</li>
              </ul>
              <p className="font-medium text-charcoal">
                We never sell, rent, or trade your personal contact information to third parties for marketing purposes.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-serif font-bold text-xl sm:text-2xl text-charcoal">
                4. WhatsApp &amp; Third-Party Services
              </h2>
              <p>
                Our website does not store your enquiry form submissions in a background marketing database. Instead, clicking <em>&ldquo;Send Enquiry via WhatsApp&rdquo;</em> formats your entered details into a message and opens WhatsApp directly so you can review and send it to our team.
              </p>
              <p>
                When you choose to message us via WhatsApp or interact with embedded Google Maps on our Contact page, those interactions are governed by the respective privacy policies of WhatsApp (Meta Platforms) and Google.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-serif font-bold text-xl sm:text-2xl text-charcoal">
                5. Cookies &amp; Browser Storage
              </h2>
              <p>
                We do not use invasive third-party advertising cookies or cross-site tracking pixels. Our website uses minimal essential browser storage (<code className="px-1.5 py-0.5 rounded bg-cream border border-sand text-xs">sessionStorage</code>) solely to remember whether you have already seen the initial loading animation during your current browsing session.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-serif font-bold text-xl sm:text-2xl text-charcoal">
                6. Data Retention &amp; Security
              </h2>
              <p>
                Any personal details you share directly with us via phone, email, or WhatsApp are kept only as long as necessary to fulfill your enquiry, complete your order or catering request, or comply with applicable legal requirements. We take reasonable administrative and technical measures to protect your information against unauthorized access or disclosure.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-serif font-bold text-xl sm:text-2xl text-charcoal">
                7. Your Privacy Rights
              </h2>
              <p>
                You have the right to request access to the personal information we hold about you, ask for corrections if any details are inaccurate, or request deletion of your past correspondence where permitted by law.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-serif font-bold text-xl sm:text-2xl text-charcoal">
                8. Updates to This Policy
              </h2>
              <p>
                We may update this Privacy Policy from time to time to reflect operational or legal changes. Any updates will be posted on this page with an updated effective date.
              </p>
            </section>

            {/* Contact Strip */}
            <section className="pt-6 border-t border-sand/70 space-y-4">
              <h2 className="font-serif font-bold text-xl sm:text-2xl text-charcoal">
                9. Contact Us About Privacy
              </h2>
              <p>
                If you have any questions about this Privacy Policy or how your information is handled, please contact us:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <a
                  href={SITE.contact.phoneHref}
                  className="flex items-center gap-2.5 p-3.5 rounded-xl bg-cream/70 border border-sand/70 hover:border-tomato/40 transition-colors"
                >
                  <Phone className="w-4 h-4 text-tomato flex-shrink-0" />
                  <span className="text-xs font-semibold text-charcoal">{SITE.contact.phone}</span>
                </a>
                <a
                  href={SITE.contact.emailHref}
                  className="flex items-center gap-2.5 p-3.5 rounded-xl bg-cream/70 border border-sand/70 hover:border-tomato/40 transition-colors overflow-hidden"
                  title={SITE.contact.email}
                >
                  <Mail className="w-4 h-4 text-tomato flex-shrink-0" />
                  <span className="text-xs font-semibold text-charcoal truncate">{SITE.contact.email}</span>
                </a>
                <a
                  href={SITE.address.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 p-3.5 rounded-xl bg-cream/70 border border-sand/70 hover:border-tomato/40 transition-colors"
                >
                  <MapPin className="w-4 h-4 text-tomato flex-shrink-0" />
                  <span className="text-xs font-semibold text-charcoal">575 Main St #4, Dartmouth</span>
                </a>
              </div>

              <div className="pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-tomato hover:underline group"
                >
                  <span>Go to Contact &amp; Enquiry Page</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </section>
          </article>
        </Reveal>
      </div>
    </div>
  );
};
