/**
 * src/lib/routeDataStatic.ts
 *
 * Build-time only route helpers — called ONLY from generateStaticParams() in
 * Next.js page files. These use Node.js require() which works during `next build`
 * but does NOT exist in the Cloudflare Workers runtime.
 *
 * IMPORTANT: Never import this file from code that runs at request time.
 * Only import from page files that call generateStaticParams().
 */
import { Route } from './data';

/**
 * Duplicate-content consolidation: these two routes have dedicated, hand-built
 * landing pages (/kolkata-to-jamshedpur-cab and /jamshedpur-to-kolkata-cab)
 * which are canonical. The /routes/<slug> variants 301-redirect via
 * public/_redirects, so NO static pages are generated for them — on Cloudflare
 * Pages a built asset takes precedence over _redirects, so the duplicate page
 * must not exist for the redirect to fire.
 */
const EXCLUDED_ROUTE_SLUGS = new Set(['kolkata-to-jamshedpur', 'jamshedpur-to-kolkata']);
const REDIRECTED_CITY_SLUGS = new Set(['salt-lake-kolkata', 'new-town-kolkata']);
const MAX_INDEXABLE_ROUTES = 300;

export const CANONICAL_ROUTE_OVERRIDES: Record<string, string> = {
  'kolkata-to-jamshedpur': '/kolkata-to-jamshedpur-cab',
  'jamshedpur-to-kolkata': '/jamshedpur-to-kolkata-cab',
};

export function getRouteCanonicalHref(slug: string): string {
  return CANONICAL_ROUTE_OVERRIDES[slug] || `/routes/${slug}`;
}

export function isCrawlableRouteSlug(slug: string): boolean {
  return isIndexableRouteSlug(slug) || Boolean(CANONICAL_ROUTE_OVERRIDES[slug]);
}

export function filterIndexableRoutes<T extends { from: string; to: string; slug: string }>(routes: T[]): T[] {
  return routes.filter(
    r => !REDIRECTED_CITY_SLUGS.has(r.from) && !REDIRECTED_CITY_SLUGS.has(r.to) && isCrawlableRouteSlug(r.slug)
  );
}

function loadAllSync(): Route[] {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const wb = require('@/data/routes-west-bengal.json') as Route[];
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const jh = require('@/data/routes-jharkhand.json') as Route[];
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const od = require('@/data/routes-odisha.json') as Route[];
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const bh = require('@/data/routes-bihar.json') as Route[];
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const up = require('@/data/routes-uttar-pradesh.json') as Route[];
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const cwb = require('@/data/routes-cross-wb.json') as Route[];
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const cjh = require('@/data/routes-cross-jh.json') as Route[];
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const cod = require('@/data/routes-cross-od.json') as Route[];
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const coth = require('@/data/routes-cross-other.json') as Route[];
  return [...wb, ...jh, ...od, ...bh, ...up, ...cwb, ...cjh, ...cod, ...coth];
}

function loadPopularSlugsSync(): string[] {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const popular = require('@/data/popular-routes.json') as Route[];
  const slugs: string[] = [];
  for (const r of popular) {
    slugs.push(r.slug);
    const parts = r.slug.split('-to-');
    if (parts.length === 2) {
      slugs.push(`${parts[1]}-to-${parts[0]}`);
    }
  }
  return slugs;
}

/**
 * Returns PRIORITY route slugs for indexation — runs ONLY at build time.
 *
 * Tier 1: Curated popular corridors (both directions)
 * Tier 2: Core Major Hub ↔ Hub corridors (across WB, JH, OD, BR, UP)
 * Tier 3: Hub ↔ Tourist / Pilgrimage / Airport corridors (e.g. Siliguri↔Darjeeling, Bhubaneswar↔Puri)
 * Tier 4: Remaining Kolkata outstation routes (35km+ first, then shorter)
 * Tier 5: High-demand intra-state routes (< 200km) & shortest corridors up to MAX_INDEXABLE_ROUTES
 */
