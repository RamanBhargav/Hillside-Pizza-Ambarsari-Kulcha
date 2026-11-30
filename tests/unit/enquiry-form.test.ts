import { describe, it, expect } from 'vitest';
import { enquirySchema } from '../../src/components/contact/EnquiryForm';

describe('EnquiryForm Validation Schema', () => {
  const baseValidData = {
    name: 'Your Name',
    phone: '902-444-8224',
    email: 'contact@example.com',
    enquiryType: 'Food / Menu Enquiry',
    message: 'This is a valid test message with more than 10 characters.',
  };

  describe('Phone number validation', () => {
    it('accepts valid 10-digit standard numbers', () => {
      const result = enquirySchema.safeParse({ ...baseValidData, phone: '902-444-8224' });
      expect(result.success).toBe(true);
    });

    it('accepts 10-digit unformatted numbers', () => {
      const result = enquirySchema.safeParse({ ...baseValidData, phone: '9024448224' });
      expect(result.success).toBe(true);
    });

    it('accepts international phone numbers with country code and formatting', () => {
      const validInternational = [
        '+1 902-444-8224',
        '+1 (902) 444-8224',
        '+91 98765 43210',
        '+44 20 7946 0958',
        '+61 2 9374 4000',
        '902.444.8224',
      ];
      for (const phone of validInternational) {
        const result = enquirySchema.safeParse({ ...baseValidData, phone });
        expect(result.success, `Expected phone "${phone}" to be valid`).toBe(true);
      }
    });

    it('accepts maximum of 15 digits', () => {
      const result = enquirySchema.safeParse({ ...baseValidData, phone: '+123456789012345' });
      expect(result.success).toBe(true);
    });

    it('rejects phone numbers with fewer than 10 digits with exact error message', () => {
      const invalidShort = ['', '123', '902444', '902-444-82', '         '];
      for (const phone of invalidShort) {
        const result = enquirySchema.safeParse({ ...baseValidData, phone });
        expect(result.success).toBe(false);
        if (!result.success) {
          const phoneError = result.error.errors.find((e) => e.path.includes('phone'));
          expect(phoneError?.message).toBe('Please enter a valid phone number (minimum 10 digits).');
        }
      }
    });

    it('rejects phone numbers with more than 15 digits', () => {
      const result = enquirySchema.safeParse({ ...baseValidData, phone: '1234567890123456' });
      expect(result.success).toBe(false);
      if (!result.success) {
        const phoneError = result.error.errors.find((e) => e.path.includes('phone'));
        expect(phoneError?.message).toBe('Please enter a valid phone number (minimum 10 digits).');
      }
    });

    it('rejects phone numbers containing alphabets or invalid characters', () => {
      const result = enquirySchema.safeParse({ ...baseValidData, phone: '902-444-8224 ext 1' });
      expect(result.success).toBe(false);
      if (!result.success) {
        const phoneError = result.error.errors.find((e) => e.path.includes('phone'));
        expect(phoneError?.message).toBe('Please enter a valid phone number (minimum 10 digits).');
      }
    });
  });

  describe('Enquiry Type options', () => {
    it('accepts all allowed enquiry types', () => {
      const allowed = [
        'Food / Menu Enquiry',
        'Catering',
        'General Enquiry',
        'Feedback',
        'Other',
      ];
      for (const type of allowed) {
        const result = enquirySchema.safeParse({ ...baseValidData, enquiryType: type });
        expect(result.success).toBe(true);
      }
    });

    it('rejects "Tiffin Service" as an option', () => {
      const result = enquirySchema.safeParse({ ...baseValidData, enquiryType: 'Tiffin Service' });
      expect(result.success).toBe(false);
    });
  });

  describe('Name field validation', () => {
    it('requires name and rejects empty or whitespace name', () => {
      const result = enquirySchema.safeParse({ ...baseValidData, name: '   ' });
      expect(result.success).toBe(false);
    });

    it('accepts valid single or multiple character names', () => {
      const result = enquirySchema.safeParse({ ...baseValidData, name: 'A' });
      expect(result.success).toBe(true);
    });
  });
});
