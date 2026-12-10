import { useSyncExternalStore } from 'react';

/**
 * Turkish and English (#151, Turkey launch), shared by the three apps. Strings are written in
 * English and looked up as keys: `t('Place order')`. Turkish lives in each app's `src/i18n/tr.ts`
 * (plus the kit's own strings in `kit-tr.ts`); anything missing falls back to the English text.
 * `{name}` placeholders are filled from `params`. A unit test keeps every `t('…')` in the code
 * covered by a Turkish entry.
 *
 * Pure on purpose (no React Native, no storage): utils can translate in node tests. Saving the
 * choice and the layout direction live in `device.ts`.
 */
export type Locale = 'tr' | 'en';
export const LOCALES: readonly Locale[] = ['tr', 'en'];
export const LOCALE_NAMES: Record<Locale, string> = { tr: 'Türkçe', en: 'English' };

export type TranslationParams = Record<string, string | number>;

const turkish: Record<string, string> = {};
const turkishPlurals: Record<string, TurkishPluralForms> = {};
let current: Locale = initialLocale();
const listeners = new Set<() => void>();

/**
 * Turkish counted nouns need two forms (CLDR): `one` (exactly 1) and `other` (everything else —
 * Turkish keeps the noun singular after any number: "1 ürün", "3 ürün"). Each may use `{count}`.
 */
export type TurkishPluralForms = Record<TurkishPluralCategory, string>;
export type TurkishPluralCategory = 'one' | 'other';
export const TURKISH_PLURAL_CATEGORIES: readonly TurkishPluralCategory[] = ['one', 'other'];

/** The Turkish plural form for a count: `one` for exactly 1, `other` otherwise. */
export function turkishPluralCategory(count: number): TurkishPluralCategory {
  return Math.abs(count) === 1 ? 'one' : 'other';
}

/** Registers Turkish counted nouns, keyed by the English plural text given to `tn` (#27). */
export function addTurkishPlurals(dictionary: Readonly<Record<string, TurkishPluralForms>>): void {
  Object.assign(turkishPlurals, dictionary);
}

/** Registers Turkish translations (English text → Turkish). Later registrations win. */
export function addTurkish(dictionary: Readonly<Record<string, string>>): void {
  Object.assign(turkish, dictionary);
}

/**
 * The starting language: `EXPO_PUBLIC_DEFAULT_LOCALE` when set (E2E builds and tests pin English),
 * otherwise Turkish for a Turkish (or any non-English) device and English only for an English
 * device: Delivery Plus serves Türkiye.
 */
export function initialLocale(configured = process.env.EXPO_PUBLIC_DEFAULT_LOCALE, device = deviceLanguage()): Locale {
  if (configured === 'tr' || configured === 'en') return configured;
  return device.toLowerCase().startsWith('en') ? 'en' : 'tr';
}

function deviceLanguage(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().locale ?? '';
  } catch {
    return '';
  }
}

/** `{name}` placeholders filled from params; unknown ones are left as written. */
export function interpolate(template: string, params?: TranslationParams): string {
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (match, name: string) => (name in params ? String(params[name]) : match));
}

/** The text in the current language. */
export function t(text: string, params?: TranslationParams): string {
  return interpolate(current === 'tr' ? (turkish[text] ?? text) : text, params);
}

/**
 * A counted noun (#27): `tn(count, '{count} order', '{count} orders')`. Never build one from pieces
 * such as `count === 1 ? 'order' : 'orders'`: the coverage test refuses that pattern. English uses
 * `one` for exactly 1 and `other` otherwise; Turkish uses the form for the count from
 * `addTurkishPlurals`, keyed by the English `other`. `{count}` is the count unless `params` gives
 * another value (for example the number formatted for the locale).
 */
export function tn(count: number, one: string, other: string, params?: TranslationParams): string {
  const values = { count, ...params };
  const forms = current === 'tr' ? turkishPlurals[other] : undefined;
  if (forms) return interpolate(forms[turkishPluralCategory(count)], values);
  return interpolate(Math.abs(count) === 1 ? one : other, values);
}

/** For tests and tooling: the Turkish forms registered for an English plural text. */
export function turkishPluralsFor(other: string): TurkishPluralForms | undefined {
  return turkishPlurals[other];
}

/** For tests and tooling: the Turkish for an English text, or undefined when missing. */
export function turkishFor(text: string): string | undefined {
  return turkish[text];
}

export function getLocale(): Locale {
  return current;
}

/** Changes the language in memory and re-renders subscribers; `setLocale` in device.ts also saves it. */
export function setCurrentLocale(locale: Locale): void {
  if (locale === current) return;
  current = locale;
  listeners.forEach((listener) => listener());
}

/** Both locales are left-to-right; kept so callers and tests do not special-case it. */
export function isRTL(locale: Locale = current): boolean {
  return false;
}

/** BCP 47 tag for Intl formatting (dates, numbers). */
export function intlLocale(locale: Locale = current): string {
  return locale === 'tr' ? 'tr-TR' : 'en-US';
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Re-renders the caller when the language changes. */
export function useLocale(): Locale {
  return useSyncExternalStore(subscribe, getLocale, getLocale);
}