function getPrioritizedRouteSlugs(): string[] {
  const routes = loadAllSync().filter(
    r => !EXCLUDED_ROUTE_SLUGS.has(r.slug) && !REDIRECTED_CITY_SLUGS.has(r.from) && !REDIRECTED_CITY_SLUGS.has(r.to)
  );
  const routeMap = new Map(routes.map(r => [r.slug, r]));

  const coreHubs = new Set([
    'kolkata', 'siliguri', 'durgapur', 'asansol',
    'ranchi', 'jamshedpur', 'dhanbad', 'bokaro', 'deoghar',
    'bhubaneswar', 'puri', 'cuttack',
    'patna', 'gaya',
    'varanasi', 'prayagraj',
  ]);
  const touristAndRegionalHubs = new Set([
    'digha', 'mandarmani', 'darjeeling', 'konark', 'sundarbans', 'mayapur',
    'gangasagar', 'bishnupur', 'shantiniketan', 'bolpur-shantiniketan', 'murshidabad',
    'netarhat', 'hazaribagh', 'betla', 'bodh-gaya', 'rajgir', 'nalanda',
    'tajpur', 'bakkhali', 'kolkata-airport', 'ayodhya', 'agra', 'mathura',
    'chilika', 'kalimpong', 'mirik', 'dooars', 'haldia', 'kharagpur', 'bardhaman',
    'howrah', 'cuttack', 'rourkela', 'berhampur', 'muzaffarpur', 'cooch-behar', 'malda',
  ]);

  const PRIORITY_CORRIDOR_SLUGS = [
    'bhubaneswar-to-cuttack',
    'cuttack-to-bhubaneswar',
    'darjeeling-to-ranchi',
    'ranchi-to-darjeeling',
    'howrah-to-ranchi',
    'rourkela-to-bhubaneswar',
    'ranchi-to-hazaribagh',
    'hazaribagh-to-ranchi',
    'jamshedpur-to-howrah',
    'howrah-to-jamshedpur',
    'jamshedpur-to-kolkata-airport',
    'kolkata-airport-to-jamshedpur',
  ];

  const seen = new Set<string>();
  const result: string[] = [];

  function addSlug(slug: string) {
    if (!seen.has(slug) && routeMap.has(slug)) {
      seen.add(slug);
      result.push(slug);
    }
  }

  // Tier 1: Curated popular routes + high-demand regional corridors + reverse directions
  loadPopularSlugsSync().forEach(addSlug);
  PRIORITY_CORRIDOR_SLUGS.forEach(addSlug);

  // Tier 2: Core Hub ↔ Core Hub
  routes.filter(r => coreHubs.has(r.from) && coreHubs.has(r.to))
    .sort((a, b) => a.distance - b.distance)
    .forEach(r => addSlug(r.slug));

  // Tier 3: Hub ↔ Tourist / Regional Hubs (guarantees Siliguri↔Darjeeling, Bhubaneswar↔Puri, Durgapur↔Digha, etc.)
  routes.filter(r =>
    (coreHubs.has(r.from) && touristAndRegionalHubs.has(r.to)) ||
    (touristAndRegionalHubs.has(r.from) && coreHubs.has(r.to)) ||
    (touristAndRegionalHubs.has(r.from) && touristAndRegionalHubs.has(r.to))
  ).sort((a, b) => a.distance - b.distance)
    .forEach(r => addSlug(r.slug));

  // Tier 4: Remaining Kolkata outstation routes (intercity 35km+ before suburbs)
  routes.filter(r => (r.from === 'kolkata' || r.to === 'kolkata') && !seen.has(r.slug))
    .sort((a, b) => {
      const aLong = a.distance >= 35 ? 0 : 1;
      const bLong = b.distance >= 35 ? 0 : 1;
      if (aLong !== bLong) return aLong - bLong;
      return a.distance - b.distance;
    })
    .forEach(r => addSlug(r.slug));

  // Tier 5: Remaining routes < 200km, then rest by distance
  routes.filter(r => r.distance < 200 && !seen.has(r.slug))
    .sort((a, b) => a.distance - b.distance)
    .forEach(r => addSlug(r.slug));

  routes.filter(r => !seen.has(r.slug))
    .sort((a, b) => a.distance - b.distance)
    .forEach(r => addSlug(r.slug));

  return result;
}

/**
 * Returns every valid route slug so linked routes are never missing from the
 * static export. Only the priority subset is submitted in the sitemap.
 */
export function getAllRouteSlugs(): string[] {
  return loadAllSync()
    .map(route => route.slug)
    .filter(slug => !EXCLUDED_ROUTE_SLUGS.has(slug));
}

let cachedIndexableSlugs: string[] | null = null;
let cachedIndexableSet: Set<string> | null = null;

