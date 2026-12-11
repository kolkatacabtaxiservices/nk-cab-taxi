'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Clock, Route as RouteIcon, Search, X } from 'lucide-react';
import type { BookingPrefillDetail } from '@/components/BookingForm';
import { trackAiEvent } from '@/lib/aiAnalytics';
import { formatDuration } from '@/lib/data';

export interface RouteFinderItem {
  slug: string;
  fromName: string;
  toName: string;
  distance: number;
  duration: string;
  via?: string[];
}

interface IntentRouteFinderProps {
  routes: RouteFinderItem[];
  title?: string;
}

function getRouteHref(slug: string): string {
  if (slug === 'kolkata-to-jamshedpur') return '/kolkata-to-jamshedpur-cab';
  if (slug === 'jamshedpur-to-kolkata') return '/jamshedpur-to-kolkata-cab';
  return `/routes/${slug}`;
}

function parseMinutes(duration: string): number {
  const hrs = duration.match(/(\d+(?:\.\d+)?)\s*hr/i);
  const mins = duration.match(/(\d+)\s*min/i);
  if (hrs || mins) {
    return (hrs ? parseFloat(hrs[1]) * 60 : 0) + (mins ? parseInt(mins[1], 10) : 0);
  }
  const rangeMatch = duration.match(/(\d+(?:\.\d+)?)\s*-\s*(\d+(?:\.\d+)?)/);
  if (rangeMatch) {
    return Math.round(((parseFloat(rangeMatch[1]) + parseFloat(rangeMatch[2])) / 2) * 60);
  }
  const singleNum = duration.match(/(\d+(?:\.\d+)?)/);
  return singleNum ? parseFloat(singleNum[1]) * 60 : 0;
}

const ORIGIN_HUBS = ['All', 'Kolkata', 'Ranchi', 'Jamshedpur', 'Bhubaneswar', 'Patna'] as const;
const DURATION_BUCKETS = [
  { id: 'all', label: 'All Trips' },
  { id: 'short', label: 'Quick (< 4 hrs)' },
  { id: 'medium', label: 'Half-Day (4–8 hrs)' },
  { id: 'long', label: 'Long (8+ hrs)' },
] as const;

