export interface RecentRouteEntry {
  slug: string;
  fromName: string;
  toName: string;
  distance: number;
  duration: string;
  saved?: boolean;
  viewedAt: string;
}

export interface LastBookingEntry {
  bookingId: string;
  tripType: string;
  from: string;
  to: string;
  localPackage?: string;
  vehicle: string;
  createdAt: string;
}

export interface TripMemoryState {
  recentRoutes: RecentRouteEntry[];
  savedSlugs: string[];
  lastBooking: LastBookingEntry | null;
}

const MEMORY_KEY = 'nk_trip_memory_v1';
const MEMORY_EVENT = 'nk:trip-memory-updated';

const EMPTY_MEMORY: TripMemoryState = {
  recentRoutes: [],
  savedSlugs: [],
  lastBooking: null,
};

export function readTripMemory(): TripMemoryState {
  if (typeof window === 'undefined') return EMPTY_MEMORY;
  try {
    const raw = window.localStorage.getItem(MEMORY_KEY);
    if (!raw) return EMPTY_MEMORY;
    const parsed = JSON.parse(raw) as Partial<TripMemoryState>;
    return {
      recentRoutes: Array.isArray(parsed.recentRoutes) ? parsed.recentRoutes : [],
      savedSlugs: Array.isArray(parsed.savedSlugs) ? parsed.savedSlugs : [],
      lastBooking: parsed.lastBooking || null,
    };
  } catch {
    return EMPTY_MEMORY;
  }
}

function writeTripMemory(next: TripMemoryState) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(MEMORY_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent(MEMORY_EVENT));
  } catch {
    // localStorage unavailable
  }
}

export function recordRouteVisit(entry: Omit<RecentRouteEntry, 'viewedAt'>) {
  const current = readTripMemory();
  const filtered = current.recentRoutes.filter((r) => r.slug !== entry.slug);
  const updated: TripMemoryState = {
    ...current,
    recentRoutes: [
      { ...entry, viewedAt: new Date().toISOString() },
      ...filtered,
    ].slice(0, 6),
  };
  writeTripMemory(updated);
}

export function toggleSavedRoute(entry: Omit<RecentRouteEntry, 'viewedAt'>): boolean {
  const current = readTripMemory();
  const exists = current.savedSlugs.includes(entry.slug);
  const nextSaved = exists
    ? current.savedSlugs.filter((s) => s !== entry.slug)
    : [entry.slug, ...current.savedSlugs].slice(0, 8);

  const hasRoute = current.recentRoutes.some((r) => r.slug === entry.slug);
  const nextRoutes = hasRoute
    ? current.recentRoutes
    : [{ ...entry, viewedAt: new Date().toISOString() }, ...current.recentRoutes].slice(0, 6);

  writeTripMemory({
    ...current,
    savedSlugs: nextSaved,
    recentRoutes: nextRoutes,
  });
  return !exists;
}

export function recordLastBooking(entry: Omit<LastBookingEntry, 'createdAt'>) {
  const current = readTripMemory();
  writeTripMemory({
    ...current,
    lastBooking: {
      ...entry,
      createdAt: new Date().toISOString(),
    },
  });
}

export function subscribeTripMemory(cb: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const handler = () => cb();
  window.addEventListener(MEMORY_EVENT, handler);
  window.addEventListener('storage', handler);
  return () => {
    window.removeEventListener(MEMORY_EVENT, handler);
    window.removeEventListener('storage', handler);
  };
}

export function clearTripMemory() {
  writeTripMemory(EMPTY_MEMORY);
}
