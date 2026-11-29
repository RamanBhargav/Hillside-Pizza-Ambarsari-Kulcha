export const WHATSAPP_NUMBER = '19024448224';
export const BUSINESS_NAME = 'Hillside Pizza & Ambarsari Kulcha';

export interface WhatsAppFormValues {
  name: string;
  phone: string;
  email?: string;
  enquiryType: string;
  message: string;
}

export function buildWhatsAppMessage(values: WhatsAppFormValues): string {
  const name = values.name.trim();
  const phone = values.phone.trim();
  const email = values.email && values.email.trim() ? values.email.trim() : 'Not provided';
  const enquiryType = values.enquiryType.trim();
  
  // Clean message: preserve line breaks, strip unprintable control characters, limit length
  const cleanMessage = values.message
    .replace(/[\x00-\x09\x0B\x0C\x0E-\x1F\x7F]/g, '')
    .trim()
    .slice(0, 1000);

  return [
    `Hello ${BUSINESS_NAME}!`,
    '',
    'I would like to make an enquiry.',
    '',
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Email: ${email}`,
    `Enquiry Type: ${enquiryType}`,
    '',
    'Message:',
    cleanMessage,
    '',
    'Thank you!',
  ].join('\n');
}

export function getWhatsAppLink(customText?: string): string {
  const defaultText = `Hello ${BUSINESS_NAME}! I would like to make an enquiry.`;
  const text = customText !== undefined ? customText : defaultText;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
