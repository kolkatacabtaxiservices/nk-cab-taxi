/**
 * scripts/generate-static-sitemaps.js
 *
 * Pre-generates sitemap_index.xml and sitemaps (0-6.xml) as static XML files
 * directly into the public/ directory. This ensures they load instantly with 0ms CPU time
 * on Cloudflare Workers, completely resolving sitemap fetch time-out issues (1102).
 */

const fs = require('fs');
const path = require('path');

const DOMAIN = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.nkcabtaxi.com';
const LAST_MODIFIED = new Date().toISOString().split('T')[0] + 'T00:00:00.000Z';
const publicDir = path.join(__dirname, '../public');
const sitemapDir = path.join(publicDir, 'sitemap');
const lastmodManifestPath = path.join(__dirname, 'sitemap-lastmod.json');
let storedLastmodMap = {};
if (fs.existsSync(lastmodManifestPath)) {
  try {
    storedLastmodMap = JSON.parse(fs.readFileSync(lastmodManifestPath, 'utf8'));
  } catch {
    storedLastmodMap = {};
  }
}
function getStoredLastmod(url) {
  const norm = normalizeUrl(url);
  return (storedLastmodMap[norm] && storedLastmodMap[norm].lastmod) || LAST_MODIFIED;
}

// Ensure directory exists and is clean — stale chunks from previous builds
// (e.g. old 13,808-route era files) would otherwise linger and get listed in
// the sitemap index, pointing Google at thousands of removed thin pages.
if (fs.existsSync(sitemapDir)) {
  fs.rmSync(sitemapDir, { recursive: true, force: true });
}
fs.mkdirSync(sitemapDir, { recursive: true });

// ─── 1. Load raw data files ───
const citiesData = JSON.parse(fs.readFileSync(path.join(__dirname, '../src/data/cities.json'), 'utf8'));
const toursData = JSON.parse(fs.readFileSync(path.join(__dirname, '../src/data/tours.json'), 'utf8'));
const blogsData = JSON.parse(fs.readFileSync(path.join(__dirname, '../src/data/blogs.json'), 'utf8'));
const areasData = JSON.parse(fs.readFileSync(path.join(__dirname, '../src/data/kolkata-areas.json'), 'utf8'));

// Load all shards and merge into routes
const shardFiles = [
  'routes-west-bengal.json', 'routes-jharkhand.json', 'routes-odisha.json',
  'routes-bihar.json', 'routes-uttar-pradesh.json', 'routes-cross-wb.json',
  'routes-cross-jh.json', 'routes-cross-od.json', 'routes-cross-other.json'
];

let routes = [];
for (const file of shardFiles) {
  const filePath = path.join(__dirname, `../src/data/${file}`);
  if (fs.existsSync(filePath)) {
    const shard = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    routes.push(...shard);
  }
}
console.log(`✓ Loaded ${routes.length} total routes.`);

// Helper values
const stateSlugs = Object.keys(citiesData);
const tourSlugs = toursData.map(t => t.slug);
const cities = [];
for (const [stateSlug, stateVal] of Object.entries(citiesData)) {
  for (const city of stateVal.cities) {
    cities.push({
      ...city,
      state: stateSlug,
      stateName: stateVal.name,
    });
  }
}

