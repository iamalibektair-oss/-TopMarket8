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
  'utm_id',
] as const;

type ForwardedUtmKey = (typeof FORWARDED_UTM_KEYS)[number];
type UtmMap = Partial<Record<ForwardedUtmKey, string>>;

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

function getSearchParamCaseInsensitive(
  params: URLSearchParams,
  targetKey: string,
): string | null {
  const lowerTarget = targetKey.toLowerCase();
  for (const [key, value] of params.entries()) {
    if (key.toLowerCase() === lowerTarget) {
      const trimmed = value.trim();
      if (trimmed) return trimmed;
    }
  }
  return null;
}

function readStorage(key: string): string | null {
  if (typeof window === 'undefined') return null;

  try {
    const localVal = window.localStorage.getItem(key)?.trim();
    if (localVal) return localVal;
  } catch {
    // Ignore localStorage restrictions
  }

  try {
    const sessionVal = window.sessionStorage.getItem(key)?.trim();
    if (sessionVal) return sessionVal;
  } catch {
    // Ignore sessionStorage restrictions
  }

  return null;
}

function writeStorage(key: string, value: string): void {
  if (typeof window === 'undefined') return;
  const cleaned = value.trim();
  if (!cleaned) return;

  try {
    window.localStorage.setItem(key, cleaned);
  } catch {
    // Ignore localStorage restrictions
  }

  try {
    window.sessionStorage.setItem(key, cleaned);
  } catch {
    // Ignore sessionStorage restrictions
  }
}

function getFbclidFromFbcCookie(): string | null {
  if (typeof document === 'undefined' || !document.cookie) return null;

  const match = document.cookie.match(/(?:^|;\s*)_fbc=([^;]+)/);
  if (!match?.[1]) return null;

  // Формат _fbc в Meta: fb.1.<timestamp>.<fbclid>
  const parts = decodeURIComponent(match[1]).split('.');
  const fbclidPart = parts.slice(3).join('.').trim();
  return fbclidPart || null;
}

export function getStoredFbclid(): string | null {
  if (typeof window !== 'undefined') {
    try {
      const params = new URLSearchParams(window.location.search);
      const fromUrl = getSearchParamCaseInsensitive(params, 'fbclid');
      if (fromUrl) {
        writeStorage(FBCLID_STORAGE_KEY, fromUrl);
        writeStorage(LEGACY_FBCLID_STORAGE_KEY, fromUrl);
        return fromUrl;
      }
    } catch {
      // Ignore URL parsing errors
    }
  }

  const stored =
    readStorage(FBCLID_STORAGE_KEY) || readStorage(LEGACY_FBCLID_STORAGE_KEY);
  if (stored) return stored;

  const fromCookie = getFbclidFromFbcCookie();
  if (fromCookie) {
    writeStorage(FBCLID_STORAGE_KEY, fromCookie);
    return fromCookie;
  }

  return null;
}

function readStoredUtmParams(): UtmMap {
  const raw = readStorage(UTM_STORAGE_KEY);
  if (!raw) return {};

  try {
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const result: UtmMap = {};
    for (const key of FORWARDED_UTM_KEYS) {
      const val = parsed?.[key];
      if (typeof val === 'string' && val.trim()) {
        result[key] = val.trim();
      }
    }
    return result;
  } catch {
    return {};
  }
}

export function persistTrackingParams(): void {
  if (typeof window === 'undefined') return;

  getStoredFbclid();

  const merged: UtmMap = readStoredUtmParams();

  try {
    const params = new URLSearchParams(window.location.search);
    for (const key of FORWARDED_UTM_KEYS) {
      const val = getSearchParamCaseInsensitive(params, key);
      if (val) {
        merged[key] = val;
      }
    }
  } catch {
    // Ignore URL parsing errors
  }

  if (Object.keys(merged).length > 0) {
    writeStorage(UTM_STORAGE_KEY, JSON.stringify(merged));
  }
}

export function getForwardedUtmParams(): UtmMap {
  persistTrackingParams();
  return readStoredUtmParams();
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

      const stored = readStorage(LOCALE_STORAGE_KEY)?.toLowerCase();
      if (stored === 'kz' || stored === 'kk') return 'kz';
      if (stored === 'ru') return 'ru';
    } catch {
      // Ignore storage/URL errors
    }

    if (document.documentElement.lang?.toLowerCase() === 'kk') {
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

    const utmParams: UtmMap = { ...getForwardedUtmParams() };

    const utmSource = utmParams.utm_source?.trim();
    const utmMedium = utmParams.utm_medium?.trim();

    utmParams.utm_source = utmSource || 'landing';
    utmParams.utm_medium = utmMedium || 'site';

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

export function trackInitiateCheckout(locale?: Locale): void {
  try {
    if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
      const utmParams = getForwardedUtmParams();
      const langValue = resolveLangParam(locale);
      const eventId = `ic_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

      window.fbq(
        'track',
        'InitiateCheckout',
        {
          content_category: 'kaspi_deeplink',
          content_name: utmParams.utm_campaign || 'topmarket8_landing',
          currency: 'KZT',
          lang: langValue,
        },
        { eventID: eventId },
      );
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

  trackInitiateCheckout(locale);

  if (
    event &&
    !event.defaultPrevented &&
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey &&
    event.currentTarget.target !== '_blank'
  ) {
    event.preventDefault();
    window.setTimeout(() => {
      window.location.assign(targetUrl);
    }, 120);
  }
}
