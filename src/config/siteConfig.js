// Central site configuration for Shivalingam Plumbing Solutions
// TODO: Replace PLACEHOLDER values with actual verified business details before production deployment.

export const SITE_CONFIG = {
  companyName: 'Shivalingam Plumbing Solutions',
  shortName: 'SHIVALINGAM',
  subName: 'PLUMBING SOLUTIONS',
  tagline: 'Build • Fix • Improve',

  displayPhone: '+91 88979 45681',
  whatsappNumber: '918897945681', // Format: country code + number without '+' or spaces
  defaultWhatsappMessage:
    'Hello Shivalingam Plumbing Solutions, I would like to enquire about your services.',

  locationLabel: 'Your Location, India',
  // Configurable Google Maps embed URL (replace query with actual business address or coordinates)
  mapEmbedUrl:
    'https://www.google.com/maps?q=India&output=embed',
  mapExternalUrl: 'https://maps.google.com/?q=India',

  // Optional form submission endpoint (e.g. Formspree, Basin, or custom API).
  // Set VITE_ENQUIRY_ENDPOINT in .env to enable live POST submission.
  enquiryEndpoint: import.meta.env.VITE_ENQUIRY_ENDPOINT || '',

  socialLinks: [
    { name: 'Facebook', href: 'https://facebook.com', label: 'Visit Facebook page' },
    { name: 'YouTube', href: 'https://youtube.com', label: 'Visit YouTube channel' },
    { name: 'Instagram', href: 'https://instagram.com', label: 'Visit Instagram profile' },
    { name: 'LinkedIn', href: 'https://linkedin.com', label: 'Visit LinkedIn profile' },
  ],
};

/**
 * Generates a WhatsApp wa.me deep link with a prefilled enquiry message.
 * @param {string} [customMessage]
 * @returns {string}
 */
export function getWhatsAppUrl(customMessage) {
  const message = customMessage || SITE_CONFIG.defaultWhatsappMessage;
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