const VEHICLE_SLUGS = ['sedan', 'suv', 'tempo', 'luxury'];
const HUB_SLUGS = ['kolkata', 'ranchi', 'bhubaneswar', 'jamshedpur', 'patna'];
const POPULAR_DESTINATIONS = [
  'darjeeling', 'digha', 'mandarmani', 'gangasagar', 'mayapur', 'siliguri',
  'dooars', 'bishnupur', 'bolpur-shantiniketan', 'murshidabad', 'sundarbans',
  'bakkhali', 'navadwip', 'cooch-behar', 'jalpaiguri', 'alipurduar',
  'durgapur', 'asansol', 'bardhaman', 'malda', 'kharagpur', 'midnapore',
  'howrah', 'barasat', 'kalyani', 'bongaon', 'ranaghat', 'barrackpore', 'dum-dum',
  'kolkata-airport', 'jhargram', 'bankura', 'purulia', 'haldia', 'tamluk', 'contai',
  'diamond-harbour', 'krishnanagar', 'hooghly', 'serampore', 'chandannagar',
  'ranchi', 'jamshedpur', 'dhanbad', 'bokaro', 'deoghar', 'hazaribagh',
  'giridih', 'ramgarh', 'dumka', 'palamu', 'netarhat', 'latehar', 'chaibasa',
  'sahebganj', 'khunti', 'seraikela', 'bhubaneswar', 'puri', 'cuttack',
  'rourkela', 'konark', 'chilika', 'sambalpur', 'balasore', 'baripada',
  'berhampur', 'patna', 'gaya', 'bodh-gaya', 'nalanda', 'rajgir',
  'muzaffarpur', 'varanasi', 'prayagraj'
];
const REVERSE_HUB_ROUTES = [
  'ranchi-to-kolkata', 'jamshedpur-to-kolkata', 'bhubaneswar-to-kolkata',
  'siliguri-to-kolkata', 'dhanbad-to-kolkata', 'puri-to-kolkata',
  'deoghar-to-ranchi', 'bokaro-to-ranchi', 'hazaribagh-to-ranchi',
  'deoghar-to-kolkata', 'darjeeling-to-kolkata', 'durgapur-to-kolkata',
  'asansol-to-kolkata', 'ranchi-to-jamshedpur', 'jamshedpur-to-ranchi',
  'ranchi-to-kolkata-airport', 'bokaro-to-kolkata', 'dhanbad-to-ranchi',
  'giridih-to-ranchi', 'hazaribagh-to-kolkata', 'cuttack-to-bhubaneswar',
  'puri-to-bhubaneswar', 'rourkela-to-bhubaneswar', 'kolkata-to-ranchi-airport',
];
const TOP_PRIORITY_CITIES = [
  'kolkata', 'howrah', 'kolkata-airport', 'siliguri', 'darjeeling', 'durgapur',
  'asansol', 'bardhaman', 'kharagpur', 'midnapore', 'malda', 'murshidabad',
  'barasat', 'kalyani', 'bongaon', 'ranaghat', 'basirhat', 'barrackpore',
  'dum-dum', 'digha', 'mandarmani', 'gangasagar', 'mayapur', 'nabadwip',
  'bishnupur', 'bolpur-shantiniketan', 'jalpaiguri', 'cooch-behar', 'bankura',
  'purulia', 'jhargram', 'ranchi', 'jamshedpur', 'dhanbad', 'bokaro', 'deoghar',
  'hazaribagh', 'giridih', 'ramgarh', 'dumka', 'palamu', 'bhubaneswar', 'puri',
  'cuttack', 'rourkela', 'konark', 'sambalpur', 'balasore', 'baripada', 'patna',
  'gaya', 'bodh-gaya', 'nalanda', 'rajgir', 'varanasi', 'prayagraj'
];
const CITY_SERVICE_TYPES = [
  'local', 'outstation', 'one-way', 'round-trip', 'airport-transfer', 'wedding-car'
];

// Helper to check hub routes
function isHubRoute(slug) {
  const parts = slug.split('-to-');
  if (parts.length === 2) {
    const hubSlugs = new Set(['kolkata', 'ranchi', 'bhubaneswar', 'jamshedpur', 'patna']);
    return hubSlugs.has(parts[0]) || hubSlugs.has(parts[1]);
  }
  return false;
}

// ─── 2. Calculate linked vehicle routes ───
function getLinkedRouteSlugs() {
  const hubSlugs = new Set(['kolkata', 'ranchi', 'bhubaneswar', 'jamshedpur', 'patna']);
  const seen = new Set();

  routes.forEach(r => {
    if (r.distance <= 250 || hubSlugs.has(r.from) || hubSlugs.has(r.to)) {
      seen.add(r.slug);
    }
  });

  const routesByCity = new Map();
  for (const route of routes) {
    const list = routesByCity.get(route.from) || [];
    list.push(route);
    routesByCity.set(route.from, list);
  }
  for (const [, cityRoutes] of routesByCity) {
    cityRoutes.slice(0, 20).forEach(r => seen.add(r.slug));
    cityRoutes
      .filter(r => r.distance <= 250 && r.distance > 0)
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 12)
      .forEach(r => seen.add(r.slug));
  }

  const finalSlugs = new Set(seen);
  for (const slug of seen) {
    const parts = slug.split('-to-');
    if (parts.length === 2) {
      const reverseSlug = `${parts[1]}-to-${parts[0]}`;
      const hasReverse = routes.some(r => r.slug === reverseSlug);
      if (hasReverse) finalSlugs.add(reverseSlug);
    }
  }
  return Array.from(finalSlugs);
}

function getLinkedVehicleRouteSlugs() {
  const linked = getLinkedRouteSlugs();
  return linked.filter(isHubRoute);
}

