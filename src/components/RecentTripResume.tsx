'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Bookmark, Clock, History, RotateCcw, X } from 'lucide-react';
import {
  clearTripMemory,
  readTripMemory,
  subscribeTripMemory,
  type TripMemoryState,
} from '@/lib/tripMemory';
import type { BookingPrefillDetail, TripType } from '@/components/BookingForm';
import { trackAiEvent } from '@/lib/aiAnalytics';
import { BUSINESS } from '@/lib/data';

interface RecentTripResumeProps {
  compact?: boolean;
}

export default function RecentTripResume({ compact = false }: RecentTripResumeProps) {
  const [memory, setMemory] = useState<TripMemoryState | null>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const sync = () => setMemory(readTripMemory());
    sync();
    return subscribeTripMemory(sync);
  }, []);

  if (dismissed || !memory) return null;

  const hasSavedOrRecent = memory.recentRoutes.length > 0;
  const hasBooking = Boolean(memory.lastBooking);

  if (!hasSavedOrRecent && !hasBooking) return null;

  const savedSet = new Set(memory.savedSlugs);
  const orderedRoutes = [...memory.recentRoutes].sort((a, b) => {
    const aSaved = savedSet.has(a.slug) ? 1 : 0;
    const bSaved = savedSet.has(b.slug) ? 1 : 0;
    return bSaved - aSaved;
  });

  const handleRebookReturn = () => {
    if (!memory.lastBooking) return;
    const isLocal = memory.lastBooking.tripType === 'local';
    const nextFrom = isLocal ? memory.lastBooking.from : memory.lastBooking.to || memory.lastBooking.from;
    const nextTo = isLocal ? '' : memory.lastBooking.from;
    trackAiEvent('sxo_rebook_return', {
      booking_id: memory.lastBooking.bookingId,
      from_city: nextFrom,
      to_city: nextTo,
    });
    const detail: BookingPrefillDetail = {
      tripType: (memory.lastBooking.tripType as TripType) || 'one-way',
      from: nextFrom,
      to: nextTo,
      vehicle: memory.lastBooking.vehicle,
      localPackage: memory.lastBooking.localPackage,
      scroll: true,
    };
    window.dispatchEvent(new CustomEvent<BookingPrefillDetail>('nk:prefill-booking', { detail }));
  };

  return (
    <div
      className={`nk-ticket ${compact ? 'p-3.5' : 'p-4 sm:p-5'} bg-[#fbf8f1] border border-[rgba(159,18,57,0.22)]`}
      style={{ borderLeft: '4px solid #9f1239' }}
      aria-label="Continue your recent trip search"
    >
      <div className="flex items-start justify-between gap-3 mb-2.5">
        <div className="flex items-center gap-2">
          <History size={14} className="text-[#9f1239] shrink-0" />
          <span className="nk-mono text-[10px] uppercase tracking-wider text-[#881337] font-bold">
            Welcome back · Pick up where you left off
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              clearTripMemory();
              setDismissed(true);
            }}
            className="nk-mono text-[9px] uppercase tracking-wider text-[#14202b]/75 hover:text-[#881337] cursor-pointer"
          >
            Clear
          </button>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Hide recent trips"
            className="text-[#14202b]/75 hover:text-[#101c24] cursor-pointer"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      {memory.lastBooking && (
        <div className="p-3 rounded-lg bg-white border border-[rgba(16,28,36,0.12)] mb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="min-w-0">
            <span className="nk-mono text-[9px] uppercase tracking-wider text-[#15803d] font-bold block">
              Recent Request · {memory.lastBooking.bookingId}
            </span>
            <p className="text-sm font-semibold text-[#101c24] truncate">
              {memory.lastBooking.tripType === 'local'
                ? `${memory.lastBooking.from} (Local ${memory.lastBooking.localPackage || 'Package'})`
                : `${memory.lastBooking.from} → ${memory.lastBooking.to || 'Custom'}`}
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <button
              type="button"
              onClick={handleRebookReturn}
              className="nk-mono inline-flex items-center gap-1 px-3 py-1.5 bg-[#101c24] hover:bg-[#9f1239] text-white rounded text-[10px] uppercase tracking-wider font-bold transition-colors cursor-pointer"
            >
              <RotateCcw size={11} />{' '}
              {memory.lastBooking.tripType === 'local' ? 'Book Again' : 'Book Return Leg'}
            </button>
            <a
              href={`${BUSINESS.whatsappLink}?text=${encodeURIComponent(`Hi! Following up on my Booking ID ${memory.lastBooking.bookingId}.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="nk-mono inline-flex items-center gap-1 px-3 py-1.5 bg-[#15803d]/10 text-[#14532d] hover:bg-[#15803d] hover:text-white border border-[#15803d]/30 rounded text-[10px] uppercase tracking-wider font-bold transition-colors"
            >
              WhatsApp Update
            </a>
          </div>
        </div>
      )}

      {orderedRoutes.length > 0 && (
        <div>
          <p className="nk-mono text-[9px] uppercase tracking-wider text-[#14202b]/75 mb-1.5">
            Recently viewed &amp; saved corridors
          </p>
          <div className="flex flex-wrap gap-2">
            {orderedRoutes.slice(0, 4).map((r) => {
              const isSaved = savedSet.has(r.slug);
              return (
                <Link
                  key={r.slug}
                  href={`/routes/${r.slug}`}
                  onClick={() =>
                    trackAiEvent('sxo_return_visit_resume', {
                      route_slug: r.slug,
                      is_saved: isSaved,
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[rgba(16,28,36,0.14)] hover:border-[#9f1239] rounded-lg text-xs font-medium text-[#101c24] transition-colors"
                >
                  {isSaved ? (
                    <Bookmark size={11} className="text-[#9f1239] fill-[#9f1239]" />
                  ) : (
                    <Clock size={11} className="text-[#14202b]/75" />
                  )}
                  <span>
                    {r.fromName} → {r.toName}
                  </span>
                  <span className="nk-mono text-[10px] text-[#14202b]/75">{r.distance} km</span>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
