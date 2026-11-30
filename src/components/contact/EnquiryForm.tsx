import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { buildWhatsAppMessage, WhatsAppFormValues } from '../../lib/whatsapp';
import { MessageSquare, Send, CheckCircle2, AlertCircle, ExternalLink } from 'lucide-react';

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: 'Please enter your name' })
    .max(80, { message: 'Name must be 80 characters or fewer' }),
  phone: z
    .string()
    .trim()
    .min(1, { message: 'Please enter a valid phone number (minimum 10 digits).' })
    .refine((val) => {
      if (!/^\+?[0-9\s\-().]+$/.test(val)) {
        return false;
      }
      const digitsOnly = val.replace(/[^0-9]/g, '');
      return digitsOnly.length >= 10 && digitsOnly.length <= 15;
    }, { message: 'Please enter a valid phone number (minimum 10 digits).' }),
  email: z
    .string()
    .trim()
    .optional()
    .refine((val) => !val || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), {
      message: 'Please enter a valid email address',
    }),
  enquiryType: z.enum([
    'Food / Menu Enquiry',
    'Catering',
    'General Enquiry',
    'Feedback',
    'Other',
  ], {
    errorMap: () => ({ message: 'Please select an enquiry type' }),
  }),
  message: z
    .string()
    .trim()
    .min(10, { message: 'Message must be at least 10 characters long' })
    .max(1000, { message: 'Message must be 1000 characters or fewer' }),
});

type EnquiryFormData = z.infer<typeof enquirySchema>;

