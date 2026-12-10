export type AiEngineSource =
  | 'chatgpt'
  | 'perplexity'
  | 'claude'
  | 'gemini'
  | 'copilot'
  | 'mistral'
  | 'phind'
  | 'you'
  | 'meta_ai'
  | 'google_ai_overview'
  | 'organic_or_direct';

export interface AiAttribution {
  source: AiEngineSource;
  isAiReferral: boolean;
  referrerHost: string;
  utmSource: string;
  hasTextFragment: boolean;
  landingPath: string;
  capturedAt: string;
}

const STORAGE_KEY = 'nk_ai_attribution_v1';
const LANDING_FIRED_KEY = 'nk_ai_landing_fired_v1';

const AI_DOMAIN_RULES: Array<{ source: AiEngineSource; patterns: RegExp[] }> = [
  { source: 'chatgpt', patterns: [/chatgpt\.com$/i, /chat\.openai\.com$/i, /^chatgpt/i, /^oai$/i] },
  { source: 'perplexity', patterns: [/perplexity\.ai$/i, /^perplexity/i] },
  { source: 'claude', patterns: [/claude\.ai$/i, /anthropic\.com$/i, /^claude/i] },
  { source: 'gemini', patterns: [/gemini\.google\.com$/i, /bard\.google\.com$/i, /^gemini/i] },
  { source: 'copilot', patterns: [/copilot\.microsoft\.com$/i, /bing\.com\/chat/i, /^copilot/i] },
  { source: 'mistral', patterns: [/chat\.mistral\.ai$/i, /mistral\.ai$/i, /^mistral/i] },
  { source: 'phind', patterns: [/phind\.com$/i, /^phind/i] },
  { source: 'you', patterns: [/(^|\.)you\.com$/i] },
  { source: 'meta_ai', patterns: [/meta\.ai$/i] },
];

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function detectTextFragment(rawUrl?: string): boolean {
  if (typeof window === 'undefined') return false;
  const candidate = rawUrl || window.location.href || '';
  if (candidate.includes(':~:text=')) return true;
  try {
    const navEntries = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
    if (navEntries && navEntries.length > 0 && navEntries[0].name?.includes(':~:text=')) {
      return true;
    }
  } catch {
    // Performance API restricted
  }
  return false;
}

export function resolveAiAttribution(): AiAttribution {
  if (typeof window === 'undefined') {
    return {
      source: 'organic_or_direct',
      isAiReferral: false,
      referrerHost: '',
      utmSource: '',
      hasTextFragment: false,
      landingPath: '/',
      capturedAt: '',
    };
  }

  let referrerHost = '';
  try {
    if (document.referrer) {
      referrerHost = new URL(document.referrer).hostname.toLowerCase();
    }
  } catch {
    referrerHost = '';
  }

  const params = new URLSearchParams(window.location.search);
  const utmSource = (params.get('utm_source') || '').trim().toLowerCase();
  const hasTextFragment = detectTextFragment(window.location.href);
  const landingPath = window.location.pathname || '/';

  let matchedSource: AiEngineSource = 'organic_or_direct';

  for (const rule of AI_DOMAIN_RULES) {
    if (
      rule.patterns.some(
        (re) => (utmSource && re.test(utmSource)) || (referrerHost && re.test(referrerHost))
      )
    ) {
      matchedSource = rule.source;
      break;
    }
  }

  // Google AI Overview / AI Mode highlight clicks often carry Google referrer + Scroll-To-Text fragment
  if (
    matchedSource === 'organic_or_direct' &&
    hasTextFragment &&
    /(^|\.)google\./i.test(referrerHost)
  ) {
    matchedSource = 'google_ai_overview';
  }

  const fresh: AiAttribution = {
    source: matchedSource,
    isAiReferral: matchedSource !== 'organic_or_direct',
    referrerHost,
    utmSource,
    hasTextFragment,
    landingPath,
    capturedAt: new Date().toISOString(),
  };

  try {
    const savedRaw = window.sessionStorage.getItem(STORAGE_KEY);
    if (savedRaw) {
      const saved = JSON.parse(savedRaw) as AiAttribution;
      // Preserve first-touch AI referral across multi-page sessions
      if (saved.isAiReferral && !fresh.isAiReferral) {
        return saved;
      }
      if (!fresh.isAiReferral) {
        return saved;
      }
    }
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
  } catch {
    // sessionStorage unavailable
  }

  return fresh;
}

export function getStoredAiAttribution(): AiAttribution {
  if (typeof window === 'undefined') {
    return {
      source: 'organic_or_direct',
      isAiReferral: false,
      referrerHost: '',
      utmSource: '',
      hasTextFragment: false,
      landingPath: '/',
      capturedAt: '',
    };
  }
  try {
    const savedRaw = window.sessionStorage.getItem(STORAGE_KEY);
    if (savedRaw) return JSON.parse(savedRaw) as AiAttribution;
  } catch {
    // ignore
  }
  return resolveAiAttribution();
}

export function shouldFireAiLandingEvent(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    if (window.sessionStorage.getItem(LANDING_FIRED_KEY) === '1') return false;
    window.sessionStorage.setItem(LANDING_FIRED_KEY, '1');
    return true;
  } catch {
    return false;
  }
}

export function trackAiEvent(
  eventName: string,
  params: Record<string, string | number | boolean | undefined> = {}
) {
  if (typeof window === 'undefined') return;
  const attribution = getStoredAiAttribution();
  const cleanPayload: Record<string, string | number | boolean> = {
    ai_source: attribution.source,
    is_ai_visitor: attribution.isAiReferral,
    has_text_fragment: attribution.hasTextFragment,
    page_path: window.location.pathname || '/',
  };

  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined) cleanPayload[k] = v;
  }

  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, cleanPayload);
    }
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event: eventName, ...cleanPayload });
    }
  } catch {
    // telemetry should never block user flows
  }
}
