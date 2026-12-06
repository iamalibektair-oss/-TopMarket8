import type { MouseEvent } from 'react';
import { KASPI_URL, Locale } from '../data/content';

export const MOBZIO_URL = KASPI_URL;

const FBCLID_STORAGE_KEY = 'topmarket8_fbclid';
const LEGACY_FBCLID_STORAGE_KEY = 'tm8_fbclid';
const UTM_STORAGE_KEY = 'topmarket8_utm_params';
const LOCALE_STORAGE_KEY = 'topmarket8_locale';

const FORWARDED_UTM_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
] as const;

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

function getSearchParamCaseInsensitive(
  params: URLSearchParams,
  targetKey: string,
): string | null {
  const normalizedTarget = targetKey.toLowerCase();
  for (const [key, value] of params.entries()) {
    if (key.toLowerCase() === normalizedTarget) {
      const trimmed = value.trim();
      if (trimmed) return trimmed;
    }
  }
  return null;
}

function readStoredUtms(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  const result: Record<string, string> = {};

  try {
    const raw = window.localStorage.getItem(UTM_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Record<string, unknown>;
      for (const key of FORWARDED_UTM_KEYS) {
        const val = parsed[key];
        if (typeof val === 'string' && val.trim()) {
          result[key] = val.trim();
        }
      }
    }

    // Fallback to direct individual keys in localStorage if set externally
    for (const key of FORWARDED_UTM_KEYS) {
      if (!result[key]) {
        const directVal = window.localStorage.getItem(key);
        if (directVal && directVal.trim()) {
          result[key] = directVal.trim();
        }
      }
    }
  } catch {
    // Ignore storage access/parse restrictions
  }

  return result;
}

export function persistTrackingParams(): void {
  if (typeof window === 'undefined') return;

  try {
    const params = new URLSearchParams(window.location.search);

    const urlFbclid = getSearchParamCaseInsensitive(params, 'fbclid');
    if (urlFbclid) {
      window.localStorage.setItem(FBCLID_STORAGE_KEY, urlFbclid);
      window.localStorage.setItem('fbclid', urlFbclid);
      window.sessionStorage.setItem(LEGACY_FBCLID_STORAGE_KEY, urlFbclid);
    }

    const storedUtms = readStoredUtms();
    let utmUpdated = false;
    for (const key of FORWARDED_UTM_KEYS) {
      const val = getSearchParamCaseInsensitive(params, key);
      if (val) {
        storedUtms[key] = val;
        window.localStorage.setItem(key, val);
        utmUpdated = true;
      }
    }
    if (utmUpdated) {
      window.localStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(storedUtms));
    }
  } catch {
    // Ignore storage/URL access restrictions
  }
}

export function getStoredFbclid(): string | null {
  if (typeof window === 'undefined') return null;

  try {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = getSearchParamCaseInsensitive(params, 'fbclid');
    if (fromUrl) {
      window.localStorage.setItem(FBCLID_STORAGE_KEY, fromUrl);
      window.localStorage.setItem('fbclid', fromUrl);
      window.sessionStorage.setItem(LEGACY_FBCLID_STORAGE_KEY, fromUrl);
      return fromUrl;
    }

    const fromLocal = window.localStorage.getItem(FBCLID_STORAGE_KEY);
    if (fromLocal && fromLocal.trim()) return fromLocal.trim();

    const fromDirectLocal = window.localStorage.getItem('fbclid');
    if (fromDirectLocal && fromDirectLocal.trim()) return fromDirectLocal.trim();

    const fromLegacySession = window.sessionStorage.getItem(LEGACY_FBCLID_STORAGE_KEY);
    if (fromLegacySession && fromLegacySession.trim()) {
      window.localStorage.setItem(FBCLID_STORAGE_KEY, fromLegacySession.trim());
      return fromLegacySession.trim();
    }
  } catch {
    // Ignore storage access restrictions
  }

  return null;
}

function getForwardedUtmParams(): Record<string, string> {
  if (typeof window === 'undefined') return {};

  const result = readStoredUtms();
  try {
    const params = new URLSearchParams(window.location.search);
    for (const key of FORWARDED_UTM_KEYS) {
      const val = getSearchParamCaseInsensitive(params, key);
      if (val) {
        result[key] = val;
      }
    }
  } catch {
    // Ignore URL parsing errors
  }
  return result;
}

function resolveLangParam(locale?: Locale): 'kz' | 'ru' {
  if (locale === 'kk') return 'kz';
  if (locale === 'ru') return 'ru';

  if (typeof window !== 'undefined') {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlLang = getSearchParamCaseInsensitive(params, 'lang')?.toLowerCase();
      if (urlLang === 'kz' || urlLang === 'kk') return 'kz';
      if (urlLang === 'ru') return 'ru';

      const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY)?.trim().toLowerCase();
      if (stored === 'kz' || stored === 'kk') return 'kz';
      if (stored === 'ru') return 'ru';
    } catch {
      // Ignore storage errors
    }

    if (document.documentElement.lang.toLowerCase() === 'kk') {
      return 'kz';
    }
  }

  return 'ru';
}

export function buildMobzioUrl(locale?: Locale): string {
  const langValue = resolveLangParam(locale);

  if (typeof window === 'undefined') {
    return `${MOBZIO_URL}?utm_source=landing&utm_medium=site&utm_content=${langValue}&lang=${langValue}`;
  }

  persistTrackingParams();

  try {
    const url = new URL(MOBZIO_URL);

    const fbclid = getStoredFbclid();
    if (fbclid) {
      url.searchParams.set('fbclid', fbclid);
    }

    const utmParams = getForwardedUtmParams();

    // Ensure non-empty default source/medium so Mobzio records landing traffic instead of direct hits
    const utmSource = utmParams.utm_source?.trim();
    const utmMedium = utmParams.utm_medium?.trim();
    utmParams.utm_source = utmSource || 'landing';
    if (!utmSource || !utmMedium) {
      utmParams.utm_medium = utmMedium || 'site';
    }

    // Include active language in utm_content when no explicit ad utm_content is present
    if (!utmParams.utm_content?.trim()) {
      utmParams.utm_content = langValue;
    }

    for (const key of FORWARDED_UTM_KEYS) {
      const val = utmParams[key]?.trim();
      if (val) {
        url.searchParams.set(key, val);
      }
    }

    url.searchParams.set('lang', langValue);

    return url.toString();
  } catch {
    return MOBZIO_URL;
  }
}

export function trackInitiateCheckout(): void {
  try {
    if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
      window.fbq('track', 'InitiateCheckout');
    }
  } catch {
    // Ignore tracking errors in restricted contexts
  }
}

export function handleMobzioClick(
  event?: MouseEvent<HTMLAnchorElement>,
  locale?: Locale,
): void {
  const targetUrl = buildMobzioUrl(locale);
  if (event?.currentTarget) {
    event.currentTarget.href = targetUrl;
  }
  trackInitiateCheckout();
}