export const EnquiryForm: React.FC = () => {
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormData>({
    resolver: zodResolver(enquirySchema),
    mode: 'onBlur',
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      enquiryType: 'Food / Menu Enquiry',
      message: '',
    },
  });

  const messageValue = watch('message') || '';

  const onSubmit = (data: EnquiryFormData) => {
    try {
      setSubmitError(null);
      const values: WhatsAppFormValues = {
        name: data.name,
        phone: data.phone,
        email: data.email,
        enquiryType: data.enquiryType,
        message: data.message,
      };

      const formattedMessage = buildWhatsAppMessage(values);
      const url = `https://wa.me/19024448224?text=${encodeURIComponent(formattedMessage)}`;

      setSubmittedUrl(url);

      // Open synchronously inside click/submit event to avoid popup blockers
      const win = window.open(url, '_blank', 'noopener,noreferrer');
      if (!win) {
        // If blocked, submittedUrl fallback button will let user click directly
        console.warn('Popup blocked, fallback button available.');
      }

      reset();
    } catch (err: any) {
      console.error('Error constructing WhatsApp link:', err);
      setSubmitError('Unable to generate WhatsApp message link. Please contact us directly by phone or email.');
    }
  };

  return (
    <div className="bg-paper rounded-card-lg p-6 sm:p-8 lg:p-10 border border-sand shadow-warm">
      <div className="mb-6">
        <h2 className="font-serif font-bold text-2xl sm:text-3xl text-charcoal mb-2">
          Send a WhatsApp Enquiry
        </h2>
        <p className="font-sans text-sm text-charcoal/70 leading-relaxed">
          Fill in your details below and click Send. This prepares your complete message and opens WhatsApp with everything pre-filled.
        </p>
      </div>

      {submittedUrl ? (
        <div className="p-6 rounded-2xl bg-cream border border-sand text-center space-y-4 animate-in fade-in duration-300">
          <div className="w-12 h-12 rounded-full bg-leaf/20 text-leaf flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-serif font-bold text-xl text-charcoal mb-1">
              Opening WhatsApp...
            </h3>
            <p className="font-sans text-sm text-charcoal/70 max-w-sm mx-auto">
              Your message has been pre-formatted. If WhatsApp did not open automatically, click the button below:
            </p>
          </div>
          <div className="pt-2">
            <a
              href={submittedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-leaf text-paper font-sans font-semibold text-sm hover:bg-leaf/90 shadow-warm transition-transform active:scale-95"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Open WhatsApp Now</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
          <button
            type="button"
            onClick={() => setSubmittedUrl(null)}
            className="text-xs font-sans font-medium text-charcoal/60 hover:text-tomato underline block mx-auto pt-2"
          >
            Send another enquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
          {submitError && (
            <div className="p-4 rounded-xl bg-tomato/10 border border-tomato/30 text-tomato text-xs font-sans flex items-start gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>{submitError}</span>
            </div>
          )}

          {/* Full Name */}
          <div>
            <label htmlFor="name" className="block text-xs font-sans font-bold uppercase tracking-wider text-charcoal/80 mb-1.5">
              Full Name <span className="text-tomato" aria-hidden="true">*</span>
            </label>
            <input
              id="name"
              type="text"
              autoComplete="name"
              aria-required="true"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? 'name-error' : undefined}
              {...register('name')}
              className={`w-full px-4 py-3 rounded-xl bg-cream/70 border text-sm font-sans text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:ring-1 transition-all ${
                errors.name
                  ? 'border-tomato focus:border-tomato focus:ring-tomato'
                  : 'border-sand focus:border-tomato focus:ring-tomato'
              }`}
              placeholder="e.g. Your Name"
            />
            {errors.name && (
              <p id="name-error" className="mt-1.5 text-xs text-tomato font-sans font-medium" role="alert">
                {errors.name.message}
              </p>
            )}
          </div>

          {/* Phone Number */}
          <div>
            <label htmlFor="phone" className="block text-xs font-sans font-bold uppercase tracking-wider text-charcoal/80 mb-1.5">
              Phone Number <span className="text-tomato" aria-hidden="true">*</span>
            </label>
            <input
              id="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              aria-required="true"
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? 'phone-error' : undefined}
              {...register('phone')}
              className={`w-full px-4 py-3 rounded-xl bg-cream/70 border text-sm font-sans text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:ring-1 transition-all ${
                errors.phone
                  ? 'border-tomato focus:border-tomato focus:ring-tomato'
                  : 'border-sand focus:border-tomato focus:ring-tomato'
              }`}
              placeholder="e.g. 902-444-8224"
            />
            {errors.phone && (
              <p id="phone-error" className="mt-1.5 text-xs text-tomato font-sans font-medium" role="alert">
                {errors.phone.message}
              </p>
            )}
          </div>

          {/* Email Address (Optional) */}
          <div>
            <label htmlFor="email" className="block text-xs font-sans font-bold uppercase tracking-wider text-charcoal/80 mb-1.5">
              Email Address <span className="text-charcoal/50 font-normal lowercase">(optional)</span>
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? 'email-error' : undefined}
              {...register('email')}
              className={`w-full px-4 py-3 rounded-xl bg-cream/70 border text-sm font-sans text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:ring-1 transition-all ${
                errors.email
                  ? 'border-tomato focus:border-tomato focus:ring-tomato'
                  : 'border-sand focus:border-tomato focus:ring-tomato'
              }`}
              placeholder="e.g. name@example.com"
            />
            {errors.email && (
              <p id="email-error" className="mt-1.5 text-xs text-tomato font-sans font-medium" role="alert">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Enquiry Type */}
          <div>
            <label htmlFor="enquiryType" className="block text-xs font-sans font-bold uppercase tracking-wider text-charcoal/80 mb-1.5">
              Enquiry Type <span className="text-tomato" aria-hidden="true">*</span>
            </label>
            <select
              id="enquiryType"
              aria-required="true"
              aria-invalid={!!errors.enquiryType}
              aria-describedby={errors.enquiryType ? 'type-error' : undefined}
              {...register('enquiryType')}
              className={`w-full px-4 py-3 rounded-xl bg-cream/70 border text-sm font-sans text-charcoal focus:outline-none focus:ring-1 transition-all ${
                errors.enquiryType
                  ? 'border-tomato focus:border-tomato focus:ring-tomato'
                  : 'border-sand focus:border-tomato focus:ring-tomato'
              }`}
            >
              <option value="Food / Menu Enquiry">Food / Menu Enquiry</option>
              <option value="Catering">Catering</option>
              <option value="General Enquiry">General Enquiry</option>
              <option value="Feedback">Feedback</option>
              <option value="Other">Other</option>
            </select>
            {errors.enquiryType && (
              <p id="type-error" className="mt-1.5 text-xs text-tomato font-sans font-medium" role="alert">
                {errors.enquiryType.message}
              </p>
            )}
          </div>

          {/* Message with Live Counter */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="message" className="block text-xs font-sans font-bold uppercase tracking-wider text-charcoal/80">
                Message <span className="text-tomato" aria-hidden="true">*</span>
              </label>
              <span className={`text-[11px] font-sans ${messageValue.length > 950 ? 'text-tomato font-bold' : 'text-charcoal/50'}`}>
                {messageValue.length}/1000
              </span>
            </div>
            <textarea
              id="message"
              rows={4}
              aria-required="true"
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? 'message-error' : undefined}
              {...register('message')}
              className={`w-full px-4 py-3 rounded-xl bg-cream/70 border text-sm font-sans text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:ring-1 transition-all ${
                errors.message
                  ? 'border-tomato focus:border-tomato focus:ring-tomato'
                  : 'border-sand focus:border-tomato focus:ring-tomato'
              }`}
              placeholder="Tell us about your order, party catering date, or questions..."
            />
            {errors.message && (
              <p id="message-error" className="mt-1.5 text-xs text-tomato font-sans font-medium" role="alert">
                {errors.message.message}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 px-6 rounded-full bg-tomato text-paper font-sans font-semibold text-sm sm:text-base flex items-center justify-center gap-2 hover:bg-tomato/90 shadow-warm transition-transform active:scale-98 disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
              <span>Send Enquiry via WhatsApp</span>
            </button>
            <p className="text-[11px] font-sans text-charcoal/60 text-center mt-2.5">
              This opens WhatsApp with your formatted message ready to send. No automatic emails or spam.
            </p>
          </div>
        </form>
      )}
    </div>
  );
};
