'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import {
  resolveAiAttribution,
  shouldFireAiLandingEvent,
  trackAiEvent,
} from '@/lib/aiAnalytics';

export default function AiSearchAnalytics() {
  const pathname = usePathname();

  useEffect(() => {
    const attribution = resolveAiAttribution();

    try {
      if (typeof window.gtag === 'function') {
        window.gtag('set', 'user_properties', {
          ai_acquisition_source: attribution.source,
          is_ai_visitor: attribution.isAiReferral ? 'true' : 'false',
        });
      }
    } catch {
      // ignore if gtag blocked
    }

    if (attribution.isAiReferral && shouldFireAiLandingEvent()) {
      trackAiEvent('ai_search_landing', {
        referrer_host: attribution.referrerHost || attribution.utmSource || 'fragment',
        landing_page: pathname || attribution.landingPath,
      });
    }
  }, [pathname]);

  useEffect(() => {
    const handleDelegatedClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;

      const anchor = target.closest('a') as HTMLAnchorElement | null;
      if (anchor) {
        const href = anchor.getAttribute('href') || '';
        if (href.startsWith('tel:')) {
          trackAiEvent('phone_call_click', {
            cta_id: anchor.id || 'inline_phone',
            link_url: href,
          });
          return;
        }
        if (href.includes('wa.me/')) {
          trackAiEvent('whatsapp_click', {
            cta_id: anchor.id || 'inline_whatsapp',
            link_url: 'https://wa.me/nkcab',
          });
          return;
        }
        if (href.startsWith('#') && href.length > 1) {
          const tocNav = anchor.closest('nav[aria-label="In this guide"]');
          if (tocNav) {
            trackAiEvent('guide_toc_click', {
              section_id: href.slice(1),
            });
          }
          return;
        }
      }

      const faqBtn = target.closest('button[aria-controls]') as HTMLButtonElement | null;
      if (faqBtn && faqBtn.getAttribute('aria-expanded') === 'false') {
        const headingText = (faqBtn.textContent || '').trim().slice(0, 100);
        trackAiEvent('faq_expand', {
          question_preview: headingText,
        });
      }
    };

    document.addEventListener('click', handleDelegatedClick, { passive: true });
    return () => document.removeEventListener('click', handleDelegatedClick);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof PerformanceObserver === 'undefined') return;

    let lcpValue = 0;
    let clsValue = 0;
    let inpValue = 0;
    let flushed = false;
    const observers: PerformanceObserver[] = [];

    try {
      const lcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const last = entries[entries.length - 1];
        if (last) lcpValue = Math.round(last.startTime);
      });
      lcpObserver.observe({ type: 'largest-contentful-paint', buffered: true });
      observers.push(lcpObserver);
    } catch {
      // LCP unsupported
    }

    try {
      const clsObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries() as Array<PerformanceEntry & { hadRecentInput?: boolean; value?: number }>) {
          if (!entry.hadRecentInput && typeof entry.value === 'number') {
            clsValue += entry.value;
          }
        }
      });
      clsObserver.observe({ type: 'layout-shift', buffered: true });
      observers.push(clsObserver);
    } catch {
      // CLS unsupported
    }

    try {
      const inpObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.duration > inpValue) {
            inpValue = Math.round(entry.duration);
          }
        }
      });
      inpObserver.observe({ type: 'event', buffered: true });
      observers.push(inpObserver);
    } catch {
      // Event Timing / INP unsupported
    }

    const flushVitals = () => {
      if (flushed) return;
      flushed = true;

      if (lcpValue > 0) {
        trackAiEvent('web_vital', {
          metric_name: 'LCP',
          metric_value: lcpValue,
          metric_rating: lcpValue <= 2500 ? 'good' : lcpValue <= 4000 ? 'needs-improvement' : 'poor',
        });
      }
      const roundedCls = Math.round(clsValue * 1000) / 1000;
      trackAiEvent('web_vital', {
        metric_name: 'CLS',
        metric_value: roundedCls,
        metric_rating: roundedCls <= 0.1 ? 'good' : roundedCls <= 0.25 ? 'needs-improvement' : 'poor',
      });
      if (inpValue > 0) {
        trackAiEvent('web_vital', {
          metric_name: 'INP',
          metric_value: inpValue,
          metric_rating: inpValue <= 200 ? 'good' : inpValue <= 500 ? 'needs-improvement' : 'poor',
        });
      }
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'hidden') flushVitals();
    };

    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('pagehide', flushVitals);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('pagehide', flushVitals);
      for (const obs of observers) obs.disconnect();
    };
  }, []);

  return null;
}