// ─── 3. URL Normaliser ───
// Ensures every sitemap <loc> ends with a trailing slash.
// The homepage (bare domain, no path) is left as-is — a trailing slash there
// would be https://www.nkcabtaxi.com/ which is correct and already handled.
// All other URLs get a `/` appended if they don't already have one.
function normalizeUrl(url) {
  if (url === DOMAIN || url === `${DOMAIN}/`) return `${DOMAIN}/`;
  return url.endsWith('/') ? url : `${url}/`;
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const HERO_BANNERS = {
  default: {
    loc: `${DOMAIN}/herobanner1.webp`,
    title: 'NK Cab & Taxi — Outstation & City Cab Service Across East India',
    caption: '24/7 AC Sedan, Ertiga SUV, Innova Crysta & Tempo Traveller cabs in Kolkata, Ranchi, Jamshedpur, Bhubaneswar & 80+ cities.',
  },
  airport: {
    loc: `${DOMAIN}/herobanner2.webp`,
    title: 'NK Cab & Taxi — 24/7 Airport Pickup & Drop Taxi Service',
    caption: 'On-time flight-tracked airport cabs at Kolkata CCU, Ranchi IXR, Bhubaneswar BBI & Patna PAT airports.',
  },
  wedding: {
    loc: `${DOMAIN}/herobanner3.webp`,
    title: 'NK Cab & Taxi — Decorated Wedding & Luxury Car Rental',
    caption: 'Chauffeur-driven decorated Innova Crysta, Fortuner & luxury sedans for weddings, baraat & VIP travel.',
  },
};

function getUrlImages(item) {
  if (Array.isArray(item.images) && item.images.length > 0) return item.images;
  const u = String(item.url || '');
  if (u === DOMAIN || u === `${DOMAIN}/`) {
    return [HERO_BANNERS.default, HERO_BANNERS.airport, HERO_BANNERS.wedding];
  }
  const base = u.includes('airport-transfer')
    ? HERO_BANNERS.airport
    : u.includes('wedding-car')
      ? HERO_BANNERS.wedding
      : HERO_BANNERS.default;
  return [{
    loc: base.loc,
    title: item.imageTitle || base.title,
    caption: item.imageCaption || base.caption,
  }];
}

// ─── 4. XML Sitemap Builder ───
function buildSitemapXml(urls) {
  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n`;
  xml += `        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n`;
  for (const item of urls) {
    const loc = normalizeUrl(item.url);
    const lastmod = getStoredLastmod(loc);
    xml += `  <url>\n`;
    xml += `    <loc>${loc}</loc>\n`;
    xml += `    <lastmod>${lastmod}</lastmod>\n`;
    xml += `    <changefreq>${item.changeFrequency}</changefreq>\n`;
    xml += `    <priority>${item.priority.toFixed(2)}</priority>\n`;
    for (const img of getUrlImages(item)) {
      xml += `    <image:image>\n`;
      xml += `      <image:loc>${escapeXml(img.loc)}</image:loc>\n`;
      xml += `      <image:title>${escapeXml(img.title)}</image:title>\n`;
      xml += `      <image:caption>${escapeXml(img.caption)}</image:caption>\n`;
      xml += `    </image:image>\n`;
    }
    xml += `  </url>\n`;
  }
  xml += `</urlset>`;
  return xml;
}

// ─── 5. Generate Sitemaps 0-6 ───

// --- Sitemap 0: Core pages (Kolkata local/airport pages delegated to kolkatacabservice.com are excluded) ---
const sitemap0Urls = [
  { url: DOMAIN, lastModified: LAST_MODIFIED, changeFrequency: 'daily', priority: 1.0 },
  { url: `${DOMAIN}/about`, lastModified: LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.7 },
  { url: `${DOMAIN}/contact`, lastModified: LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.8 },
  { url: `${DOMAIN}/fleet`, lastModified: LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.8 },
  { url: `${DOMAIN}/routes`, lastModified: LAST_MODIFIED, changeFrequency: 'weekly', priority: 0.9 },
  { url: `${DOMAIN}/tours`, lastModified: LAST_MODIFIED, changeFrequency: 'weekly', priority: 0.85 },
  { url: `${DOMAIN}/services`, lastModified: LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.9 },
  { url: `${DOMAIN}/services/outstation`, lastModified: LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.90 },
  { url: `${DOMAIN}/services/one-way`, lastModified: LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.90 },
  { url: `${DOMAIN}/services/airport-transfer`, lastModified: LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.90 },
  { url: `${DOMAIN}/services/local-taxi`, lastModified: LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.90 },
  { url: `${DOMAIN}/services/round-trip`, lastModified: LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.85 },
  { url: `${DOMAIN}/services/wedding-car-rental`, lastModified: LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.85 },
  { url: `${DOMAIN}/services/corporate-car-rental`, lastModified: LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.85 },
  { url: `${DOMAIN}/kolkata`, lastModified: LAST_MODIFIED, changeFrequency: 'weekly', priority: 0.90 },
  { url: `${DOMAIN}/kolkata-cab-vs-ola-uber`, lastModified: LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.85 },
  { url: `${DOMAIN}/kolkata-to-jamshedpur-cab`, lastModified: LAST_MODIFIED, changeFrequency: 'weekly', priority: 0.9 },
  { url: `${DOMAIN}/jamshedpur-to-kolkata-cab`, lastModified: LAST_MODIFIED, changeFrequency: 'weekly', priority: 0.9 },
  { url: `${DOMAIN}/faq`, lastModified: LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.8 },
  { url: `${DOMAIN}/fare-chart`, lastModified: LAST_MODIFIED, changeFrequency: 'weekly', priority: 0.88 },
  { url: `${DOMAIN}/blog`, lastModified: LAST_MODIFIED, changeFrequency: 'weekly', priority: 0.8 },
  { url: `${DOMAIN}/privacy-policy`, lastModified: LAST_MODIFIED, changeFrequency: 'yearly', priority: 0.3 },
  { url: `${DOMAIN}/terms`, lastModified: LAST_MODIFIED, changeFrequency: 'yearly', priority: 0.3 }
];
fs.writeFileSync(path.join(sitemapDir, '0.xml'), buildSitemapXml(sitemap0Urls));
console.log('✓ Generated public/sitemap/0.xml');

// --- Sitemap 1: States + Cities + Kolkata Pickup Zones (excludes 301-redirected slugs) ---
const REDIRECTED_CITIES = ['salt-lake-kolkata', 'new-town-kolkata'];
const DELEGATED_CITIES = new Set();
const KOLKATA_LOCAL_DELEGATED = new Set();
const statePages = stateSlugs.map(slug => ({
  url: `${DOMAIN}/${slug}`,
  lastModified: LAST_MODIFIED,
  changeFrequency: 'weekly',
  priority: 0.9,
  imageTitle: `Cab Service in ${citiesData[slug]?.name || slug} — NK Cab & Taxi`,
}));
const cityPages = cities
  .filter(city => !REDIRECTED_CITIES.includes(city.slug) && !DELEGATED_CITIES.has(city.slug))
  .map(city => ({
    url: `${DOMAIN}/${city.state}/${city.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: 'monthly',
    priority: TOP_PRIORITY_CITIES.includes(city.slug) ? 0.90 : 0.72,
    imageTitle: city.slug === 'kolkata'
      ? `Outstation Cab from Kolkata | East India Intercity — NK Cab & Taxi`
      : `Cab & Taxi Service in ${city.name}, ${city.stateName} — NK Cab & Taxi`,
  }));