export function getIndexableRouteSlugs(): string[] {
  if (!cachedIndexableSlugs) {
    cachedIndexableSlugs = getPrioritizedRouteSlugs().slice(0, MAX_INDEXABLE_ROUTES);
  }
  return cachedIndexableSlugs;
}

export function getIndexableRouteSlugSet(): Set<string> {
  if (!cachedIndexableSet) {
    cachedIndexableSet = new Set(getIndexableRouteSlugs());
  }
  return cachedIndexableSet;
}

export function isIndexableRouteSlug(slug: string): boolean {
  return getIndexableRouteSlugSet().has(slug);
}

export function getAllHubOriginRouteSlugs(): string[] {
  const routes = loadAllSync();
  const hubSlugs = new Set(['kolkata', 'ranchi', 'bhubaneswar', 'jamshedpur', 'patna']);
  return routes
    .filter(route => hubSlugs.has(route.from) && !EXCLUDED_ROUTE_SLUGS.has(route.slug))
    .map(route => route.slug);
}

/**
 * Returns at most `limit` route slugs, hub-first — runs ONLY at build time.
 * Kept for vehicle-page SSG which only needs hub routes.
 */
export function getStaticRouteSlugs(limit = 200): string[] {
  const routes = loadAllSync();
  const routeMap = new Map(routes.map(r => [r.slug, r]));
  // Must match isHubRoute() hub set in routeData.ts exactly
  const hubSlugs = new Set(['kolkata', 'ranchi', 'bhubaneswar', 'jamshedpur', 'patna']);

  const tier1 = routes.filter(r => hubSlugs.has(r.from) && hubSlugs.has(r.to));
  const tier2 = routes
    .filter(r => hubSlugs.has(r.from) && !hubSlugs.has(r.to))
    .sort((a, b) => a.distance - b.distance);
  const tier3 = routes
    .filter(r => !hubSlugs.has(r.from) && hubSlugs.has(r.to))
    .sort((a, b) => a.distance - b.distance);

  const seen = new Set<string>();
  const result: string[] = [];

  for (const r of [...tier1, ...tier2, ...tier3]) {
    if (result.length >= limit) break;
    if (!seen.has(r.slug)) {
      seen.add(r.slug);
      result.push(r.slug);
    }
  }

  const withReverse = [...result];
  for (const slug of result) {
    if (withReverse.length >= limit) break;
    const parts = slug.split('-to-');
    if (parts.length === 2) {
      const rev = `${parts[1]}-to-${parts[0]}`;
      if (routeMap.has(rev) && !seen.has(rev)) {
        seen.add(rev);
        withReverse.push(rev);
      }
    }
  }

  return withReverse.slice(0, limit);
}

/**
 * Returns hub route slugs for vehicle SSG pages — build time only.
 *
 * Pre-builds vehicle pages ONLY for routes where the ORIGIN city is a hub.
 * Must match isHubRoute() exactly: isHubRoute checks parts[0] (FROM city) only.
 *
 * Non-hub-origin routes (e.g. siliguri-to-kolkata) get fleet cards in FleetSection
 * but clicking links to #booking-form — no vehicle detail page is served.
 *
 * Hub cities: Kolkata, Ranchi, Bhubaneswar, Jamshedpur, Patna
 *
 * @param limit - Max route slugs returned. Default 1400 → 1400×4 = 5,600 vehicle pages max.
 */
export function getStaticVehicleRouteSlugs(limit = 300): string[] {
  const routes = loadAllSync();
  // Must match isHubRoute() hub set in routeData.ts exactly — FROM city only
  const hubSlugs = new Set(['kolkata', 'ranchi', 'bhubaneswar', 'jamshedpur', 'patna']);

  // Only routes WHERE FROM (r.from) is a hub city, sorted by distance (shortest = most popular)
  const hubFromRoutes = routes
    .filter(r => hubSlugs.has(r.from))
    .sort((a, b) => a.distance - b.distance);

  const seen = new Set<string>();
  const result: string[] = [];

  for (const r of hubFromRoutes) {
    if (result.length >= limit) break;
    if (!seen.has(r.slug) && !EXCLUDED_ROUTE_SLUGS.has(r.slug)) {
      seen.add(r.slug);
      result.push(r.slug);
    }
  }

  return result.slice(0, limit);
}
