import { t } from '@/i18n/core';
/** Turkish mobile networks: 50x/55x Türk Telekom, 53x Turkcell, 54x Vodafone. */
const NATIONAL_MOBILE = /^5\d{9}$/;

/**
 * Normalizes a Turkish mobile number to E.164 (`+905XXXXXXXXX`), or returns null when it isn't one.
 * Same rules as the backend's shared `normalizeTurkishMobile()` (the Turkey-launch counterpart of
 * #152's Egyptian rules), which has the source case table; `phone.test.ts` copies it so the app
 * and the API agree on every input.
 */
export function normalizeTurkishMobile(input: unknown): string | null {
  if (typeof input !== 'string') return null;
  const compact = input.trim().replace(/[\s\-.()]/g, '');
  if (!/^\+?\d+$/.test(compact)) return null;

  let national: string;
  if (compact.startsWith('+90')) national = compact.slice(3);
  else if (compact.startsWith('0090')) national = compact.slice(4);
  else if (compact.startsWith('+')) return null;
  else if (compact.startsWith('90') && compact.length >= 12) national = compact.slice(2);
  else if (compact.startsWith('0')) national = compact.slice(1);
  else return null;

  if (national.startsWith('0')) national = national.slice(1);
  return NATIONAL_MOBILE.test(national) ? `+90${national}` : null;
}

/** The backend's 400 message for an invalid phone, so both say the same thing. */
export const TURKISH_MOBILE_MESSAGE =
  'Enter a Turkish mobile number, e.g. 05321234567 or +90 532 123 45 67 (Turkcell 53x, Vodafone 54x, Türk Telekom 50x/55x).';

export const PHONE_HINT = 'Turkish mobile, e.g. 0532 123 45 67';

/** Validation for an optional phone field: empty is fine, anything else must be a Turkish mobile. */
export function phoneError(value: string): string | undefined {
  if (!value.trim()) return undefined;
  return normalizeTurkishMobile(value) ? undefined : t(TURKISH_MOBILE_MESSAGE);
}

/** "+90 532 123 45 67" for display; anything else is shown as stored. */
export function formatPhone(e164: string | null | undefined): string {
  if (!e164) return '';
  const match = /^\+90(5\d{2})(\d{3})(\d{2})(\d{2})$/.exec(e164);
  return match ? `+90 ${match[1]} ${match[2]} ${match[3]} ${match[4]}` : e164;
}