const kolkataAreaPages = areasData.map(area => ({
  url: `${DOMAIN}/kolkata/${area.slug}`,
  lastModified: LAST_MODIFIED,
  changeFrequency: 'monthly',
  priority: 0.82,
  imageTitle: `Cab Service in ${area.shortName}, Kolkata — NK Cab & Taxi`,
}));
fs.writeFileSync(path.join(sitemapDir, '1.xml'), buildSitemapXml([...statePages, ...cityPages, ...kolkataAreaPages]));
console.log('✓ Generated public/sitemap/1.xml');

// --- Sitemap 2+: Routes — high-demand top 550 corridors synced with src/lib/routeDataStatic.ts ---
const MAX_SITEMAP_ROUTES = 550;
const popularRoutesData = JSON.parse(fs.readFileSync(path.join(__dirname, '../src/data/popular-routes.json'), 'utf8'));
const redirectedCitySet = new Set(REDIRECTED_CITIES);
const coreHubsSet = new Set([
  'kolkata', 'siliguri', 'durgapur', 'asansol',
  'ranchi', 'jamshedpur', 'dhanbad', 'bokaro', 'deoghar',
  'bhubaneswar', 'puri', 'cuttack',
  'patna', 'gaya',
  'varanasi', 'prayagraj',
]);
const touristAndRegionalSet = new Set([
  'digha', 'mandarmani', 'darjeeling', 'konark', 'sundarbans', 'mayapur',
  'gangasagar', 'bishnupur', 'shantiniketan', 'bolpur-shantiniketan', 'murshidabad',
  'netarhat', 'hazaribagh', 'betla', 'bodh-gaya', 'rajgir', 'nalanda',
  'tajpur', 'bakkhali', 'kolkata-airport', 'ayodhya', 'agra', 'mathura',
  'chilika', 'kalimpong', 'mirik', 'dooars', 'haldia', 'kharagpur', 'bardhaman',
  'howrah', 'cuttack', 'rourkela', 'berhampur', 'muzaffarpur', 'cooch-behar', 'malda',
]);

