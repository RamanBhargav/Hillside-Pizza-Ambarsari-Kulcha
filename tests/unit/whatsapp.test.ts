import { describe, it, expect } from 'vitest';
import { buildWhatsAppMessage, getWhatsAppLink, WHATSAPP_NUMBER, BUSINESS_NAME } from '../../src/lib/whatsapp';

describe('WhatsApp Integration', () => {
  it('builds exact template message with provided email', () => {
    const values = {
      name: 'Rohan Sharma',
      phone: '902-444-8224',
      email: 'rohan@example.com',
      enquiryType: 'Catering',
      message: 'Hello, I need catering for 25 people on Friday.',
    };

    const message = buildWhatsAppMessage(values);

    const expected = [
      `Hello ${BUSINESS_NAME}!`,
      '',
      'I would like to make an enquiry.',
      '',
      'Name: Rohan Sharma',
      'Phone: 902-444-8224',
      'Email: rohan@example.com',
      'Enquiry Type: Catering',
      '',
      'Message:',
      'Hello, I need catering for 25 people on Friday.',
      '',
      'Thank you!',
    ].join('\n');

    expect(message).toBe(expected);
  });

  it('outputs "Not provided" when email is empty or whitespace', () => {
    const values = {
      name: 'Jaspreet',
      phone: '902-123-4567',
      email: '   ',
      enquiryType: 'Food / Menu Enquiry',
      message: 'What time are kulchas served fresh?',
    };

    const message = buildWhatsAppMessage(values);
    expect(message).toContain('Email: Not provided');
  });

  it('preserves multi-line user messages in Message section', () => {
    const values = {
      name: 'Simran',
      phone: '902-555-0199',
      enquiryType: 'General Enquiry',
      message: 'Line 1\nLine 2\nLine 3',
    };

    const message = buildWhatsAppMessage(values);
    expect(message).toContain('Line 1\nLine 2\nLine 3');
  });

  it('encodes special characters (&, #, ?, %, +, quotes, emoji, non-Latin) such that decode(url) recovers exact message', () => {
    const customMessage = 'Kulcha & Pizza #1 special? 100% tasty + fresh! "Great food" 😊 ਤੰਦੂਰ';
    const link = getWhatsAppLink(customMessage);

    expect(link.startsWith(`https://wa.me/${WHATSAPP_NUMBER}?text=`)).toBe(true);

    const encodedText = link.replace(`https://wa.me/${WHATSAPP_NUMBER}?text=`, '');
    const decoded = decodeURIComponent(encodedText);

    expect(decoded).toBe(customMessage);
  });

  it('default getWhatsAppLink() produces generic enquiry link', () => {
    const link = getWhatsAppLink();
    const expectedPrefix = `https://wa.me/${WHATSAPP_NUMBER}?text=`;
    expect(link.startsWith(expectedPrefix)).toBe(true);

    const decoded = decodeURIComponent(link.replace(expectedPrefix, ''));
    expect(decoded).toBe(`Hello ${BUSINESS_NAME}! I would like to make an enquiry.`);
  });

  it('caps message length to 1000 characters', () => {
    const longText = 'A'.repeat(1500);
    const message = buildWhatsAppMessage({
      name: 'Test',
      phone: '902-111-2222',
      enquiryType: 'Other',
      message: longText,
    });

    // The message body within the template should be sliced to 1000 chars
    expect(message).toContain('A'.repeat(1000));
    expect(message).not.toContain('A'.repeat(1001));
  });
});