export default function IntentRouteFinder({
  routes,
  title = 'Find your exact route or city corridor',
}: IntentRouteFinderProps) {
  const [query, setQuery] = useState('');
  const [originFilter, setOriginFilter] = useState<string>('All');
  const [durationFilter, setDurationFilter] = useState<(typeof DURATION_BUCKETS)[number]['id']>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return routes.filter((r) => {
      if (originFilter !== 'All' && r.fromName.toLowerCase() !== originFilter.toLowerCase()) {
        return false;
      }
      if (durationFilter !== 'all') {
        const mins = parseMinutes(r.duration);
        if (durationFilter === 'short' && mins >= 240) return false;
        if (durationFilter === 'medium' && (mins < 240 || mins > 480)) return false;
        if (durationFilter === 'long' && mins <= 480) return false;
      }
      if (!q) return true;
      const haystack = `${r.fromName} ${r.toName} ${(r.via || []).join(' ')}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [routes, query, originFilter, durationFilter]);

  const requestCustomCorridor = () => {
    const cleanQ = query.trim();
    trackAiEvent('sxo_route_custom_request', {
      search_query: cleanQ || originFilter,
    });
    const detail: BookingPrefillDetail = {
      tripType: 'one-way',
      from: originFilter !== 'All' ? originFilter : undefined,
      to: cleanQ || undefined,
      scroll: true,
    };
    window.dispatchEvent(new CustomEvent<BookingPrefillDetail>('nk:prefill-booking', { detail }));
  };

  const visibleRoutes = filtered.slice(0, 12);

  return (
    <div className="nk-ticket p-5 sm:p-6 bg-white" style={{ borderTop: '3px solid #9f1239' }}>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="nk-eyebrow">Instant Route Finder</span>
        <span className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/75">
          {filtered.length} matching corridor{filtered.length === 1 ? '' : 's'}
        </span>
      </div>

      <h2 className="nk-display text-xl md:text-2xl text-[#101c24] mb-4">{title}</h2>

      {/* Search Box */}
      <div className="relative mb-4">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9f1239]" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Type destination, origin, or highway stop (e.g. Digha, Puri, Darjeeling, Bokaro)…"
          aria-label="Filter intercity cab routes by city or highway stop"
          className="nk-input w-full pl-10 pr-10 py-2.5 text-sm text-[#101c24]"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear route search"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#14202b]/75 hover:text-[#9f1239]"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 pb-4 border-b border-[rgba(16,28,36,0.1)]">
        <div className="flex flex-wrap gap-1.5">
          {ORIGIN_HUBS.map((hub) => (
            <button
              key={hub}
              type="button"
              onClick={() => setOriginFilter(hub)}
              className={`nk-mono text-[10px] uppercase tracking-wider px-2.5 py-1.5 rounded border font-semibold transition-colors ${
                originFilter === hub
                  ? 'bg-[#9f1239] text-white border-[#9f1239]'
                  : 'bg-[#fbf8f1] text-[#14202b]/70 border-[rgba(16,28,36,0.12)] hover:border-[#9f1239]'
              }`}
            >
              {hub === 'All' ? 'All Hubs' : `From ${hub}`}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {DURATION_BUCKETS.map((bucket) => (
            <button
              key={bucket.id}
              type="button"
              onClick={() => setDurationFilter(bucket.id)}
              className={`nk-mono text-[10px] uppercase tracking-wider px-2.5 py-1.5 rounded border font-semibold transition-colors ${
                durationFilter === bucket.id
                  ? 'bg-[#101c24] text-white border-[#101c24]'
                  : 'bg-white text-[#14202b]/65 border-[rgba(16,28,36,0.12)] hover:border-[#101c24]'
              }`}
            >
              {bucket.label}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {visibleRoutes.length > 0 ? (
        <>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {visibleRoutes.map((route) => (
              <Link
                key={route.slug}
                href={getRouteHref(route.slug)}
                className="px-3.5 py-3 bg-[#fbf8f1] border border-[rgba(16,28,36,0.12)] rounded-lg hover:border-[#9f1239] hover:bg-white transition-all group flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#101c24] group-hover:text-[#881337] truncate">
                    {route.fromName} → {route.toName}
                  </p>
                  <p className="nk-mono text-[10px] text-[#14202b]/75 mt-0.5 flex items-center gap-2.5">
                    <span className="inline-flex items-center gap-1">
                      <RouteIcon size={10} /> {route.distance} km
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock size={10} /> {formatDuration(route.duration)}
                    </span>
                  </p>
                </div>
                <ArrowRight size={14} className="text-[#9f1239] shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            ))}
          </div>
          {filtered.length > 12 && (
            <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/75 mt-3">
              Showing top 12 of {filtered.length} routes — refine your search keyword above to narrow results.
            </p>
          )}
        </>
      ) : (
        <div className="p-5 rounded-lg bg-[#fbf8f1] border border-dashed border-[rgba(159,18,57,0.3)] text-center">
          <p className="text-sm font-semibold text-[#101c24] mb-1">
            No preset page matched &ldquo;{query}&rdquo; — we still cover custom door-to-door drops!
          </p>
          <p className="text-xs text-[#14202b]/65 mb-4">
            We run custom one-way and round-trip cabs to every district town, tourist circuit, and industrial hub in East India.
          </p>
          <button
            type="button"
            onClick={requestCustomCorridor}
            className="nk-mono inline-flex items-center gap-2 px-5 py-2.5 btn-primary text-xs uppercase tracking-wider cursor-pointer"
          >
            Request Quote for &ldquo;{query || 'Custom Route'}&rdquo; <ArrowRight size={13} />
          </button>
        </div>
      )}
    </div>
  );
}