const PRIORITY_CORRIDOR_SLUGS = [
  'bhubaneswar-to-cuttack', 'cuttack-to-bhubaneswar',
  'darjeeling-to-ranchi', 'ranchi-to-darjeeling',
  'howrah-to-ranchi', 'rourkela-to-bhubaneswar',
  'ranchi-to-hazaribagh', 'hazaribagh-to-ranchi',
  'jamshedpur-to-howrah', 'howrah-to-jamshedpur',
  'jamshedpur-to-kolkata-airport', 'kolkata-airport-to-jamshedpur',
  // Major inter-city commercial & regional hub corridors (bidirectional)
  'kolkata-to-balasore', 'balasore-to-kolkata',
  'kolkata-to-sambalpur', 'sambalpur-to-kolkata',
  'kolkata-to-rourkela', 'rourkela-to-kolkata',
  'kolkata-to-cuttack', 'cuttack-to-kolkata',
  'kolkata-to-berhampur', 'berhampur-to-kolkata',
  'kolkata-to-bankura', 'bankura-to-kolkata',
  'kolkata-to-purulia', 'purulia-to-kolkata',
  'kolkata-to-midnapore', 'midnapore-to-kolkata',
  'kolkata-to-krishnanagar', 'krishnanagar-to-kolkata',
  'kolkata-to-cooch-behar', 'cooch-behar-to-kolkata',
  'kolkata-to-jalpaiguri', 'jalpaiguri-to-kolkata',
  'kolkata-to-raiganj', 'raiganj-to-kolkata',
  'kolkata-to-balurghat', 'balurghat-to-kolkata',
  'kolkata-to-giridih', 'giridih-to-kolkata',
  'kolkata-to-hazaribagh', 'hazaribagh-to-kolkata',
  'kolkata-to-gaya', 'gaya-to-kolkata',
  'kolkata-to-bodh-gaya', 'bodh-gaya-to-kolkata',
  'kolkata-to-muzaffarpur', 'muzaffarpur-to-kolkata',
  'bhubaneswar-to-balasore', 'balasore-to-bhubaneswar',
  'bhubaneswar-to-sambalpur', 'sambalpur-to-bhubaneswar',
  'bhubaneswar-to-berhampur', 'berhampur-to-bhubaneswar',
  'bhubaneswar-to-jharsuguda', 'jharsuguda-to-bhubaneswar',
  'bhubaneswar-to-chilika', 'chilika-to-bhubaneswar',
  'puri-to-balasore', 'balasore-to-puri',
  'puri-to-chilika', 'chilika-to-puri',
  'jamshedpur-to-balasore', 'balasore-to-jamshedpur',
  'jamshedpur-to-rourkela', 'rourkela-to-jamshedpur',
  'jamshedpur-to-bhubaneswar', 'bhubaneswar-to-jamshedpur',
  'ranchi-to-rourkela', 'rourkela-to-ranchi',
  'ranchi-to-giridih', 'giridih-to-ranchi',
  'ranchi-to-dumka', 'dumka-to-ranchi',
  'ranchi-to-chaibasa', 'chaibasa-to-ranchi',
  'ranchi-to-netarhat', 'netarhat-to-ranchi',
  'patna-to-deoghar', 'deoghar-to-patna',
  'patna-to-ranchi', 'ranchi-to-patna',
  'patna-to-jamshedpur', 'jamshedpur-to-patna',
  'patna-to-varanasi', 'varanasi-to-patna',
  'patna-to-muzaffarpur', 'muzaffarpur-to-patna',
  'durgapur-to-bankura', 'bankura-to-durgapur',
  'durgapur-to-purulia', 'purulia-to-durgapur',
  'siliguri-to-cooch-behar', 'cooch-behar-to-siliguri',
  'siliguri-to-jalpaiguri', 'jalpaiguri-to-siliguri',
  // Remaining Kolkata <-> ALL major West Bengal, Odisha, Jharkhand & Bihar cities (bidirectional)
  'kolkata-to-kharagpur', 'kharagpur-to-kolkata',
  'kolkata-to-malda', 'malda-to-kolkata',
  'kolkata-to-murshidabad', 'murshidabad-to-kolkata',
  'kolkata-to-bishnupur', 'bishnupur-to-kolkata',
  'kolkata-to-bolpur-shantiniketan', 'bolpur-shantiniketan-to-kolkata',
  'kolkata-to-dooars', 'dooars-to-kolkata',
  'kolkata-to-bakkhali', 'bakkhali-to-kolkata',
  'kolkata-to-nabadwip', 'nabadwip-to-kolkata',
  'kolkata-to-diamond-harbour', 'diamond-harbour-to-kolkata',
  'kolkata-to-haldia', 'haldia-to-kolkata',
  'kolkata-to-contai', 'contai-to-kolkata',
  'kolkata-to-tamluk', 'tamluk-to-kolkata',
  'kolkata-to-alipurduar', 'alipurduar-to-kolkata',
  'kolkata-to-baharampur', 'baharampur-to-kolkata',
  'kolkata-to-hooghly', 'hooghly-to-kolkata',
  'kolkata-to-barasat', 'barasat-to-kolkata',
  'kolkata-to-kalyani', 'kalyani-to-kolkata',
  'kolkata-to-ranaghat', 'ranaghat-to-kolkata',
  'kolkata-to-basirhat', 'basirhat-to-kolkata',
  'kolkata-to-bongaon', 'bongaon-to-kolkata',
  'kolkata-to-jhargram', 'jhargram-to-kolkata',
  'kolkata-to-bhadrak', 'bhadrak-to-kolkata',
  'kolkata-to-chilika', 'chilika-to-kolkata',
  'kolkata-to-jharsuguda', 'jharsuguda-to-kolkata',
  'kolkata-to-baripada', 'baripada-to-kolkata',
  'kolkata-to-angul', 'angul-to-kolkata',
  'kolkata-to-dhenkanal', 'dhenkanal-to-kolkata',
  'kolkata-to-gopalpur', 'gopalpur-to-kolkata',
  'kolkata-to-ramgarh', 'ramgarh-to-kolkata',
  'kolkata-to-dumka', 'dumka-to-kolkata',
  'kolkata-to-chaibasa', 'chaibasa-to-kolkata',
  'kolkata-to-netarhat', 'netarhat-to-kolkata',
  'kolkata-to-betla', 'betla-to-kolkata',
  'kolkata-to-nalanda', 'nalanda-to-kolkata',
  'kolkata-to-rajgir', 'rajgir-to-kolkata',
];

