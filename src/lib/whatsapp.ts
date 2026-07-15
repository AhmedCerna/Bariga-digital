// Shared WhatsApp deep-link helpers.

const WHATSAPP_BASE = 'https://wa.me';

/**
 * Build a wa.me deep link for a phone number, optionally with a prefilled
 * message. The message is URL-encoded so callers can pass plain text.
 */
export function buildWhatsAppUrl(phoneNumber: string, message?: string): string {
  const base = `${WHATSAPP_BASE}/${phoneNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

// Reusable prefilled messages so copy stays consistent across CTAs.
export const WHATSAPP_MESSAGES = {
  quote: "Hi Bariga Digital, I'm interested in a website quote",
  website: "Hi Bariga Digital, I'm interested in a website",
  freeDraft: "Hi Ahmed, I'd love a free concept draft for my business",
  proposal: "Hi Bariga Digital, I'd like to chat about a website proposal",
  plan: (planName: string, price: string) =>
    `Hi Bariga Digital, I'd like to get started on the ${planName} Plan (${price})`,
} as const;
