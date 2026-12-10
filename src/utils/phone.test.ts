import { describe, expect, it } from 'vitest';

import { TURKISH_MOBILE_MESSAGE, formatPhone, normalizeTurkishMobile, phoneError } from './phone';

/**
 * Copied from the backend's shared `TURKISH_MOBILE_CASES` (shared/src/utils/turkish-mobile.spec.ts,
 * the Turkey-launch counterpart of #152): keep the two tables identical so the app and the API
 * accept and reject the same inputs.
 */
const TURKISH_MOBILE_CASES: [input: string, expected: string | null][] = [
  // Accepted forms of the same number, all stored identically.
  ['05321234567', '+905321234567'],
  ['+90 532 123 4567', '+905321234567'],
  ['+905321234567', '+905321234567'],
  ['0090-532-123-4567', '+905321234567'],
  ['905321234567', '+905321234567'],
  ['+90 05321234567', '+905321234567'],
  [' 0532 1234 567 ', '+905321234567'],
  ['(0532) 123-4567', '+905321234567'],
  // Every mobile network group.
  ['05012345678', '+905012345678'], // Türk Telekom 50x
  ['05512345678', '+905512345678'], // Türk Telekom 55x
  ['05441234567', '+905441234567'], // Vodafone 54x
  // Rejected.
  ['0412345678', null], // starts with 4, not a mobile
  ['0212 123 4567', null], // Istanbul landline
  ['0501', null], // too short
  ['053212345678', null], // too long
  ['+1 555 010 2030', null], // another country
  ['+20 109 278 4342', null], // Egypt, not Turkey
  ['5321234567', null], // no country code and no leading 0
  ['0532I234567', null], // letter I instead of one
  ['', null],
];

describe('normalizeTurkishMobile', () => {
  it.each(TURKISH_MOBILE_CASES)('%j → %j', (input, expected) => {
    expect(normalizeTurkishMobile(input)).toBe(expected);
  });
});

describe('phoneError', () => {
  it('allows an empty optional field and valid numbers', () => {
    expect(phoneError('')).toBeUndefined();
    expect(phoneError('  ')).toBeUndefined();
    expect(phoneError('0090-532-123-4567')).toBeUndefined();
  });

  it("uses the backend's message for anything else", () => {
    expect(phoneError('0212 123 4567')).toBe(TURKISH_MOBILE_MESSAGE);
  });
});

describe('formatPhone', () => {
  it('groups a stored E.164 mobile for reading', () => {
    expect(formatPhone('+905321234567')).toBe('+90 532 123 45 67');
  });

  it('shows anything else as stored, and nothing for no phone', () => {
    expect(formatPhone('+1 555 010 2030')).toBe('+1 555 010 2030');
    expect(formatPhone(null)).toBe('');
  });
});