const seenSlugs = new Set();
const priorityRoutes = [];

// Duplicate-content consolidation: these two routes have dedicated, hand-built
// landing pages (/kolkata-to-jamshedpur-cab and /jamshedpur-to-kolkata-cab,
// already listed in sitemap 0) which are canonical. The /routes/<slug> variants
// 301-redirect to them via public/_redirects — never list redirects in a sitemap.
const EXCLUDED_ROUTE_SLUGS = new Set(['kolkata-to-jamshedpur', 'jamshedpur-to-kolkata']);
const routeBySlug = new Map(
  routes
    .filter(r => !EXCLUDED_ROUTE_SLUGS.has(r.slug) && !redirectedCitySet.has(r.from) && !redirectedCitySet.has(r.to))
    .map(r => [r.slug, r])
);

function addRoute(route, priority) {
  if (
    route &&
    !seenSlugs.has(route.slug) &&
    routeBySlug.has(route.slug) &&
    priorityRoutes.length < MAX_SITEMAP_ROUTES
  ) {
    seenSlugs.add(route.slug);
    priorityRoutes.push({ route, priority });
  }
}

// Tier 1: Curated popular corridors (both directions) + priority regional corridors
for (const pr of popularRoutesData) {
  addRoute(routeBySlug.get(pr.slug), 0.94);
  const parts = pr.slug.split('-to-');
  if (parts.length === 2) {
    addRoute(routeBySlug.get(`${parts[1]}-to-${parts[0]}`), 0.92);
  }
}
for (const pSlug of PRIORITY_CORRIDOR_SLUGS) {
  addRoute(routeBySlug.get(pSlug), 0.90);
}

// Tier 2: Core Hub ↔ Core Hub routes
[...routeBySlug.values()]
  .filter(r => coreHubsSet.has(r.from) && coreHubsSet.has(r.to))
  .sort((a, b) => a.distance - b.distance)
  .forEach(r => addRoute(r, 0.88));

