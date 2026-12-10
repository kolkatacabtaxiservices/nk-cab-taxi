'use client';

import { useEffect, useState } from 'react';
import { Bookmark, Check } from 'lucide-react';
import {
  readTripMemory,
  recordRouteVisit,
  subscribeTripMemory,
  toggleSavedRoute,
} from '@/lib/tripMemory';
import { trackAiEvent } from '@/lib/aiAnalytics';

interface RouteBookmarkButtonProps {
  slug: string;
  fromName: string;
  toName: string;
  distance: number;
  duration: string;
}

export default function RouteBookmarkButton({
  slug,
  fromName,
  toName,
  distance,
  duration,
}: RouteBookmarkButtonProps) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    recordRouteVisit({ slug, fromName, toName, distance, duration });
    const sync = () => {
      const mem = readTripMemory();
      setSaved(mem.savedSlugs.includes(slug));
    };
    sync();
    return subscribeTripMemory(sync);
  }, [slug, fromName, toName, distance, duration]);

  const handleToggle = () => {
    const nextSaved = toggleSavedRoute({ slug, fromName, toName, distance, duration });
    setSaved(nextSaved);
    trackAiEvent('sxo_route_bookmark', {
      route_slug: slug,
      action: nextSaved ? 'save' : 'unsave',
    });
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={saved}
      className={`nk-mono inline-flex items-center gap-2 px-4 py-3.5 rounded-lg border text-xs sm:text-sm uppercase tracking-wider transition-colors cursor-pointer ${
        saved
          ? 'bg-[#fcd34d] text-[#101c24] border-[#f59e0b] font-bold'
          : 'bg-white/10 hover:bg-white/20 text-white border-white/25'
      }`}
    >
      {saved ? (
        <>
          <Check size={15} /> Saved Route
        </>
      ) : (
        <>
          <Bookmark size={15} /> Save Route
        </>
      )}
    </button>
  );
}
