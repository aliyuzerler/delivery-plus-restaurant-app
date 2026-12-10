import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

import { getLocale, setCurrentLocale, type Locale } from './core';

const STORAGE_KEY = 'delivery-plus.locale';

/**
 * Switches the language (#151) and remembers it. Both Turkish and English are left-to-right, so
 * unlike the Arabic original there is no layout flip and never a restart to ask for; the web
 * branch still syncs `dir`/`lang` so the document stays honest. Resolves to whether a restart is
 * needed for the direction to change (always false).
 */
export async function setLocale(locale: Locale): Promise<boolean> {
  setCurrentLocale(locale);
  await saveLocale(locale);
  return applyDirection(locale);
}

/** Restores the saved language at startup (the root layout calls it once). */
export async function loadSavedLocale(): Promise<Locale> {
  const saved = await readSaved();
  if (saved) setCurrentLocale(saved);
  applyDirection(getLocale());
  return getLocale();
}

function applyDirection(locale: Locale): boolean {
  if (Platform.OS === 'web' && typeof document !== 'undefined') {
    document.documentElement.dir = 'ltr';
    document.documentElement.lang = locale;
  }
  return false;
}

async function readSaved(): Promise<Locale | null> {
  try {
    const value = Platform.OS === 'web' ? globalThis.localStorage?.getItem(STORAGE_KEY) : await SecureStore.getItemAsync(STORAGE_KEY);
    return value === 'tr' || value === 'en' ? value : null;
  } catch {
    return null;
  }
}

async function saveLocale(locale: Locale): Promise<void> {
  try {
    if (Platform.OS === 'web') globalThis.localStorage?.setItem(STORAGE_KEY, locale);
    else await SecureStore.setItemAsync(STORAGE_KEY, locale);
  } catch {
    // Not remembered (private mode, storage blocked): the app still switches for this session.
  }
}