// Tier 3: Hub ↔ Tourist / Regional Hub routes (Siliguri↔Darjeeling, Bhubaneswar↔Puri, Durgapur↔Digha, etc.)
[...routeBySlug.values()]
  .filter(r =>
    (coreHubsSet.has(r.from) && touristAndRegionalSet.has(r.to)) ||
    (touristAndRegionalSet.has(r.from) && coreHubsSet.has(r.to)) ||
    (touristAndRegionalSet.has(r.from) && touristAndRegionalSet.has(r.to))
  )
  .sort((a, b) => a.distance - b.distance)
  .forEach(r => addRoute(r, 0.84));

// Tier 4: Remaining Kolkata routes (35km+ intercity trips before suburbs)
[...routeBySlug.values()]
  .filter(r => (r.from === 'kolkata' || r.to === 'kolkata') && !seenSlugs.has(r.slug))
  .sort((a, b) => {
    const aLong = a.distance >= 35 ? 0 : 1;
    const bLong = b.distance >= 35 ? 0 : 1;
    if (aLong !== bLong) return aLong - bLong;
    return a.distance - b.distance;
  })
  .forEach(r => addRoute(r, 0.78));

// Tier 5: Short routes < 200km, then remaining routes by distance
[...routeBySlug.values()]
  .filter(r => r.distance < 200 && !seenSlugs.has(r.slug))
  .sort((a, b) => a.distance - b.distance)
  .forEach(r => addRoute(r, 0.72));

[...routeBySlug.values()]
  .filter(r => !seenSlugs.has(r.slug))
  .sort((a, b) => a.distance - b.distance)
  .forEach(r => addRoute(r, 0.65));

