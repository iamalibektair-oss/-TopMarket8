import { useCallback, useEffect, useState } from 'react';
import { Locale } from '../data/content';

const LOCALE_STORAGE_KEY = 'topmarket8_locale';

function normalizeLocaleValue(value: string | null): Locale | null {
  if (!value) return null;
  const normalized = value.trim().toLowerCase();
  if (normalized === 'kz' || normalized === 'kk') return 'kk';
  if (normalized === 'ru') return 'ru';
  return null;
}

function saveLocaleToStorage(locale: Locale): void {
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale === 'kk' ? 'kz' : 'ru');
  } catch {
    // Ignore storage access restrictions
  }
}

export function detectInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'ru';

  // 1. URL query parameter (?lang=kz, ?lang=kk, ?lang=ru) — case-insensitive
  try {
    const params = new URLSearchParams(window.location.search);
    for (const [key, value] of params.entries()) {
      if (key.toLowerCase() === 'lang') {
        const fromUrl = normalizeLocaleValue(value);
        if (fromUrl) {
          saveLocaleToStorage(fromUrl);
          return fromUrl;
        }
      }
    }
  } catch {
    // Ignore URL parsing errors
  }

  // 2. Saved choice in localStorage
  try {
    const fromStorage = normalizeLocaleValue(window.localStorage.getItem(LOCALE_STORAGE_KEY));
    if (fromStorage) return fromStorage;
  } catch {
    // Ignore storage access restrictions
  }

  // 3. Browser / device language
  try {
    const candidates: string[] = [];
    if (typeof navigator.language === 'string' && navigator.language) {
      candidates.push(navigator.language);
    }
    if (Array.isArray(navigator.languages)) {
      candidates.push(...navigator.languages);
    }
    const primary = (candidates[0] ?? '').trim().toLowerCase();
    if (primary.startsWith('kk')) {
      return 'kk';
    }
  } catch {
    // Ignore navigator errors
  }

  return 'ru';
}

export function useLocale() {
  const [locale, setLocaleState] = useState<Locale>(() => detectInitialLocale());

  const setLocale = useCallback((nextLocale: Locale) => {
    setLocaleState(nextLocale);
    saveLocaleToStorage(nextLocale);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale === 'kk' ? 'kk' : 'ru';
  }, [locale]);

  return { locale, setLocale };
}
