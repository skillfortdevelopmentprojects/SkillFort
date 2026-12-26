import { SITE } from '../data/site';

export type EnquiryResult = 'sent' | 'email-app';

/**
 * Posts to VITE_ENQUIRY_ENDPOINT when one is configured. Otherwise it opens the
 * visitor's email app with the message ready to send, so no enquiry is lost silently.
 */
export async function submitEnquiry(subject: string, fields: Record<string, string>): Promise<EnquiryResult> {
  const filled = Object.entries(fields).filter(([, value]) => value.trim());
  const endpoint = import.meta.env.VITE_ENQUIRY_ENDPOINT;

  if (endpoint) {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ subject, ...Object.fromEntries(filled) }),
    });
    if (!response.ok) throw new Error(`Enquiry failed with status ${response.status}`);
    return 'sent';
  }

  const body = filled.map(([label, value]) => `${label}: ${value}`).join('\n');
  window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return 'email-app';
}
