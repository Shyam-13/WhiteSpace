import { WHATSAPP_CONFIG, WORDPRESS_LEAD_CONFIG } from '../config/chatbotConfig';

export interface ChatLeadMessage {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
  timestamp: string;
  category?: string;
}

export interface StudioLeadRecord {
  leadId: string;
  fullName: string;
  firstName: string;
  mobileNumber: string;
  email: string;
  consentAccepted: boolean;
  consentTimestamp: string;
  registeredAt: string;
  messages: ChatLeadMessage[];
  visitorEnquiries: string[];
  latestEnquiry: string;
  source: 'website-chatbot';
}

const SESSION_KEY = 'ws_chatbot_active_lead_v1';
const LOCAL_ARCHIVE_KEY = 'ws_chatbot_leads_local_v1';

export interface LeadValidationInput {
  fullName: string;
  countryCode: string;
  mobileNumber: string;
  email: string;
  consentAccepted: boolean;
}

export interface LeadValidationResult {
  valid: boolean;
  errors: Partial<Record<'fullName' | 'mobileNumber' | 'email' | 'consentAccepted', string>>;
  normalized?: {
    fullName: string;
    firstName: string;
    mobileNumber: string;
    email: string;
  };
}

export function validateLeadRegistration(input: LeadValidationInput): LeadValidationResult {
  const errors: LeadValidationResult['errors'] = {};

  const cleanName = input.fullName.trim().replace(/\s+/g, ' ');
  const nameLetters = cleanName.replace(/[^a-zA-Z\u00C0-\u024F\u0900-\u0D7F]/g, '');
  if (!cleanName) {
    errors.fullName = 'Please enter your full name.';
  } else if (nameLetters.length < 2) {
    errors.fullName = 'Full name must contain at least 2 letters.';
  }

  let cleanCode = input.countryCode.trim();
  let rawMobile = input.mobileNumber.trim();
  if (rawMobile.startsWith('+')) {
    const match = rawMobile.match(/^(\+\d{1,4})[\s-]*(.*)$/);
    if (match) {
      cleanCode = match[1];
      rawMobile = match[2];
    }
  }
  const digits = rawMobile.replace(/[^\d]/g, '');

  if (!digits) {
    errors.mobileNumber = 'Please enter your mobile number.';
  } else if (!/^\+\d{1,4}$/.test(cleanCode)) {
    errors.mobileNumber = 'Select a valid country code (e.g., +91).';
  } else if (digits.length < 7 || digits.length > 14 || /^0+$/.test(digits) || /^(\d)\1{6,}$/.test(digits)) {
    errors.mobileNumber = 'Enter a valid 7 to 14 digit mobile number.';
  }

  const cleanEmail = input.email.trim().toLowerCase();
  if (!cleanEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!input.consentAccepted) {
    errors.consentAccepted = 'Please agree to the Privacy Policy to proceed.';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    normalized: {
      fullName: cleanName,
      firstName: extractFirstName(cleanName),
      mobileNumber: `${cleanCode} ${digits}`,
      email: cleanEmail,
    },
  };
}

export function extractFirstName(fullName: string): string {
  const cleaned = fullName.trim().replace(/\s+/g, ' ');
  return cleaned.split(' ')[0] || cleaned;
}

export function createLeadId(): string {
  return `ws-lead-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

/**
 * Saves the active visitor lead inside sessionStorage (so the visitor is not asked
 * for details again during the same browser session) and appends/updates the record
 * in a local browser array. Note: localStorage is only local browser persistence
 * and not a central CRM or server database.
 */
export function saveActiveSessionLead(lead: StudioLeadRecord): void {
  try {
    window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(lead));

    const existingRaw = window.localStorage.getItem(LOCAL_ARCHIVE_KEY);
    const list: StudioLeadRecord[] = existingRaw ? JSON.parse(existingRaw) : [];
    const idx = list.findIndex((item) => item.leadId === lead.leadId);
    if (idx >= 0) {
      list[idx] = lead;
    } else {
      list.unshift(lead);
    }
    // Keep a bounded local history (last 25 entries) without unbounded growth
    window.localStorage.setItem(LOCAL_ARCHIVE_KEY, JSON.stringify(list.slice(0, 25)));
  } catch {
    // Storage quota or privacy mode fallback — keep runtime state gracefully
  }
}

export function loadActiveSessionLead(): StudioLeadRecord | null {
  try {
    const raw = window.sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StudioLeadRecord;
    if (!parsed?.fullName || !parsed?.mobileNumber || !parsed?.email || !parsed?.consentAccepted) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function clearActiveSessionLead(): void {
  try {
    window.sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // Ignore storage access errors
  }
}

/**
 * Builds the sanitized, URL-encoded WhatsApp wa.me link using the single
 * configurable business WhatsApp constant in src/config/chatbotConfig.ts.
 */
export function buildWhatsAppEnquiryUrl(
  lead: Pick<StudioLeadRecord, 'fullName' | 'mobileNumber' | 'email'>,
  optionalEnquiry?: string
): string {
  const cleanDigits = WHATSAPP_CONFIG.businessNumber.replace(/[^\dA-Za-z]/g, '');
  const enquiryLine = optionalEnquiry?.trim()
    ? optionalEnquiry.trim()
    : 'I would like to discuss a project inquiry with WHITE SPACE.';

  const message = [
    'Hello WHITE SPACE Team,',
    '',
    'I visited your website and would like to know more about your services.',
    '',
    `Name: ${lead.fullName}`,
    `Mobile: ${lead.mobileNumber}`,
    `Email: ${lead.email}`,
    '',
    `My enquiry: ${enquiryLine}`,
  ].join('\n');

  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
}

export function isWhatsAppNumberPlaceholder(): boolean {
  return (
    !WHATSAPP_CONFIG.businessNumber ||
    WHATSAPP_CONFIG.businessNumber === WHATSAPP_CONFIG.placeholderToken ||
    !/^\d{8,15}$/.test(WHATSAPP_CONFIG.businessNumber)
  );
}

/**
 * Future WordPress REST API integration hook.
 * When a WordPress endpoint (e.g. /wp-json/whitespace/v1/leads) is enabled later,
 * callers can post StudioLeadRecord JSON with visitor consent without changing UI code.
 */
export async function syncLeadToWordPressBackend(
  _lead: StudioLeadRecord
): Promise<{ synced: boolean; mode: 'local-only' | 'wordpress-rest' }> {
  if (!WORDPRESS_LEAD_CONFIG.syncEnabled || !WORDPRESS_LEAD_CONFIG.endpointUrl) {
    return { synced: false, mode: 'local-only' };
  }

  const response = await fetch(WORDPRESS_LEAD_CONFIG.endpointUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(_lead),
  });

  if (!response.ok) {
    throw new Error(`WordPress lead sync failed with HTTP ${response.status}`);
  }

  return { synced: true, mode: 'wordpress-rest' };
}
