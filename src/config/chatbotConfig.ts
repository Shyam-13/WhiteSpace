/**
 * WHITE SPACE Chatbot & Lead Integration Configuration
 *
 * Replace WHATSAPP_BUSINESS_NUMBER with the official WHITE SPACE business
 * WhatsApp number in international format (digits only, including country code,
 * e.g., "91XXXXXXXXXX" without '+' or spaces) before going live.
 */
export const WHATSAPP_CONFIG = {
  /** Configuration placeholder until the official business WhatsApp number is provided. */
  businessNumber: '91XXXXXXXXXX',
  placeholderToken: '91XXXXXXXXXX',
} as const;

export const COUNTRY_CODE_OPTIONS = [
  { code: '+91', label: 'India (+91)' },
  { code: '+971', label: 'UAE (+971)' },
  { code: '+1', label: 'US / Canada (+1)' },
  { code: '+44', label: 'UK (+44)' },
  { code: '+61', label: 'Australia (+61)' },
  { code: '+65', label: 'Singapore (+65)' },
  { code: '+49', label: 'Germany (+49)' },
  { code: '+966', label: 'Saudi Arabia (+966)' },
] as const;

/**
 * Future WordPress REST API endpoint configuration.
 * Keep endpoint empty while operating purely in static local-storage mode.
 */
export const WORDPRESS_LEAD_CONFIG = {
  endpointUrl: '',
  syncEnabled: false,
} as const;