const cityNameMap = new Map(cities.map(c => [c.slug, c.name]));
const sitemap2Urls = priorityRoutes.slice(0, MAX_SITEMAP_ROUTES).map(({ route, priority }) => {
  const fromName = cityNameMap.get(route.from) || route.from;
  const toName = cityNameMap.get(route.to) || route.to;
  return {
    url: `${DOMAIN}/routes/${route.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: 'monthly',
    priority,
    imageTitle: `${fromName} to ${toName} Cab Service (${route.distance} km) — NK Cab & Taxi`,
    imageCaption: `One-way & round-trip AC cab from ${fromName} to ${toName} with verified driver by NK Cab & Taxi.`,
  };
});
console.log(`✓ Selected ${sitemap2Urls.length} priority routes for sitemap (from ${routes.length} total)`);

const ROUTE_CHUNK_SIZE = 800;
const routeChunks = [];
for (let i = 0; i < sitemap2Urls.length; i += ROUTE_CHUNK_SIZE) {
  routeChunks.push(sitemap2Urls.slice(i, i + ROUTE_CHUNK_SIZE));
}
routeChunks.forEach((chunk, idx) => {
  const fileName = idx === 0 ? '2.xml' : `2_${idx}.xml`;
  fs.writeFileSync(path.join(sitemapDir, fileName), buildSitemapXml(chunk));
  console.log(`✓ Generated public/sitemap/${fileName} (${chunk.length} links)`);
});
console.log(`✓ Routes split into ${routeChunks.length} sitemap chunks`);





// --- Sitemap 3: Tours + Blogs (indexable editorial pages; noindex /kolkata/[area] excluded) ---
const tourPages = toursData.map(tour => ({
  url: `${DOMAIN}/tours/${tour.slug}`,
  lastModified: LAST_MODIFIED,
  changeFrequency: 'monthly',
  priority: 0.8,
  imageTitle: `${tour.name || tour.slug} Tour Cab Package — NK Cab & Taxi`,
}));
const blogPages = blogsData.map(blog => ({
  url: `${DOMAIN}/blog/${blog.slug}`,
  lastModified: LAST_MODIFIED,
  changeFrequency: 'monthly',
  priority: 0.75,
  imageTitle: `${blog.title || blog.slug} — NK Cab & Taxi`,
}));
fs.writeFileSync(path.join(sitemapDir, '3.xml'), buildSitemapXml([...tourPages, ...blogPages]));
console.log('✓ Generated public/sitemap/3.xml');

// --- Sitemap 4: City service sub-pages (strictly matches isCityServiceIndexable rules) ---
const HUB_CITY_SLUGS = [
  'kolkata', 'ranchi', 'jamshedpur', 'dhanbad', 'bokaro', 'deoghar',
  'bhubaneswar', 'puri', 'siliguri', 'darjeeling', 'howrah', 'durgapur', 'asansol',
  'patna', 'varanasi',
];
const PRIORITY_SERVICE_CITY_SET = new Set([
  'kolkata', 'howrah', 'kolkata-airport', 'siliguri', 'darjeeling', 'kalimpong',
  'durgapur', 'asansol', 'bardhaman', 'kharagpur', 'haldia', 'malda', 'digha',
  'mandarmani', 'bolpur-shantiniketan', 'shantiniketan', 'murshidabad', 'kalyani',
  'krishnanagar', 'barasat', 'midnapore', 'bankura', 'purulia', 'cooch-behar',
  'jalpaiguri', 'mayapur', 'gangasagar', 'ranchi', 'jamshedpur', 'dhanbad',
  'bokaro', 'deoghar', 'hazaribagh', 'bhubaneswar', 'puri', 'cuttack', 'rourkela',
  'sambalpur', 'konark', 'berhampur', 'patna', 'gaya', 'bodh-gaya', 'rajgir',
  'muzaffarpur', 'varanasi', 'prayagraj',
]);
const AIRPORT_CATCHMENT_SET = new Set([
  'kolkata', 'howrah', 'kolkata-airport', 'dum-dum', 'barasat', 'siliguri',
  'darjeeling', 'durgapur', 'asansol', 'ranchi', 'jamshedpur', 'deoghar',
  'bhubaneswar', 'puri', 'cuttack', 'patna', 'gaya', 'bodh-gaya', 'varanasi', 'prayagraj',
]);
const sitemap4Urls = [];
for (const city of cities) {
  if (REDIRECTED_CITIES.includes(city.slug) || DELEGATED_CITIES.has(city.slug)) continue;
  const isTopCity = TOP_PRIORITY_CITIES.includes(city.slug);
  const isHubCity = HUB_CITY_SLUGS.includes(city.slug);
  const isPriorityServiceCity = city.type === 'hub' || PRIORITY_SERVICE_CITY_SET.has(city.slug);
  const isAirportCity = Boolean(city.airport) || AIRPORT_CATCHMENT_SET.has(city.slug);

  for (const serviceType of CITY_SERVICE_TYPES) {
    if ((serviceType === 'local' || serviceType === 'airport-transfer') && KOLKATA_LOCAL_DELEGATED.has(city.slug)) {
      continue;
    }
    const indexable = serviceType === 'airport-transfer' ? isAirportCity : isPriorityServiceCity;
    if (!indexable) continue;
    sitemap4Urls.push({
      url: `${DOMAIN}/${city.state}/${city.slug}/${serviceType}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: isHubCity ? 0.82 : isTopCity ? 0.75 : 0.68,
      imageTitle: `${city.name} ${serviceType.replace(/-/g, ' ')} cab — NK Cab & Taxi`,
    });
  }
}
fs.writeFileSync(path.join(sitemapDir, '4.xml'), buildSitemapXml(sitemap4Urls));
console.log(`✓ Generated public/sitemap/4.xml (${sitemap4Urls.length} links)`);

// --- Sitemap 5 omitted: /routes/[route]/[vehicle] pages are marked noindex,follow ---
// Excluding them prevents Google Search Console "Submitted URL marked 'noindex'" errors.

// ─── 6. Generate sitemap_index.xml (auto-discover all generated sitemaps) ───
// Dynamically scan the sitemapDir for all .xml files so we never miss any.
const generatedSitemapFiles = fs.readdirSync(sitemapDir)
  .filter(f => f.endsWith('.xml'))
  .sort((a, b) => {
    const numA = parseInt(a.replace('.xml', ''), 10);
    const numB = parseInt(b.replace('.xml', ''), 10);
    return numA - numB;
  });

let indexXml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
indexXml += `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;
for (const sitemapFile of generatedSitemapFiles) {
  indexXml += `  <sitemap>\n`;
  indexXml += `    <loc>${DOMAIN}/sitemap/${sitemapFile}</loc>\n`;
  indexXml += `    <lastmod>${LAST_MODIFIED}</lastmod>\n`;
  indexXml += `  </sitemap>\n`;
}
indexXml += `</sitemapindex>`;
fs.writeFileSync(path.join(publicDir, 'sitemap_index.xml'), indexXml);
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), indexXml);
console.log(`✓ Generated public/sitemap_index.xml and public/sitemap.xml (${generatedSitemapFiles.length} sitemaps: ${generatedSitemapFiles.join(', ')})`);
console.log('🎉 All static sitemaps generated successfully!');

