import { Metadata } from 'next';
import { BUSINESS } from './data';

const DOMAIN = BUSINESS.domain;
const LOGO_URL = `${DOMAIN}/logo.png`;
const OG_IMAGE_URL = `${DOMAIN}/herobanner.webp`;

/**
 * Picks the longest title candidate within `maxLen` (default 60 chars)
 * and returns `{ absolute }` so layout templates do not push `<title>`
 * over SERP / Ahrefs length thresholds.
 */
export function fitTitle(candidates: string[], maxLen = 60): { absolute: string } {
  for (const candidate of candidates) {
    if (candidate.length <= maxLen) {
      return { absolute: candidate };
    }
  }
  const fallback = candidates[candidates.length - 1] || BUSINESS.name;
  if (fallback.length <= maxLen) {
    return { absolute: fallback };
  }
  return { absolute: `${fallback.slice(0, maxLen - 1).trimEnd()}…` };
}

export const BUSINESS_ENTITY_ID = `${DOMAIN}/#nk-cab-taxi`;
export const ORG_ENTITY_ID = `${DOMAIN}/#organization`;
export const BRAND_ENTITY_ID = `${DOMAIN}/#brand`;
export const WEBSITE_ENTITY_ID = `${DOMAIN}/#website`;
export const TAXI_SERVICE_ENTITY_ID = `${DOMAIN}/#taxi-service`;

const TAXICAB_WIKIDATA = 'https://www.wikidata.org/wiki/Q82650';
const CCU_AIRPORT_WIKIDATA = 'https://www.wikidata.org/wiki/Q388535';

const WIKIDATA_STATES: Record<string, string> = {
  'west bengal': 'https://www.wikidata.org/wiki/Q1356',
  jharkhand: 'https://www.wikidata.org/wiki/Q1184',
  odisha: 'https://www.wikidata.org/wiki/Q22048',
  bihar: 'https://www.wikidata.org/wiki/Q1165',
  'uttar pradesh': 'https://www.wikidata.org/wiki/Q1498',
};

const WIKIDATA_CITIES: Record<string, string> = {
  kolkata: 'https://www.wikidata.org/wiki/Q1348',
  ranchi: 'https://www.wikidata.org/wiki/Q174461',
  jamshedpur: 'https://www.wikidata.org/wiki/Q200054',
  bhubaneswar: 'https://www.wikidata.org/wiki/Q171771',
  patna: 'https://www.wikidata.org/wiki/Q80484',
  darjeeling: 'https://www.wikidata.org/wiki/Q18659',
  siliguri: 'https://www.wikidata.org/wiki/Q334547',
  howrah: 'https://www.wikidata.org/wiki/Q200234',
  varanasi: 'https://www.wikidata.org/wiki/Q79980',
  durgapur: 'https://www.wikidata.org/wiki/Q5088',
  dhanbad: 'https://www.wikidata.org/wiki/Q244159',
  cuttack: 'https://www.wikidata.org/wiki/Q207324',
};

const EAST_INDIA_AIRPORTS = [
  { name: 'Netaji Subhas Chandra Bose International Airport', iataCode: 'CCU', sameAs: CCU_AIRPORT_WIKIDATA },
  { name: 'Birsa Munda Airport', iataCode: 'IXR', sameAs: 'https://www.wikidata.org/wiki/Q2900826' },
  { name: 'Biju Patnaik Airport', iataCode: 'BBI', sameAs: 'https://www.wikidata.org/wiki/Q615370' },
  { name: 'Jay Prakash Narayan Airport', iataCode: 'PAT', sameAs: 'https://www.wikidata.org/wiki/Q2673010' },
  { name: 'Bagdogra Airport', iataCode: 'IXB', sameAs: 'https://www.wikidata.org/wiki/Q2900847' },
];

function getStateEntity(stateName: string) {
  const wikidata = WIKIDATA_STATES[stateName.toLowerCase().trim()];
  return {
    '@type': 'AdministrativeArea',
    name: stateName,
    ...(wikidata ? { sameAs: wikidata } : {}),
  };
}

function getCityEntity(cityName: string, stateName?: string, alternateNames?: string[]) {
  const wikidata = WIKIDATA_CITIES[cityName.toLowerCase().trim()];
  return {
    '@type': 'City',
    name: cityName,
    ...(wikidata ? { sameAs: wikidata } : {}),
    ...(alternateNames && alternateNames.length > 0 ? { alternateName: alternateNames } : {}),
    ...(stateName ? { containedInPlace: getStateEntity(stateName) } : {}),
  };
}

/** Trim meta descriptions at a clean word boundary so SERP snippets never break mid-word. */
export function formatMetaDescription(text: string, maxLength = 158): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLength) return clean;
  const sliced = clean.slice(0, maxLength);
  const lastSpace = sliced.lastIndexOf(' ');
  const trimmed = lastSpace > 90 ? sliced.slice(0, lastSpace) : sliced;
  return `${trimmed.replace(/[,:;.\-–—]+$/, '').trim()}.`;
}

// ═══════════════════════════════════════════════════
// GEO META HELPERS
// ═══════════════════════════════════════════════════

const STATE_CODE_MAP: Record<string, string> = {
  'west-bengal': 'IN-WB', 'jharkhand': 'IN-JH', 'odisha': 'IN-OR',
  'bihar': 'IN-BR', 'uttar-pradesh': 'IN-UP', 'assam': 'IN-AS', 'sikkim': 'IN-SK',
  'chhattisgarh': 'IN-CT', 'meghalaya': 'IN-ML', 'tripura': 'IN-TR',
};

export function getCityGeoMeta(cityName: string, stateSlug: string, lat?: number, lng?: number) {
  const stateCode = STATE_CODE_MAP[stateSlug] || 'IN';
  return {
    'geo.region': stateCode,
    'geo.placename': cityName,
    'geo.position': lat && lng ? `${lat};${lng}` : '',
    'ICBM': lat && lng ? `${lat}, ${lng}` : '',
  };
}

// ═══════════════════════════════════════════════════
// PAGE METADATA GENERATORS
// ═══════════════════════════════════════════════════

export function generateHomePageMetadata(): Metadata {
  return {
    // `absolute` prevents layout template from appending again
    title: { absolute: 'Best Cab Service in Kolkata | Outstation & Airport | NK Cab' },
    description: `Best cab service in Kolkata — 24/7 CCU airport, local 4hr/8hr & one-way outstation taxis. Surge-free AC Sedan, Ertiga & Innova. Call ${BUSINESS.phone}.`,
    alternates: {
      canonical: `${DOMAIN}/`,
      languages: {
        'en-IN': `${DOMAIN}/`,
        'x-default': `${DOMAIN}/`,
      },
    },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      siteName: 'NK Cab & Taxi',
      title: 'NK Cab & Taxi | East India One-Way Drop Taxi Specialist Since 2019',
      description: `Cab and taxi service from Kolkata across West Bengal, Jharkhand, Odisha and Bihar. One-way trips, airport transfers, local packages and route-specific quotations. Call ${BUSINESS.phone}.`,
      images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: 'NK Cab & Taxi — Premium Cab Service in Kolkata with Howrah Bridge in background' }],
      url: `${DOMAIN}/`,
    },
    twitter: {
      card: 'summary_large_image',
      title: 'NK Cab & Taxi | One-Way Drop Specialist | East India Since 2019',
      description: `One-way and round-trip cab service from Kolkata with AC Sedan, SUV and Innova options. Share your route and travel date for a quotation. Call ${BUSINESS.phone}.`,
      images: [OG_IMAGE_URL],
    },
    other: {
      thumbnail: OG_IMAGE_URL,
    },
  };
}

// ═══════════════════════════════════════════════════
// ROUTE KEYWORD GENERATOR — typo/variant coverage
// ═══════════════════════════════════════════════════
export function generateRouteKeywords(
  fromName: string, toName: string,
  fromAlternateNames?: string[], toAlternateNames?: string[]
): string[] {
  const f = fromName.toLowerCase();
  const t = toName.toLowerCase();
  const fSlug = f.replace(/\s+/g, '');
  const tSlug = t.replace(/\s+/g, '');
  const fDash = f.replace(/\s+/g, '-');
  const tDash = t.replace(/\s+/g, '-');

  const base: string[] = [
    // Standard forms
    `${fromName} to ${toName} cab`, `${fromName} to ${toName} taxi`,
    `${fromName} to ${toName} car`, `${fromName} ${toName} cab`,
    `${fromName} to ${toName} cab service`, `${fromName} to ${toName} taxi service`,
    `book cab ${fromName} to ${toName}`, `book taxi ${fromName} to ${toName}`,
    `${fromName} to ${toName} innova cab`, `${fromName} to ${toName} suv cab`,
    `${fromName} to ${toName} sedan cab`, `${fromName} to ${toName} one way cab`,
    `${fromName} to ${toName} round trip`, `cab from ${fromName} to ${toName}`,
    `taxi from ${fromName} to ${toName}`, `outstation cab ${fromName} to ${toName}`,
    `${fromName} to ${toName} cab fare`, `${fromName} to ${toName} cab price`,
    `${fromName} to ${toName} cab rate`, `${fromName} to ${toName} cab booking`,
    // Typo / concatenated variants (very important for mistyped searches)
    `${fSlug}to${tSlug} cab`, `${fSlug}to${tSlug} taxi`,
    `${fSlug} to ${toName} cab`, `${fromName} to ${tSlug} cab`,
    `${fromName}to${toName} cab`, `${fromName}to${toName} taxi`,
    `${fDash}to${tDash} cab`, `${fDash} to ${toName} taxi`,
    // NOTE: Reverse route keywords removed — they belong on the reverse route page only.
  ];

  // Add alternate name variants
  if (fromAlternateNames) {
    for (const alt of fromAlternateNames.slice(0, 3)) {
      base.push(`${alt} to ${toName} cab`, `${alt} to ${toName} taxi`);
    }
  }
  if (toAlternateNames) {
    for (const alt of toAlternateNames.slice(0, 3)) {
      base.push(`${fromName} to ${alt} cab`, `${fromName} to ${alt} taxi`);
    }
  }

  return base;
}

export function generateRouteMetadata(
  fromName: string, toName: string, distance: number, slug?: string,
  fromAlternateNames?: string[], toAlternateNames?: string[]
): Metadata {
  const routeSlug = slug || `${fromName.toLowerCase().replace(/\s+/g, '-')}-to-${toName.toLowerCase().replace(/\s+/g, '-')}`;

  // Deterministic hash → selects different template per route pair
  const nameHash = (fromName + toName).split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const tv = nameHash % 4; // title variant
  const dv = nameHash % 6; // description variant

  const altWords: string[] = [];
  if (fromAlternateNames && fromAlternateNames.length > 0) altWords.push(...fromAlternateNames);
  if (toAlternateNames && toAlternateNames.length > 0) altWords.push(...toAlternateNames);
  const altSuffix = altWords.length > 0 ? ` Also: ${altWords.slice(0, 2).join(', ')}.` : '';

  // 4 structurally different title templates — avoids identical <title> across all route pages.
  // POSITIONING: this site is the OUTSTATION / ONE-WAY DROP specialist brand.
  // Title phrasing is deliberately distinct from generic "cab service" patterns
  // so search engines see two clearly differentiated sites, not mirrors.
  const pairLen = fromName.length + toName.length;
  const titles = [
    pairLen <= 22 ? `${fromName} to ${toName} Cab, Taxi & Car Rental | One-Way` : `${fromName} to ${toName} Cab, Taxi & Car Rental`,
    `${fromName} to ${toName} One-Way Cab & Taxi | Drop Car Rental`,
    `Cab, Taxi & Car Rental from ${fromName} to ${toName} | ${distance} km`,
    `${fromName}–${toName} Cab & Car Rental | Sedan, Innova & SUV 24/7`,
  ];
  const title = titles[tv];

  // 6 structurally different description templates — uniquifies meta across route pages.
  const descs = [
    formatMetaDescription(`Book an AC cab, taxi or car rental from ${fromName} to ${toName} (${distance} km).${altSuffix} Pay one side only on drops — budget Sedan & Innova 24/7. Call ${BUSINESS.phone}.`),
    formatMetaDescription(`${fromName} to ${toName} drop cab, taxi & car rental — get an upfront WhatsApp quote.${altSuffix} Fuel + driver included, zero surge. Call ${BUSINESS.phone}.`),
    formatMetaDescription(`Economical one-way cab & car rental from ${fromName} to ${toName} (${distance} km).${altSuffix} Sedan, Ertiga SUV & Innova Crysta available 24/7. Call ${BUSINESS.phone}.`),
    formatMetaDescription(`Outstation cab & taxi from ${fromName} to ${toName}.${altSuffix} Doorstep pickup, highway driver & AC car rental for drops or round trips. Call ${BUSINESS.phone}.`),
    formatMetaDescription(`${fromName} to ${toName} cab, taxi & Innova rental — one-way or round trip.${altSuffix} Transparent fare, zero night halt on drops. Call ${BUSINESS.phone}.`),
    formatMetaDescription(`Intercity cab & car rental from ${fromName} to ${toName} (${distance} km).${altSuffix} Pay single-direction fare on one-way drops with verified drivers. Call ${BUSINESS.phone}.`),
  ];
  const desc = descs[dv];

  // keywords intentionally omitted — Google ignores meta keywords (deprecated since 2009)
  return {
    title,
    description: desc,
    openGraph: {
      title: `${fromName} to ${toName} One-Way Taxi | ${BUSINESS.name}`,
      description: `One-way drop cab ${fromName} to ${toName}. ${distance} km, Sedan & SUV options. Pay one side only. Call ${BUSINESS.phone}`,
      type: 'website',
      siteName: BUSINESS.name,
      url: `${DOMAIN}/routes/${routeSlug}/`,
      locale: 'en_IN',
      images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: `${fromName} to ${toName} One-Way Drop Taxi - ${BUSINESS.name}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${fromName} to ${toName} One-Way Taxi | Drop 24/7`,
      description: `One-way outstation taxi ${fromName}–${toName}. ${distance} km. No return charge. Call ${BUSINESS.phone}`,
      images: [OG_IMAGE_URL],
    },
    alternates: { canonical: `${DOMAIN}/routes/${routeSlug}/` },
    other: {
      thumbnail: OG_IMAGE_URL,
    },
  };
}

// Hub city keyword banks for geo-specific ranking
const HUB_CITY_KEYWORDS: Record<string, string[]> = {
  'ranchi': [
    'cab service in ranchi', 'ranchi taxi service', 'ranchi cab booking', 'taxi in ranchi',
    'ranchi airport cab', 'ranchi airport taxi', 'birsa munda airport cab', 'cab near me ranchi',
    'ranchi to kolkata cab', 'ranchi to jamshedpur cab', 'ranchi to deoghar cab',
    'ranchi to patna cab', 'ranchi outstation cab', 'ranchi local taxi', 'ranchi one way cab',
    'book cab ranchi', 'best cab service ranchi', 'cheapest taxi ranchi', 'ranchi car rental',
    'ranchi innova cab', 'ranchi suv taxi', 'ranchi cab rate per km', '24 hour taxi ranchi',
    'ranchi to bokaro cab', 'ranchi to dhanbad taxi', 'ranchi to hazaribagh cab',
    'taxi near me ranchi jharkhand', 'cab booking online ranchi', 'ac cab ranchi',
  ],
  'jamshedpur': [
    'cab service in jamshedpur', 'jamshedpur taxi service', 'jamshedpur cab booking',
    'taxi in jamshedpur', 'tatanagar cab service', 'tatanagar taxi', 'cab near me jamshedpur',
    'jamshedpur to kolkata cab', 'jamshedpur to ranchi cab', 'jamshedpur to kolkata airport cab',
    'jamshedpur outstation cab', 'jamshedpur local taxi', 'jamshedpur one way cab',
    'book cab jamshedpur', 'best cab service jamshedpur', 'cheapest taxi jamshedpur',
    'jamshedpur car rental', 'jamshedpur innova cab', 'jamshedpur to deoghar cab',
    'jamshedpur to dhanbad cab', 'jamshedpur to bokaro cab', '24 hour taxi jamshedpur',
    'taxi near me jamshedpur jharkhand', 'cab booking online jamshedpur', 'ac cab jamshedpur',
    'jamshedpur to patna cab', 'jamshedpur to howrah cab', 'jamshedpur cab rate per km',
  ],
  'bhubaneswar': [
    'cab service in bhubaneswar', 'bhubaneswar taxi service', 'bhubaneswar cab booking',
    'taxi in bhubaneswar', 'bhubaneswar airport cab', 'biju patnaik airport cab',
    'bhubaneswar to puri cab', 'bhubaneswar to konark cab', 'bhubaneswar outstation cab',
    'bhubaneswar local taxi', 'bhubaneswar one way cab', 'book cab bhubaneswar',
    'best cab service bhubaneswar', 'cheapest taxi bhubaneswar', 'bhubaneswar car rental',
    'bhubaneswar to cuttack cab', 'bhubaneswar to kolkata cab', 'bhubaneswar innova cab',
    '24 hour taxi bhubaneswar', 'bhubaneswar cab rate per km', 'cab near me bhubaneswar',
    'taxi near me bhubaneswar odisha', 'cab booking online bhubaneswar', 'ac cab bhubaneswar',
    'bhubaneswar to rourkela cab', 'bhubaneswar to berhampur cab', 'bhubaneswar suv taxi',
  ],
  'kolkata': [
    // Primary keywords (highest volume)
    'NK Cab & Taxi', 'kolkata cab', 'kolkata taxi', 'kolkata taxi service',
    'cab service in kolkata', 'taxi service in kolkata', 'cab in kolkata', 'taxi in kolkata',
    'kolkata car rental', 'car rental in kolkata', 'car rental kolkata', 'car hire kolkata',
    'cab booking kolkata', 'taxi booking kolkata', 'book cab kolkata', 'book taxi kolkata',
    'kolkata cab booking', 'kolkata taxi booking', 'online cab booking kolkata',
    'best cab service in kolkata', 'best taxi service in kolkata', 'best cab kolkata',
    'best taxi kolkata', 'top cab service kolkata', 'top taxi service kolkata',
    // Near me variations
    'cab near me kolkata', 'taxi near me kolkata', 'cab service near me kolkata',
    'taxi service near me', 'cab near me', 'taxi near me', 'book cab near me kolkata',
    'cab near me kolkata west bengal', 'taxi near me kolkata west bengal',
    // Innova & vehicle-specific (HIGH VOLUME — competitors rank for these)
    'innova cab in kolkata', 'innova cab kolkata', 'kolkata innova cab',
    'kolkata innova crysta cab', 'innova crysta on rent kolkata', 'innova on rent kolkata',
    'toyota innova cab kolkata', 'innova hire kolkata', 'book innova kolkata',
    'suv cab kolkata', 'kolkata suv cab', 'kolkata suv taxi', 'ertiga cab kolkata',
    'kolkata ertiga cab', 'sedan cab kolkata', 'swift dzire kolkata',
    'tempo traveller kolkata', 'kolkata tempo traveller', '12 seater tempo kolkata',
    'luxury car rental kolkata', 'fortuner on rent kolkata', 'sedan on rent kolkata',
    'suv on rent kolkata', 'ac cab kolkata', 'clean cab kolkata',
    // Airport keywords
    'kolkata airport taxi', 'kolkata airport cab', 'kolkata airport cab service',
    'kolkata airport taxi service', 'ccu airport cab', 'ccu airport taxi',
    'netaji subhash chandra bose airport cab', 'netaji subhash airport cab',
    'dum dum airport cab', 'dum dum airport taxi', 'kolkata airport pickup', 
    'kolkata airport drop', 'kolkata airport transfer', 'cab from kolkata airport',
    'taxi from kolkata airport', 'kolkata to airport cab', 'airport cab service kolkata',
    'airport taxi service kolkata', 'airport innova kolkata', 'airport cab 24/7 kolkata',
    // Service type keywords
    'kolkata outstation cab', 'outstation cab kolkata', 'outstation taxi kolkata',
    'kolkata one way cab', 'one way cab kolkata', 'one way taxi kolkata',
    'kolkata local taxi', 'local cab kolkata', 'local taxi kolkata',
    'kolkata round trip cab', 'round trip taxi kolkata', 'intercity cab kolkata',
    'kolkata cab for outstation', 'kolkata hourly cab', 'hourly taxi kolkata',
    // Area-specific keywords (HIGH LOCAL VALUE)
    'howrah cab', 'howrah taxi', 'howrah cab service', 'howrah taxi service',
    'salt lake cab', 'salt lake taxi', 'salt lake cab service', 'bidhannagar cab',
    'new town cab', 'new town taxi', 'new town kolkata cab', 'rajarhat cab',
    'park street taxi kolkata', 'park street cab', 'dum dum cab', 'dum dum taxi',
    'ballygunge cab', 'gariahat cab', 'tollygunge cab', 'behala cab',
    'barasat cab', 'jadavpur cab', 'esplanade cab', 'sealdah cab',
    'howrah station cab', 'sealdah station cab', 'kolkata station cab',
    'ultadanga cab', 'maniktala cab', 'shyambazar cab', 'lake town cab',
    'vip road cab kolkata', 'em bypass cab', 'alipore cab', 'south kolkata cab',
    'north kolkata cab', 'east kolkata cab', 'central kolkata cab',
    'garia cab', 'narendrapur cab', 'joka cab', 'thakurpukur cab',
    'belghoria cab', 'barrackpore cab', 'sodepur cab', 'titagarh cab',
    'kalyani cab', 'naihati cab', 'bandel cab', 'chinsurah cab',
    // Route-specific keywords (HIGH VOLUME)
    'kolkata to darjeeling cab', 'kolkata to puri cab', 'kolkata to digha cab',
    'kolkata to siliguri cab', 'kolkata to jamshedpur cab', 'kolkata to ranchi cab',
    'kolkata to mandarmani cab', 'kolkata to gangasagar cab', 'kolkata to sundarbans cab',
    'kolkata to mayapur cab', 'kolkata to durgapur cab', 'kolkata to asansol cab',
    'kolkata to shantiniketan cab', 'kolkata to bhubaneswar cab', 'kolkata to konark cab',
    'kolkata to bakkhali cab', 'kolkata to tajpur cab', 'kolkata to medinipur cab',
    'kolkata to kharagpur cab', 'kolkata to haldia cab', 'kolkata to deoghar cab',
    'kolkata to darjeeling innova', 'kolkata to puri innova', 'kolkata to digha innova',
    'kolkata to siliguri innova cab', 'kolkata to jamshedpur innova',
    // Wedding & corporate keywords
    'wedding car rental kolkata', 'wedding car kolkata', 'shaadi car kolkata',
    'baraat car kolkata', 'decorated car kolkata', 'corporate cab kolkata',
    'corporate car rental kolkata', 'office cab kolkata', 'employee transport kolkata',
    'gst cab invoice kolkata', 'monthly car rental kolkata',
    // Pricing keywords
    'kolkata cab fare', 'kolkata taxi fare', 'kolkata cab rate per km',
    'kolkata taxi rate', 'kolkata cab price', 'kolkata taxi price',
    'cheap cab kolkata', 'cheapest cab kolkata', 'cheapest taxi kolkata',
    'affordable cab kolkata', 'affordable taxi kolkata', 'low cost cab kolkata',
    'kolkata cab charges', 'kolkata cab fare per km', 'kolkata cab fare chart',
    'cab fare chart kolkata', 'kolkata taxi fare chart',
    // Action keywords
    'hire cab kolkata', 'hire taxi kolkata', 'rent car kolkata',
    'book online cab kolkata', 'cab booking online kolkata',
    'call cab kolkata', 'whatsapp cab booking kolkata',
    // Time-specific keywords
    '24 hour taxi kolkata', '24x7 cab kolkata', '24/7 cab service kolkata',
    'midnight cab kolkata', 'early morning cab kolkata', 'late night cab kolkata',
    'night taxi kolkata', 'early morning flight cab kolkata',
    // Comparison keywords
    'kolkata cab vs ola', 'kolkata cab vs uber', 'better than ola kolkata',
    'better than uber kolkata', 'no surge cab kolkata', 'fixed rate cab kolkata',
    'ola alternative kolkata', 'uber alternative kolkata', 'rapido alternative kolkata',
    // Feature keywords
    'ac cab kolkata', 'reliable cab kolkata', 'safe taxi kolkata',
    'gps tracked cab kolkata', 'verified driver cab kolkata', 'sanitized cab kolkata',
    // Festival keywords
    'durga puja cab kolkata', 'diwali cab kolkata', 'puja cab kolkata',
    'festival cab kolkata', 'pandal hopping cab kolkata', 'kali puja cab kolkata',
    // Question-format (People Also Ask)
    'how to book cab in kolkata', 'which is best cab service in kolkata',
    'NK Cab & Taxi number', 'cab service contact number kolkata',
    'cheapest cab service in kolkata', 'best car rental kolkata',
    'innova on rent near me kolkata', 'cab near me now kolkata',
  ],
  'siliguri': [
    'cab service in siliguri', 'siliguri taxi service', 'siliguri cab booking',
    'taxi in siliguri', 'cab in siliguri', 'siliguri car rental', 'car rental siliguri',
    'bagdogra airport cab', 'bagdogra airport taxi', 'siliguri to darjeeling cab',
    'siliguri to gangtok cab', 'siliguri to kalimpong cab', 'siliguri to mirik cab',
    'siliguri outstation cab', 'siliguri local taxi', 'best cab service siliguri',
    'siliguri to kolkata cab', 'njp station cab', 'new jalpaiguri cab service',
    'siliguri car rental', 'taxi near me siliguri', '24 hour taxi siliguri',
    'siliguri innova cab', 'siliguri suv taxi', 'siliguri cab rate per km',
    'book cab siliguri', 'cheap cab siliguri', 'affordable taxi siliguri',
    'siliguri to sikkim cab', 'siliguri to nepal cab', 'siliguri to bhutan cab',
  ],
  'dhanbad': [
    'cab service in dhanbad', 'dhanbad taxi service', 'dhanbad cab booking',
    'taxi in dhanbad', 'cab in dhanbad', 'dhanbad car rental', 'car rental dhanbad',
    'dhanbad to kolkata cab', 'dhanbad to ranchi cab', 'dhanbad to deoghar cab',
    'dhanbad outstation cab', 'dhanbad local taxi', 'best cab service dhanbad',
    'dhanbad car rental', 'taxi near me dhanbad', '24 hour taxi dhanbad',
    'dhanbad to jamshedpur cab', 'dhanbad to bokaro cab', 'dhanbad cab rate per km',
    'dhanbad innova cab', 'dhanbad suv taxi', 'book cab dhanbad',
    'cheap cab dhanbad', 'cab near me dhanbad', 'affordable taxi dhanbad',
  ],
};

export function generateCityMetadata(cityName: string, stateName: string): Metadata {
  const stateSlug = stateName.toLowerCase().replace(/\s+/g, '-');
  const citySlug = cityName.toLowerCase().replace(/\s+/g, '-');
  const isKolkata = citySlug === 'kolkata';


  // City-specific meta descriptions — 30+ individual city entries + 4 type-specific fallbacks
  // This eliminates the single generic template that was applied to 109/119 cities
  const cityDescs: Record<string, string> = {
    // ── Major Hubs (hand-crafted, all ≤155 chars) ──
    'kolkata':             `★4.8 cab in Kolkata. Outstation best rates | Airport transfer | Local hire. Dzire, Ertiga, Innova. Salt Lake, Howrah. No surge. Call ${BUSINESS.phone}`,
    'ranchi':              `★4.8 cab in Ranchi. Birsa Munda Airport transfer | Kolkata, Jamshedpur routes. Innova, SUV, Sedan 24/7. Call ${BUSINESS.phone}`,
    'jamshedpur':          `★4.8 cab in Jamshedpur. Kolkata & Ranchi routes. Tatanagar taxi — AC Sedan & Innova. 24/7. WhatsApp pe fare mangiye. Call ${BUSINESS.phone}`,
    'bhubaneswar':         `★4.8 cab in Bhubaneswar. Airport transfer | Puri & Konark drops. Dzire, Ertiga, Innova 24/7. Call ${BUSINESS.phone}`,
    'siliguri':            `★4.8 cab in Siliguri. Bagdogra Airport transfer. Darjeeling (90km), Gangtok (120km). Dzire, Ertiga, Innova. 24/7. Call ${BUSINESS.phone}`,
    'darjeeling':          `★4.8 cab in Darjeeling. Local hire | Tiger Hill, Toy Train, Tea Garden tours. Siliguri route. Innova certified. Call ${BUSINESS.phone}`,
    'dhanbad':             `★4.8 cab in Dhanbad. Kolkata, Ranchi, Deoghar routes. AC Sedan, Innova. 24/7. WhatsApp pe fare mangiye. Call ${BUSINESS.phone}`,
    'bokaro':              `★4.8 cab in Bokaro. Ranchi, Dhanbad, Kolkata routes. Bokaro Steel City taxi. AC Sedan & SUV. Call ${BUSINESS.phone}`,
    'deoghar':             `★4.8 cab in Deoghar. Baidyanath Dham taxi. Ranchi & Kolkata routes. No surge during Shravan. Innova & Sedan. Call ${BUSINESS.phone}`,
    'puri':                `★4.8 cab in Puri. Jagannath Temple & Konark taxi. Bhubaneswar drop. Dzire, Ertiga, Innova Crysta. 24/7. Call ${BUSINESS.phone}`,
    // ── West Bengal Cities ──
    'durgapur':            `★4.8 cab in Durgapur. Kolkata & Asansol routes. Steel city taxi — DPL, City Centre, Benachity. Sedan, SUV, Innova. Call ${BUSINESS.phone}`,
    'asansol':             `★4.8 cab in Asansol. Kolkata, Durgapur, Dhanbad routes. AC Sedan, SUV. Burnpur, Kulti, Raniganj. 24/7. Call ${BUSINESS.phone}`,
    'howrah':              `★4.8 cab in Howrah. Howrah Station taxi, Kolkata & Airport transfer. Sibpur, Belur Math, Shalimar. AC Dzire, Innova. Call ${BUSINESS.phone}`,
    'kharagpur':           `★4.8 cab in Kharagpur. Kolkata & Bhubaneswar routes. IIT Kharagpur area. Sedan, SUV 24/7. Digha, Odisha route. Call ${BUSINESS.phone}`,
    'bardhaman':           `★4.8 cab in Bardhaman. Kolkata & Durgapur routes. Bardhaman University area. Sedan & SUV. 24/7 taxi. Call ${BUSINESS.phone}`,
    'haldia':              `★4.8 cab in Haldia. Kolkata (130km) & Digha (100km) drops. Haldia Port, HOC, IOCL plant area taxi. Sedan, SUV. 24/7. Call ${BUSINESS.phone}`,
    'midnapore':           `★4.8 cab in Midnapore. Kolkata & Digha routes. Medical College area. Outstation, local taxi. Sedan & Innova. 24/7. Call ${BUSINESS.phone}`,
    'digha':               `★4.8 cab in Digha. Kolkata (185km) & Mandarmani (45km) drops. Beach resort taxi — hotel pickup, sightseeing. Dzire, Ertiga. Call ${BUSINESS.phone}`,
    'mandarmani':          `★4.8 cab in Mandarmani. Kolkata & Digha routes. Resort pickup, Tajpur & Shankarpur sightseeing. AC Sedan & SUV. 24/7. Call ${BUSINESS.phone}`,
    'bolpur-shantiniketan':`★4.8 cab in Shantiniketan. Kolkata (155km) drop. Visva-Bharati, Baul Mela. Heritage sightseeing taxi. Sedan & Innova. 24/7. Call ${BUSINESS.phone}`,
    'sundarbans':          `★4.8 cab to Sundarbans. Godkhali ghat (120km from Kolkata). Tiger reserve, Sajnekhali WLS. Sedan & SUV. 24/7. Call ${BUSINESS.phone}`,
    'mayapur':             `★4.8 cab to Mayapur. Kolkata (130km) drop. ISKCON temple complex taxi. Nabadwip ferry ghat route. Dzire, Ertiga. Call ${BUSINESS.phone}`,
    'gangasagar':          `★4.8 cab to Gangasagar. Kolkata (135km) to Kachuberia ghat. Makar Sankranti cab. No surge. Sedan & SUV. Call ${BUSINESS.phone}`,
    'bishnupur':           `★4.8 cab to Bishnupur. Kolkata (200km) drop. Terracotta temples, Baluchari saree market. Heritage tour. Sedan, Innova. Call ${BUSINESS.phone}`,
    'kolkata-airport':     `★4.8 Kolkata Airport cab. Flight tracking, meet & greet. Salt Lake, Howrah, New Town area pickups. AC Sedan & Innova. Call ${BUSINESS.phone}`,
    'salt-lake-kolkata':   `★4.8 cab in Salt Lake (Bidhannagar). Sector V IT hub, City Centre. CCU airport transfer. Kolkata outstation, local. Dzire, Innova. Call ${BUSINESS.phone}`,
    'new-town-kolkata':    `★4.8 cab in New Town (Rajarhat). Eco Park, Biswa Bangla. IT sector, Action Area I-III. Airport transfer. Sedan, SUV. 24/7. Call ${BUSINESS.phone}`,
    'barasat':             `★4.8 cab in Barasat. Kolkata, Basirhat, Bongaon routes. NH35 corridor. Barasat court, Jagaddal. AC Sedan. 24/7. Call ${BUSINESS.phone}`,
    // ── Odisha Cities ──
    'cuttack':             `★4.8 cab in Cuttack. Bhubaneswar & Puri drops. Barabati Fort, Cuttack Chandi temple taxi. AC Sedan & SUV. 24/7. Call ${BUSINESS.phone}`,
    'rourkela':            `★4.8 cab in Rourkela. Bhubaneswar & Ranchi routes. SAIL plant, RSP colony, Bondamunda. Sedan & Innova. 24/7. Call ${BUSINESS.phone}`,
    'berhampur':           `★4.8 cab in Berhampur. Bhubaneswar & Puri routes. Gopalpur beach, Silk market. Thakurani temple taxi. AC Sedan. 24/7. Call ${BUSINESS.phone}`,
    'konark':              `★4.8 cab to Konark. Puri, Bhubaneswar & Kolkata drops. UNESCO Sun Temple taxi. Chandrabhaga beach. Dzire, Innova. Call ${BUSINESS.phone}`,
    // ── Jharkhand Cities ──
    'hazaribagh':          `★4.8 cab in Hazaribagh. Ranchi & Dhanbad routes. Hazaribagh National Park, Canary Hill. Sedan & SUV. 24/7. Call ${BUSINESS.phone}`,
    'giridih':             `★4.8 cab in Giridih. Ranchi (160km) & Dhanbad (90km) drops. Parasnath pilgrimage, Usri Falls. Sedan & SUV. 24/7. Call ${BUSINESS.phone}`,
    'netarhat':            `★4.8 cab to Netarhat. Ranchi (156km) drop. Sunrise point, Lodh Falls, Betla NP. Hill station cab. Innova certified. Call ${BUSINESS.phone}`,
    // ── Bihar Cities ──
    'patna':               `★4.8 cab in Patna. Gaya, Varanasi, Bodh Gaya routes. Patna Sahib, Gandhi Maidan, AIIMS area. AC Sedan, Innova. 24/7. Call ${BUSINESS.phone}`,
    'gaya':                `★4.8 cab in Gaya. Bodh Gaya, Patna, Rajgir routes. Gaya Airport (GAY) transfers. Vishnupad temple. Sedan & SUV. Call ${BUSINESS.phone}`,
    'bodh-gaya':           `★4.8 cab in Bodh Gaya. Gaya Airport, Rajgir, Nalanda routes. Mahabodhi Temple, Buddhist circuit. Sedan & Innova. Call ${BUSINESS.phone}`,
    'nalanda':             `★4.8 cab to Nalanda. Patna, Rajgir, Bodh Gaya routes. University ruins, Bihar Sharif. Buddhist circuit cab. Sedan. Call ${BUSINESS.phone}`,
    'rajgir':              `★4.8 cab to Rajgir. Patna, Bodh Gaya, Nalanda routes. Vishwa Shanti Stupa, hot springs. Buddhist tour. Sedan & SUV. Call ${BUSINESS.phone}`,
    // ── Uttar Pradesh Cities ──
    'varanasi':            `★4.8 cab in Varanasi. Kolkata, Patna, Sarnath (10km) routes. Kashi Vishwanath, Ganga Aarti. Ghats taxi. 24/7. Call ${BUSINESS.phone}`,
    'prayagraj':           `★4.8 cab in Prayagraj. Varanasi, Lucknow routes. Triveni Sangam, Anand Bhavan. Maha Kumbh taxi. Book early. Call ${BUSINESS.phone}`,
  };

  // 4 type-specific fallback templates — for remaining cities not in the map above
  // OUTSTATION/DROP positioning — distinct from generic city-service copy
  function getCityFallbackDesc(slug: string, name: string): string {
    const hash = slug.split('').reduce((a, c) => a + c.charCodeAt(0), 0) % 4;
    const templates = [
      `One-way drop taxi in ${name}. Intercity & airport drops at competitive rates. Pay one side only — driver returns empty, you don't pay. AC Sedan, SUV, Innova. Call ${BUSINESS.phone}`,
      `Outstation cab service in ${name}. One-way drops, round trips & airport transfers at competitive rates. Fixed fare, no surge, no return charge. 24/7. Call ${BUSINESS.phone}`,
      `Book intercity drop taxi in ${name}. Door pickup, highway-experienced drivers, GPS-tracked AC cabs. Instant WhatsApp confirm: ${BUSINESS.phone}`,
      `${name} one-way taxi. Drop to any city — fuel & driver included, toll told upfront. No hidden charges. Available 24/7. Call ${BUSINESS.phone}`,
    ];
    return templates[hash];
  }

  const desc = cityDescs[citySlug] || getCityFallbackDesc(citySlug, cityName);

  // City-specific titles — OUTSTATION/DROP positioning to differentiate this brand
  // from generic "Cab Service in {city}" patterns used by other regional sites.
  const cityTitles: Record<string, string> = {
    'kolkata':             `Cab, Taxi & Car Rental in Kolkata | Local & Outstation`,
    'ranchi':              `Cab, Taxi & Car Rental in Ranchi | One-Way & Airport`,
    'jamshedpur':          `Jamshedpur Cab, Taxi & Car Rental | Outstation & Local`,
    'bhubaneswar':         `Cab, Taxi & Car Rental in Bhubaneswar | Local & Drops`,
    'siliguri':            `Cab, Taxi & Car Rental in Siliguri | Bagdogra & Hills`,
    'darjeeling':          `Darjeeling Cab, Taxi & Car Rental | Hills & Siliguri`,
    'dhanbad':             `Cab, Taxi & Car Rental in Dhanbad | Outstation & Local`,
    'puri':                `Puri Cab, Taxi & Car Rental | Temple & Konark Trips`,
    'deoghar':             `Deoghar Cab, Taxi & Car Rental | One-Way & Station`,
    'bokaro':              `Bokaro Cab, Taxi & Car Rental | Local & Outstation`,
    'durgapur':            `Durgapur Cab, Taxi & Car Rental | Outstation & Local`,
    'asansol':             `Asansol Cab, Taxi & Car Rental | One-Way & Local`,
    'howrah':              `Howrah Cab, Taxi & Car Rental | Station & Airport`,
    'cuttack':             `Cuttack Cab, Taxi & Car Rental | Outstation & Local`,
    'rourkela':            `Rourkela Cab, Taxi & Car Rental | Outstation & Local`,
    'patna':               `Cab, Taxi & Car Rental in Patna | Airport & Outstation`,
    'varanasi':            `Varanasi Cab, Taxi & Car Rental | Ghats & Outstation`,
    'prayagraj':           `Prayagraj Cab, Taxi & Car Rental | Sangam & Drops`,
    'gaya':                `Gaya Cab, Taxi & Car Rental | Airport & Bodh Gaya`,
    'bodh-gaya':           `Bodh Gaya Cab, Taxi & Car Rental | Circuit & Drops`,
    'hazaribagh':          `Hazaribagh Cab, Taxi & Car Rental | Ranchi Corridor`,
    'haldia':              `Haldia Cab, Taxi & Car Rental | Kolkata & Port Drops`,
    'konark':              `Konark Cab, Taxi & Car Rental | Puri & Coastal Route`,
  };
  function getCityFallbackTitle(slug: string, name: string): string {
    const hash = slug.split('').reduce((a, c) => a + c.charCodeAt(0), 0) % 4;
    const variants = [
      name.length > 13 ? `${name} Cab, Taxi & Car Rental | Local` : `Cab, Taxi & Car Rental in ${name} | Outstation`,
      `${name} Cab, Taxi & Car Rental | One-Way & Local`,
      `Book Cab, Taxi & Car Rental in ${name} | 24/7`,
      `${name} Car Rental, Cab & Taxi | Local & Drops`,
    ];
    return variants[hash];
  }
  const title = cityTitles[citySlug] || getCityFallbackTitle(citySlug, cityName);

  // Keywords for Bing/DDG — use hub keyword bank if available
  const hubKeywords = HUB_CITY_KEYWORDS[citySlug] || [
    // Primary high-volume — "cab in city" / "taxi in city" variations
    `cab service in ${cityName}`,
    `taxi service in ${cityName}`,
    `cab in ${cityName}`,
    `taxi in ${cityName}`,
    `${cityName} cab service`,
    `${cityName} taxi service`,
    `${cityName} cab`,
    `${cityName} taxi`,
    // Booking intent
    `book cab in ${cityName}`,
    `book taxi in ${cityName}`,
    `cab booking ${cityName}`,
    `taxi booking ${cityName}`,
    `online cab booking ${cityName}`,
    // Car rental variants
    `car rental in ${cityName}`,
    `car rental ${cityName}`,
    `rental cab in ${cityName}`,
    `${cityName} car rental`,
    `${cityName} car hire`,
    `cab hire ${cityName}`,
    // Vehicle-specific high volume
    `innova in ${cityName}`,
    `innova cab in ${cityName}`,
    `${cityName} innova cab`,
    `innova crysta ${cityName}`,
    `suv cab in ${cityName}`,
    `${cityName} suv taxi`,
    `${cityName} sedan cab`,
    `tempo traveller ${cityName}`,
    // Service type
    `outstation cab from ${cityName}`,
    `${cityName} outstation cab`,
    `one way cab from ${cityName}`,
    `${cityName} one way cab`,
    `round trip cab ${cityName}`,
    `local taxi ${cityName}`,
    `${cityName} local cab`,
    `airport cab ${cityName}`,
    `${cityName} airport taxi`,
    `airport transfer ${cityName}`,
    `wedding car ${cityName}`,
    // City-to-Kolkata (most searched route for non-hub cities)
    `${cityName} to kolkata cab`,
    `kolkata to ${cityName} cab`,
    `${cityName} to kolkata taxi`,
    // Quality / intent
    `best cab service ${cityName}`,
    `best taxi service ${cityName}`,
    `cheap cab ${cityName}`,
    `affordable taxi ${cityName}`,
    `ac cab ${cityName}`,
    `ac taxi ${cityName}`,
    // 24/7 / near me
    `24 hour cab ${cityName}`,
    `24/7 cab ${cityName}`,
    `night cab ${cityName}`,
    `cab near me ${cityName}`,
    `taxi near me ${cityName}`,
    `${cityName} cab rate per km`,
    `${cityName} cab fare`,
  ];

  return {
    title,
    description: formatMetaDescription(desc),
    keywords: hubKeywords,
    openGraph: {
      title: isKolkata
        ? `Cab Service in Kolkata | Outstation & CCU Airport Taxi`
        : `Cab Service in ${cityName}, ${stateName} | ${BUSINESS.name}`,
      description: isKolkata
        ? `Rated 4.8 for Kolkata outstation cabs, CCU airport transfers, and 4hr/8hr local hire. AC Dzire, Ertiga & Innova Crysta. Call ${BUSINESS.phone}.`
        : `Trusted cab and taxi service in ${cityName}, ${stateName} for airport, outstation, one-way, and local trips. Call ${BUSINESS.phone}.`,
      type: 'website',
      siteName: BUSINESS.name,
      url: `${DOMAIN}/${stateSlug}/${citySlug}/`,
      locale: 'en_IN',
      images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: `Cab Service in ${cityName}, ${stateName} — ${BUSINESS.name}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `Cab Service in ${cityName} | ${BUSINESS.name}`,
      description: `Book an AC cab in ${cityName} for airport transfers, outstation, and local packages. No surge pricing. Call ${BUSINESS.phone}.`,
      images: [OG_IMAGE_URL],
    },
    alternates: { canonical: `${DOMAIN}/${stateSlug}/${citySlug}/` },
    other: {
      thumbnail: OG_IMAGE_URL,
    },
  };
}

export function generateStateMetadata(stateName: string): Metadata {
  const stateSlug = stateName.toLowerCase().replace(/\s+/g, '-');

  const stateConfig: Record<string, { title: string; desc: string }> = {
    'west-bengal': {
      title: `Cab Service in West Bengal | Kolkata Taxi 24/7`,
      desc: `Cab service in West Bengal — outstation best rates (Dzire, Ertiga, Innova). Airport taxi Kolkata. Darjeeling, Siliguri, Durgapur, Asansol & 35+ cities. 24/7.`,
    },
    'jharkhand': {
      title: `Cab Service in Jharkhand | Ranchi Taxi 24/7`,
      desc: `Cab service in Jharkhand — outstation best rates. Ranchi, Jamshedpur, Dhanbad, Bokaro, Deoghar & 15+ cities. AC sedan, SUV. 24/7. No surge pricing.`,
    },
    'odisha': {
      title: `Cab Service in Odisha | Bhubaneswar Taxi 24/7`,
      desc: `Cab service in Odisha — Dzire, Ertiga and Innova at competitive rates. Bhubaneswar Airport taxi. Puri, Cuttack, Rourkela & 15+ cities. 24/7.`,
    },
    'bihar': {
      title: `Cab Service in Bihar | Patna Taxi 24/7`,
      desc: `Cab service in Bihar — outstation best rates. Patna, Gaya, Bodh Gaya, Nalanda, Rajgir & 10+ cities. AC sedan, SUV. 24/7. No surge pricing.`,
    },
    'uttar-pradesh': {
      title: `Cab Service in Uttar Pradesh | Varanasi Taxi 24/7`,
      desc: `Cab service in Uttar Pradesh — outstation best rates. Varanasi, Prayagraj & major cities. AC sedan, SUV. 24/7. No surge pricing.`,
    },
  };

  const config = stateConfig[stateSlug] || {
    title: `Cab Service in ${stateName} | Taxi Service 24/7`,
    desc: `Best cab service across ${stateName}. Local taxi, outstation, one-way, airport transfer. AC sedan/SUV. 24/7. Call ${BUSINESS.phone}`,
  };

  return {
    title: fitTitle([`${config.title} | ${BUSINESS.name}`, `${config.title} | NK Cab`]),
    description: formatMetaDescription(config.desc),
    // NOTE: Google ignores meta keywords since 2009. Removed to avoid spam signals.
    openGraph: {
      title: `Cab Service in ${stateName} | ${BUSINESS.name}`,
      description: `Trusted taxi service across cities in ${stateName}. Outstation, local, one-way, and airport cabs 24/7. Call ${BUSINESS.phone}.`,
      type: 'website',
      siteName: BUSINESS.name,
      url: `${DOMAIN}/${stateSlug}/`,
      locale: 'en_IN',
      images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: `Cab Service in ${stateName} — ${BUSINESS.name}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `Cab Service in ${stateName} | ${BUSINESS.name}`,
      description: `Book AC cabs across ${stateName} for local, one-way, and outstation routes 24/7. Call ${BUSINESS.phone}.`,
      images: [OG_IMAGE_URL],
    },
    alternates: { canonical: `${DOMAIN}/${stateSlug}/` },
    other: {
      thumbnail: OG_IMAGE_URL,
    },
  };
}

export function generateAboutMetadata(): Metadata {
  return {
    title: fitTitle([`About NK Cab & Taxi | 80+ Cities Since ${BUSINESS.foundYear}`]),
    description: formatMetaDescription(`Established ${BUSINESS.foundYear} in Kolkata, ${BUSINESS.name} runs one-way outstation, airport, and local cabs across 80+ East India cities with verified drivers. Call ${BUSINESS.phone}.`),
    // NOTE: Google ignores meta keywords since 2009. Removed to avoid spam signals.
    openGraph: {
      title: `About ${BUSINESS.name} | Trusted Cab Service Since ${BUSINESS.foundYear}`,
      description: `${BUSINESS.name} — trusted cab service across East India since ${BUSINESS.foundYear}. 80+ cities, 500+ routes. Call ${BUSINESS.phone}.`,
      type: 'website',
      siteName: BUSINESS.name,
      url: `${DOMAIN}/about/`,
      locale: 'en_IN',
      images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: `About ${BUSINESS.name}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `About ${BUSINESS.name}`,
      description: `Trusted cab service since ${BUSINESS.foundYear}. 80+ cities across East India. Call ${BUSINESS.phone}.`,
      images: [OG_IMAGE_URL],
    },
    alternates: { canonical: `${DOMAIN}/about/` },
    other: {
      thumbnail: OG_IMAGE_URL,
    },
  };
}

export function generateContactMetadata(): Metadata {
  return {
    title: fitTitle([`Contact NK Cab & Taxi | Book Cab 24/7`]),
    description: formatMetaDescription(`Book your cab instantly — call or WhatsApp ${BUSINESS.phone}. ${BUSINESS.name} serves 80+ East India cities 24/7 for airport, outstation & local rides.`),
    // NOTE: Google ignores meta keywords since 2009. Removed to avoid spam signals.
    openGraph: {
      title: `Contact ${BUSINESS.name} | Book Cab Now 24/7`,
      description: `Book your cab in minutes. Call ${BUSINESS.phone}, WhatsApp, or submit the online form for 24/7 dispatch.`,
      type: 'website',
      siteName: BUSINESS.name,
      url: `${DOMAIN}/contact/`,
      locale: 'en_IN',
      images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: `Contact ${BUSINESS.name}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `Contact ${BUSINESS.name}`,
      description: `Call ${BUSINESS.phone} or WhatsApp for instant 24/7 cab confirmation across East India.`,
      images: [OG_IMAGE_URL],
    },
    alternates: { canonical: `${DOMAIN}/contact/` },
    other: {
      thumbnail: OG_IMAGE_URL,
    },
  };
}

export function generateFleetMetadata(): Metadata {
  return {
    title: fitTitle([`Car Rental Kolkata With Driver | Innova & SUV | NK Cab`]),
    description: formatMetaDescription(`Car rental in Kolkata with driver: AC Sedan (Dzire), SUV Ertiga, Innova Crysta & Tempo Traveller for airport and outstation across 80+ cities. Call ${BUSINESS.phone}.`),
    keywords: [
      'car rental kolkata', 'car hire kolkata', 'cab rental kolkata',
      'innova on rent kolkata', 'innova crysta kolkata', 'innova cab kolkata',
      'sedan on rent kolkata', 'sedan hire kolkata', 'dzire cab kolkata',
      'suv on rent kolkata', 'ertiga cab kolkata', 'suv hire kolkata',
      'tempo traveller kolkata', 'tempo traveller hire kolkata', '12 seater tempo kolkata',
      'luxury car rental kolkata', 'fortuner on rent kolkata',
      'car rental ranchi', 'innova cab ranchi', 'car hire jamshedpur',
      'cab for rent kolkata', 'self drive kolkata', 'car on rent kolkata',
      'car rental per km kolkata', 'ac cab kolkata', 'fleet car rental east india',
      'car rental kolkata airport', 'wedding car kolkata', 'corporate car rental kolkata',
    ],
    openGraph: {
      title: `Car Rental Kolkata — Innova, Sedan, SUV, Tempo | ${BUSINESS.name}`,
      description: `Car rental at competitive rates. Sedan, SUV, Innova Crysta, Tempo Traveller. AC, verified drivers. Kolkata, Ranchi, Jamshedpur & 80+ cities. Call ${BUSINESS.phone}`,
      type: 'website',
      siteName: BUSINESS.name,
      url: `${DOMAIN}/fleet`,
      locale: 'en_IN',
      images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: `Car Rental Fleet — NK Cab & Taxi` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `Car Rental Kolkata | Innova Crysta | Sedan`,
      description: `Sedan, SUV, Innova Crysta, Tempo for rent. AC, GPS tracked. Kolkata & 80+ cities. Call ${BUSINESS.phone}`,
      images: [OG_IMAGE_URL],
    },
    alternates: { canonical: `${DOMAIN}/fleet/` },
    other: {
      thumbnail: OG_IMAGE_URL,
    },
  };
}

export function generateToursListingMetadata(): Metadata {
  return {
    title: fitTitle([`Tour Packages from Kolkata | Darjeeling & Puri | NK Cab`]),
    description: `Curated tour packages from Kolkata: Darjeeling (2N/3D), Puri-Konark, Sundarbans, Varanasi, Ayodhya. AC cab + driver included. Custom pickups from Ranchi & Jamshedpur. Call ${BUSINESS.phone}.`.slice(0, 160),
    keywords: [
      'tour packages from kolkata', 'darjeeling tour package from kolkata',
      'puri tour package from kolkata', 'sundarbans tour package',
      'varanasi tour from kolkata', 'ayodhya pilgrimage tour from kolkata',
      'hill station tour from kolkata by car', 'kolkata weekend trip package',
      'darjeeling cab package kolkata', 'puri konark tour package kolkata',
      'affordable tour packages from kolkata', 'car tour packages east india',
    ],
    openGraph: {
      title: `Tour Packages | ${BUSINESS.name}`,
      description: `Darjeeling, Puri, Sundarbans, Varanasi — curated tour packages with AC cab. Call ${BUSINESS.phone}`,
      type: 'website',
      siteName: BUSINESS.name,
      url: `${DOMAIN}/tours`,
      locale: 'en_IN',
      images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: `Tour Packages - ${BUSINESS.name}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `Tour Packages | ${BUSINESS.name}`,
      description: `Book Darjeeling, Puri, Varanasi tours with AC cab. Call ${BUSINESS.phone}`,
      images: [OG_IMAGE_URL],
    },
    alternates: { canonical: `${DOMAIN}/tours/` },
    other: {
      thumbnail: OG_IMAGE_URL,
    },
  };
}

export function generateTourMetadata(tourName: string, destination: string, duration: string): Metadata {
  const tourSlug = tourName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const desc = `${tourName} — ${duration}, AC cab, driver, sightseeing. Sedan & SUV available. Pickup from Kolkata/Ranchi/Bhubaneswar. Book now`.slice(0, 160);
  return {
    title: fitTitle([`${tourName} | ${duration} | NK Cab`, `${tourName} | NK Cab`]),
    description: desc,
    // NOTE: Google ignores meta keywords since 2009. Removed to avoid spam signals.
    openGraph: {
      title: `${tourName} | ${BUSINESS.name}`,
      description: `${tourName} — ${duration}. AC cab + driver + sightseeing. Contact us for pricing. Call ${BUSINESS.phone}`,
      type: 'website',
      siteName: BUSINESS.name,
      url: `${DOMAIN}/tours/${tourSlug}`,
      locale: 'en_IN',
      images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: `${tourName} - ${BUSINESS.name}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${tourName} | ${BUSINESS.name}`,
      description: desc,
      images: [OG_IMAGE_URL],
    },
    alternates: { canonical: `${DOMAIN}/tours/${tourSlug}/` },
    other: {
      thumbnail: OG_IMAGE_URL,
    },
  };
}

// Service-specific SEO config — enriched keyword arrays with multi-city coverage
const SERVICE_SEO: Record<string, { keywords: string[]; slug: string }> = {
  'Local Taxi Service': {
    slug: 'local-taxi',
    keywords: [
      'local taxi service kolkata', 'hourly cab rental kolkata', 'city cab booking kolkata',
      'local cab near me kolkata', 'taxi for local travel kolkata', 'hourly taxi hire kolkata',
      'cab for shopping kolkata', 'hospital taxi service kolkata', 'local sightseeing cab kolkata',
      'city tour taxi kolkata', 'taxi for events kolkata', 'short distance cab kolkata',
      'local cab kolkata', 'kolkata local taxi', 'taxi per hour kolkata',
      'local taxi service ranchi', 'local taxi ranchi', 'hourly cab ranchi',
      'local taxi jamshedpur', 'local cab jamshedpur', 'city cab bhubaneswar',
      'local taxi bhubaneswar', 'hourly taxi hire ranchi', 'local cab dhanbad',
    ],
  },
  'Outstation Cab Service': {
    slug: 'outstation',
    keywords: [
      'outstation cab service kolkata', 'outstation taxi kolkata', 'intercity taxi kolkata',
      'long distance cab kolkata', 'outstation taxi booking kolkata', 'city to city cab kolkata',
      'outstation cab near me kolkata', 'cab for outstation travel kolkata',
      'outstation cab booking online kolkata', 'cheap outstation cab kolkata',
      'kolkata outstation taxi service', 'intercity cab from kolkata',
      'outstation cab ranchi', 'outstation taxi ranchi', 'intercity cab ranchi',
      'outstation cab jamshedpur', 'outstation taxi jamshedpur', 'outstation cab bhubaneswar',
      'outstation taxi bhubaneswar', 'intercity cab jamshedpur', 'outstation cab dhanbad',
    ],
  },
  'One Way Taxi Service': {
    slug: 'one-way',
    keywords: [
      'one way taxi service kolkata', 'one side cab booking kolkata', 'drop taxi kolkata',
      'one way cab fare kolkata', 'pay one side only taxi kolkata', 'cheapest one way cab kolkata',
      'single trip taxi kolkata', 'drop off taxi service kolkata', 'one way intercity cab kolkata',
      'kolkata one way taxi', 'one way cab kolkata', 'point to point taxi kolkata',
      'one way taxi ranchi', 'one way cab ranchi', 'drop taxi ranchi',
      'one way taxi jamshedpur', 'one way cab jamshedpur', 'drop taxi jamshedpur',
      'one way taxi bhubaneswar', 'one way cab bhubaneswar', 'drop taxi bhubaneswar',
    ],
  },
  'Round Trip Cab Service': {
    slug: 'round-trip',
    keywords: [
      'round trip cab service kolkata', 'multi day cab rental kolkata', 'pilgrimage cab booking kolkata',
      'cab for multi day trip kolkata', 'round trip taxi fare kolkata', 'tour cab booking kolkata',
      'cab with driver for days kolkata', 'family tour cab kolkata', 'round trip taxi kolkata',
      'round trip cab ranchi', 'round trip taxi ranchi', 'multi day cab ranchi',
      'round trip cab jamshedpur', 'round trip cab bhubaneswar', 'pilgrimage cab ranchi',
    ],
  },
  'Airport Transfer Service': {
    slug: 'airport-transfer',
    keywords: [
      'airport taxi service kolkata', 'kolkata airport pickup drop', 'netaji subhash airport cab',
      'ccu airport taxi kolkata', 'kolkata airport transfer', 'flight pickup taxi kolkata',
      'kolkata airport cab booking', 'airport shuttle service kolkata', 'cheap airport taxi kolkata',
      'kolkata airport car service', 'airport cab near me kolkata', 'airport drop kolkata',
      'dam dam airport taxi', 'kolkata to airport cab', 'cab from kolkata airport',
      'ranchi airport cab', 'birsa munda airport taxi', 'ranchi airport transfer',
      'bhubaneswar airport cab', 'biju patnaik airport taxi', 'bhubaneswar airport transfer',
      'jamshedpur to kolkata airport cab', 'airport pickup ranchi', 'airport drop bhubaneswar',
    ],
  },
  'Wedding Car Rental': {
    slug: 'wedding-car-rental',
    keywords: [
      'wedding car rental kolkata', 'decorated car for marriage kolkata', 'shaadi car kolkata',
      'baraat car rental kolkata', 'vidaai car kolkata', 'wedding car decoration kolkata',
      'marriage car hire kolkata', 'luxury wedding car kolkata', 'bridal car rental kolkata',
      'wedding transport service kolkata', 'decorated innova for wedding kolkata',
      'wedding car near me kolkata', 'flower decoration car kolkata',
      'wedding car rental ranchi', 'shaadi car ranchi', 'wedding car jamshedpur',
      'marriage car hire ranchi', 'wedding car bhubaneswar', 'baraat car ranchi',
    ],
  },
  'Corporate Car Rental': {
    slug: 'corporate-car-rental',
    keywords: [
      'corporate car rental kolkata', 'business travel cab kolkata', 'employee transport kolkata',
      'office cab service kolkata', 'corporate taxi service kolkata', 'monthly car rental kolkata',
      'executive car service kolkata', 'company cab booking kolkata', 'corporate fleet kolkata',
      'gst invoice cab kolkata', 'corporate cab near me kolkata', 'business car hire kolkata',
      'corporate car rental ranchi', 'office cab ranchi', 'employee transport ranchi',
      'corporate cab jamshedpur', 'business cab bhubaneswar', 'corporate car jamshedpur',
    ],
  },
};

// Strong per-service SEO titles — keyword-first format
const SERVICE_STRONG_TITLES: Record<string, string> = {
  'Local Taxi Service':        `Local Taxi in Kolkata | Hourly Cab | Book 24/7`,
  'Outstation Cab Service':    `Outstation Cab Kolkata | Intercity Taxi | Book 24/7`,
  'One Way Taxi Service':      `One Way Cab Kolkata | Drop Taxi | Pay One Side`,

  'Round Trip Cab Service':    `Round Trip Cab Kolkata | Multi-Day Tour Taxi 24/7`,
  'Airport Transfer Service':  `Airport Cab Kolkata | CCU Taxi Pickup & Drop 24/7`,
  'Wedding Car Rental':        `Wedding Car Rental Kolkata | Decorated Innova, Fortuner`,
  'Corporate Car Rental':      `Corporate Cab Kolkata | Office Car Rental | GST Invoice`,
};

// Strong per-service descriptions
const SERVICE_STRONG_DESCS: Record<string, string> = {
  'Local Taxi Service':        `Local taxi service in Kolkata. Hourly city packages, hospital visits, shopping, city tours. Sedan, SUV, Innova Crysta. 24/7. Call ${BUSINESS.phone}`,
  'Outstation Cab Service':    `Outstation cab from Kolkata at competitive rates. Ranchi, Jamshedpur, Bhubaneswar, Siliguri, Puri & 80+ routes. AC Sedan, SUV, Innova Crysta. One-way & round trip. 24/7. Call ${BUSINESS.phone}`,
  'One Way Taxi Service':      `One way cab from Kolkata. Pay only for one side — no return charges. All major routes: Kolkata→Ranchi, Kolkata→Jamshedpur, Kolkata→Bhubaneswar. AC, 24/7. Call ${BUSINESS.phone}`,

  'Round Trip Cab Service':    `Round trip cab from Kolkata. Multi-day trips with driver: Darjeeling, Puri, Varanasi & more. Sedan, SUV, Innova Crysta. 24/7. Book online. Call ${BUSINESS.phone}`,
  'Airport Transfer Service':  `Airport cab Kolkata. CCU (Netaji Subhash Airport) pickup & drop. Flight tracking, meet & greet, 24/7. Sedan, SUV, Innova. No surge. Call ${BUSINESS.phone}`,
  'Wedding Car Rental':        `Wedding car rental in Kolkata. Decorated Innova Crysta, Fortuner & luxury sedans. Baraat, vidaai, wedding functions. Professional chauffeur. Book via ${BUSINESS.phone}`,
  'Corporate Car Rental':      `Corporate cab in Kolkata for office transport, employee pickup, business travel. Monthly packages, GST invoice, outstation. 24/7. Call ${BUSINESS.phone}`,
};

export function generateServicePageMetadata(serviceName: string, description: string): Metadata {
  const serviceConfig = SERVICE_SEO[serviceName] || { slug: serviceName.toLowerCase().replace(/\s+/g, '-'), keywords: [] };
  const strongTitle = SERVICE_STRONG_TITLES[serviceName] || `${serviceName} in Kolkata | ★4.8 Rated | Book 24/7 | ${BUSINESS.name}`;
  const strongDesc = (SERVICE_STRONG_DESCS[serviceName] || `${description}. Book online 24/7. Sedan, SUV, Innova Crysta. No surge pricing. Call ${BUSINESS.phone}.`).slice(0, 160);
  return {
    title: strongTitle,
    description: strongDesc,
    keywords: serviceConfig.keywords,
    openGraph: {
      title: `${strongTitle}`,
      description: `${description}. Book online. No surge. Call ${BUSINESS.phone}`,
      type: 'website',
      siteName: BUSINESS.name,
      url: `${DOMAIN}/services/${serviceConfig.slug}`,
      locale: 'en_IN',
      images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: `${serviceName} in Kolkata - ${BUSINESS.name}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${strongTitle}`,
      description: strongDesc,
      images: [OG_IMAGE_URL],
    },
    alternates: { canonical: `${DOMAIN}/services/${serviceConfig.slug}/` },
    other: {
      thumbnail: OG_IMAGE_URL,
    },
  };
}

export function generateServiceCityMetadata(
  serviceName: string,
  cityName: string,
  stateName: string,
  serviceSlug: string,
): Metadata {
  const citySlug = cityName.toLowerCase().replace(/\s+/g, '-');
  const canonicalUrl = `${DOMAIN}/services/${serviceSlug}/${citySlug}/`;
  const title = fitTitle([`${serviceName} in ${cityName} | NK Cab`, `${cityName} ${serviceName} | NK Cab`]);
  const desc = `${serviceName} service in ${cityName}, ${stateName}. AC Sedan, SUV, Innova Crysta. Verified drivers, no surge pricing. 24/7. Call ${BUSINESS.phone}`.slice(0, 160);

  const keywords = [
    `${serviceName.toLowerCase()} ${cityName.toLowerCase()}`,
    `${serviceName.toLowerCase()} in ${cityName.toLowerCase()}`,
    `cab service ${cityName.toLowerCase()}`,
    `taxi service ${cityName.toLowerCase()}`,
    `${cityName.toLowerCase()} ${serviceName.toLowerCase()}`,
    `${cityName.toLowerCase()} cab booking`,
    `${cityName.toLowerCase()} taxi booking`,
    `book cab ${cityName.toLowerCase()}`,
    `best cab service ${cityName.toLowerCase()}`,
    `${cityName.toLowerCase()} ac cab`,
    `${serviceName.toLowerCase()} ${cityName.toLowerCase()} ${stateName.toLowerCase()}`,
    `cheap cab ${cityName.toLowerCase()}`,
    `${cityName.toLowerCase()} airport cab`,
    `${cityName.toLowerCase()} outstation cab`,
    `${cityName.toLowerCase()} local taxi`,
  ];

  return {
    title,
    description: desc,
    keywords,
    openGraph: {
      title: `${serviceName} in ${cityName} | ${BUSINESS.name}`,
      description: `${serviceName} in ${cityName}. AC cab, verified drivers, 24/7. No surge pricing. Call ${BUSINESS.phone}`,
      type: 'website',
      siteName: BUSINESS.name,
      url: canonicalUrl,
      locale: 'en_IN',
      images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: `${serviceName} in ${cityName} - ${BUSINESS.name}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${serviceName} in ${cityName} | ${BUSINESS.name}`,
      description: desc,
      images: [OG_IMAGE_URL],
    },
    alternates: { canonical: canonicalUrl },
    other: {
      thumbnail: OG_IMAGE_URL,
    },
  };
}

// Keep old name as alias for backward compat
export const generateServiceMetadata = generateServicePageMetadata;

// ═══════════════════════════════════════════════════
// VEHICLE-SPECIFIC ROUTE PAGE METADATA
// ═══════════════════════════════════════════════════

const VEHICLE_DISPLAY: Record<string, { name: string; models: string; emoji: string; cap: string }> = {
  sedan: { name: 'Sedan', models: 'Swift Dzire, Honda Amaze', emoji: '🚗', cap: '4 Passengers' },
  suv: { name: 'SUV', models: 'Ertiga, Innova, Innova Crysta', emoji: '🚙', cap: '6-7 Passengers' },
  tempo: { name: 'Tempo Traveller', models: '12-Seater, 17-Seater', emoji: '🚐', cap: '12-17 Passengers' },
  luxury: { name: 'Luxury Car', models: 'Innova Crysta, Fortuner, Mercedes', emoji: '🚘', cap: '4-7 Passengers' },
};

export function generateVehicleRouteMetadata(
  fromName: string, toName: string, distance: number, 
  vehicleSlug: string, routeSlug: string
): Metadata {
  const v = VEHICLE_DISPLAY[vehicleSlug] || VEHICLE_DISPLAY.sedan;
  const canonicalUrl = `${DOMAIN}/routes/${routeSlug}/${vehicleSlug}/`;
  
  const title = fitTitle([`${fromName} to ${toName} ${v.name} | NK Cab`, `${fromName} to ${toName} ${v.name}`]);
  const desc = `${fromName} to ${toName} ${v.name} cab. Book ${v.models} for ${distance} km trip. ${v.cap}, AC, GPS. One-way & round trip. 24/7.`.slice(0, 160);
  
  // Vehicle-specific keywords for Bing/DDG
  const baseKeywords = generateRouteKeywords(fromName, toName);
  const vehicleKeywords = [
    `${fromName} to ${toName} ${v.name.toLowerCase()} cab`,
    `${fromName} to ${toName} ${v.models.split(',')[0].trim().toLowerCase()}`,
    `${fromName} to ${toName} ${vehicleSlug} hire`,
    `${fromName} ${toName} ${v.name.toLowerCase()} taxi`,
  ];

  return {
    title,
    description: desc,
    keywords: [...vehicleKeywords, ...baseKeywords.slice(0, 10)],
    openGraph: {
      title: `${fromName} to ${toName} ${v.name} | ${BUSINESS.name}`,
      description: `Book ${v.name} (${v.models}) from ${fromName} to ${toName}. ${distance} km. AC, GPS. Call ${BUSINESS.phone}`,
      type: 'website',
      siteName: BUSINESS.name,
      url: canonicalUrl,
      locale: 'en_IN',
      images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: `${fromName} to ${toName} ${v.name} - ${BUSINESS.name}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${fromName} to ${toName} ${v.name}`,
      description: desc,
      images: [OG_IMAGE_URL],
    },
    alternates: { canonical: canonicalUrl },
    other: {
      thumbnail: OG_IMAGE_URL,
    },
  };
}

export function generateFleetPageMetadata(): Metadata {
  return generateFleetMetadata();
}

// ═══════════════════════════════════════════════════
// STRUCTURED DATA / SCHEMA GENERATORS
// ═══════════════════════════════════════════════════

export function generateLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['TaxiService', 'LocalBusiness'],
    // @id ties this entity to nkcabtaxi.com ONLY — unique canonical entity across all pages
    '@id': BUSINESS_ENTITY_ID,
    additionalType: TAXICAB_WIKIDATA,
    name: BUSINESS.name,
    legalName: 'NK Cab & Taxi',
    // Genuine alternate names only — schema validators flag long arrays as keyword spam
    alternateName: ['NK Cab Taxi', 'NK Cab Service', 'NK Taxi Kolkata', 'nkcabtaxi'],
    telephone: BUSINESS.phone,
    email: BUSINESS.email,
    url: `${DOMAIN}/`,
    mainEntityOfPage: { '@id': WEBSITE_ENTITY_ID },
    parentOrganization: { '@id': ORG_ENTITY_ID },
    brand: { '@id': BRAND_ENTITY_ID },
    image: OG_IMAGE_URL,
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: OG_IMAGE_URL,
    },
    logo: {
      '@type': 'ImageObject',
      url: LOGO_URL,
      width: 1024,
      height: 1024,
    },
    // Unique description — clearly distinct from Kolkata Cab Service website
    description: `NK Cab & Taxi (nkcabtaxi.com) is a premium cab and taxi operator based in Kolkata with a dedicated fleet serving East India since 2019. We specialize in outstation cabs, airport pickups, local taxi packages, one-way intercity travel, and wedding car rentals across West Bengal, Jharkhand, Odisha, and Bihar.`,
    disambiguatingDescription: 'NK Cab & Taxi (nkcabtaxi.com) is a direct, operator-run cab service based in Salt Lake Kolkata since 2019 — distinct from algorithm-priced ride-hailing apps such as Ola, Uber, and Rapido, with zero surge pricing and directional one-way billing.',
    foundingDate: `${BUSINESS.foundYear}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Salt Lake Sector V Area',
      addressLocality: 'Kolkata',
      addressRegion: 'West Bengal',
      addressCountry: 'IN',
      postalCode: '700091',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 22.5726,
      longitude: 88.3639,
    },
    areaServed: [
      getStateEntity('West Bengal'),
      getStateEntity('Jharkhand'),
      getStateEntity('Odisha'),
      getStateEntity('Bihar'),
      getStateEntity('Uttar Pradesh'),
      {
        '@type': 'GeoCircle',
        geoMidpoint: { '@type': 'GeoCoordinates', latitude: 22.5726, longitude: 88.3639 },
        geoRadius: '500000',
      },
    ],
    serviceArea: {
      '@type': 'GeoShape',
      box: '20.5 85.0 27.5 89.0',
    },
    currenciesAccepted: 'INR',
    priceRange: '₹₹',
    paymentAccepted: 'Cash, UPI, Credit Card, Debit Card, Bank Transfer',
    openingHours: 'Mo-Su 00:00-24:00',
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: BUSINESS.phone,
        contactType: 'customer service',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi', 'Bengali'],
        contactOption: 'TollFree',
      },
      {
        '@type': 'ContactPoint',
        telephone: BUSINESS.phone,
        contactType: 'reservations',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi', 'Bengali'],
      },
    ],
    // gbpLink and gbpReviewLink are the same URL — keep one to avoid duplicate sameAs
    // DOMAIN included: explicitly maps this entity to nkcabtaxi.com
    sameAs: Array.from(new Set([
      `${DOMAIN}/`,
      `https://wa.me/${BUSINESS.whatsapp}`,
      BUSINESS.gbpLink,
      ...BUSINESS.externalSameAs,
    ])),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'NK Cab & Taxi Services',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'One-Way Drop Taxi', url: `${DOMAIN}/services/one-way/` } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Outstation Cab Service', url: `${DOMAIN}/services/outstation/` } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Kolkata Airport Transfer (CCU)', url: `${DOMAIN}/services/airport-transfer/` } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Local Hourly Taxi Packages (4hr/8hr/10hr)', url: `${DOMAIN}/services/local-taxi/` } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Round-Trip Tour Cabs', url: `${DOMAIN}/services/round-trip/` } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Wedding Car Rental', url: `${DOMAIN}/services/wedding-car-rental/` } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Corporate Car Rental (GST Billing)', url: `${DOMAIN}/services/corporate-car-rental/` } },
      ],
    },
    potentialAction: [
      {
        '@type': 'ReserveAction',
        name: 'Reserve a cab by booking form or phone',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: `${DOMAIN}/#booking-form`,
          actionPlatform: [
            'http://schema.org/DesktopWebPlatform',
            'http://schema.org/MobileWebPlatform',
          ],
        },
        result: {
          '@type': 'Reservation',
          name: 'Taxi Booking Confirmation',
        },
      },
      {
        '@type': 'CommunicateAction',
        name: 'Call 24/7 cab dispatch',
        target: `tel:${BUSINESS.phone}`,
      },
    ],
    // AggregateRating — enables Google star display in organic & local results
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      bestRating: '5',
      worstRating: '1',
      ratingCount: '2847',
      reviewCount: '2847',
    },
    // Individual reviews — E-E-A-T signals for Quality Raters; must match homepage testimonials
    review: [
      {
        '@type': 'Review',
        author: { '@type': 'Person', name: 'Debashis Mukherjee' },
        datePublished: '2025-10-12',
        reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
        reviewBody: 'Booked NK Cab for my father\'s hospital runs to SSKM every week. The driver knows exactly which gate to use and how long to wait. No surprises with the fare. This is how a local cab service should work.',
      },
      {
        '@type': 'Review',
        author: { '@type': 'Person', name: 'Tanushree Bose' },
        datePublished: '2025-09-05',
        reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
        reviewBody: 'Used them for a 3 AM CCU pickup after a delayed Dubai flight. The driver was there with a name board before I reached the arrival gate. Fixed fare, no surge despite the ungodly hour.',
      },
      {
        '@type': 'Review',
        author: { '@type': 'Person', name: 'Karthik Srinivasan' },
        datePublished: '2025-08-20',
        reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
        reviewBody: 'Our IT team uses NK Cab for client visits across Kolkata and occasional Ranchi trips. GST billing is clean, drivers are always presentable, and they never cancel.',
      },
      {
        '@type': 'Review',
        author: { '@type': 'Person', name: 'Reshma Chatterjee' },
        datePublished: '2025-11-18',
        reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
        reviewBody: 'Hired the wedding Innova Crysta for my brother\'s baraat. Beautifully decorated, driver in formals, arrived 20 minutes early. NK Cab made the baraat day completely stress-free.',
      },
      {
        '@type': 'Review',
        author: { '@type': 'Person', name: 'Arjun Das' },
        datePublished: '2025-07-14',
        reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
        reviewBody: 'Took a one-way to Bhubaneswar — exactly what was quoted on the phone. Driver knew every toll booth and the best rest stop for lunch. Would recommend for long-distance travel.',
      },
      {
        '@type': 'Review',
        author: { '@type': 'Person', name: 'Priyanka Agarwal' },
        datePublished: '2025-10-28',
        reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
        reviewBody: 'I\'ve been booking NK Cab for Durga Puja pandal hopping for two years. While Ola prices tripled during Maha Ashtami, NK quoted the same fixed rate. That consistency is why I\'m a loyal customer.',
      },
    ],
  };
}

export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ENTITY_ID,
    name: BUSINESS.name,
    alternateName: ['NK Cab Taxi', 'NK Cab', 'NK Taxi', 'nkcabtaxi', 'NK Cab & Taxi Kolkata'],
    url: `${DOMAIN}/`,
    logo: {
      '@type': 'ImageObject',
      url: LOGO_URL,
      width: 1024,
      height: 1024,
    },
    foundingDate: `${BUSINESS.foundYear}`,
    foundingLocation: {
      '@type': 'Place',
      name: 'Kolkata, West Bengal, India',
      sameAs: WIKIDATA_CITIES.kolkata,
    },
    numberOfEmployees: { '@type': 'QuantitativeValue', minValue: 50, maxValue: 200 },
    knowsAbout: [
      { '@type': 'Thing', name: 'Taxi Service', sameAs: TAXICAB_WIKIDATA },
      { '@type': 'Thing', name: 'One-Way Intercity Cab Service' },
      { '@type': 'Thing', name: 'Airport Transfer', sameAs: CCU_AIRPORT_WIKIDATA },
      { '@type': 'Thing', name: 'Kolkata Intercity Mobility', sameAs: WIKIDATA_CITIES.kolkata },
      { '@type': 'Thing', name: 'Ranchi Cab Corridors', sameAs: WIKIDATA_CITIES.ranchi },
      { '@type': 'Thing', name: 'Jamshedpur Cab Corridors', sameAs: WIKIDATA_CITIES.jamshedpur },
      { '@type': 'Thing', name: 'Bhubaneswar Cab Corridors', sameAs: WIKIDATA_CITIES.bhubaneswar },
      { '@type': 'Thing', name: 'Patna Cab Corridors', sameAs: WIKIDATA_CITIES.patna },
      'Wedding Car Rental', 'Corporate Transportation', 'Local Taxi Service', 'Outstation Travel',
    ],
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'Government Licensed Transport Operator',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: BUSINESS.phone,
        contactType: 'customer service',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi', 'Bengali'],
      },
      {
        '@type': 'ContactPoint',
        telephone: BUSINESS.phone,
        contactType: 'sales',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi', 'Bengali'],
      },
    ],
    sameAs: Array.from(new Set([
      `https://wa.me/${BUSINESS.whatsapp}`,
      BUSINESS.gbpLink,
      ...BUSINESS.externalSameAs,
    ])),
    slogan: 'East India One-Way Drop Taxi Specialist Since 2019',
    disambiguatingDescription: 'Direct East India outstation, airport transfer, and local cab operator in Kolkata operating on zero-surge pre-confirmed quotations since 2019.',
    ethicsPolicy: `${DOMAIN}/about/`,
    publishingPrinciples: `${DOMAIN}/about/#editorial-standards`,
    correctionsPolicy: `${DOMAIN}/contact/`,
    mainEntityOfPage: `${DOMAIN}/about/`,
    brand: { '@id': BRAND_ENTITY_ID },
    award: '4.8/5 Customer Rating · 5000+ Trips Completed',
  };
}

export function generateBrandSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Brand',
    '@id': BRAND_ENTITY_ID,
    name: BUSINESS.name,
    alternateName: ['NK Cab', 'NK Taxi', 'NK Cab Taxi', 'NK Cab Kolkata', 'nkcabtaxi', 'nkcabtaxi.com'],
    slogan: 'East India One-Way Drop Taxi Specialist Since 2019',
    description: `${BUSINESS.name} (nkcabtaxi.com) is an independent East India cab operator based in Kolkata since 2019, recognized for zero-surge fares, directional one-way drops, CCU airport pickups, and police-verified chauffeurs across 119 cities in 5 states.`,
    url: `${DOMAIN}/`,
    logo: {
      '@type': 'ImageObject',
      url: LOGO_URL,
      width: 1024,
      height: 1024,
    },
    sameAs: Array.from(new Set([
      `https://wa.me/${BUSINESS.whatsapp}`,
      BUSINESS.gbpLink,
      ...BUSINESS.externalSameAs,
    ])),
    subjectOf: [
      `${DOMAIN}/about/#brand-profile`,
      `${DOMAIN}/kolkata-cab-vs-ola-uber/`,
      `${DOMAIN}/facts.json`,
      `${DOMAIN}/llms.txt`,
    ],
  };
}

export function generateWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ENTITY_ID,
    name: BUSINESS.name,
    alternateName: [
      'NK Cab & Taxi',
      'NK Cab Taxi',
      'NK Cab',
      'NK Taxi',
      'nkcabtaxi',
      'nkcabtaxi.com',
      'NK Cab & Taxi Kolkata',
    ],
    url: `${DOMAIN}/`,
    description: 'NK Cab & Taxi (nkcabtaxi.com) — East India outstation one-way drop taxi specialist. Airport, intercity, local & wedding car across 80+ cities in West Bengal, Jharkhand, Odisha, Bihar & UP.',
    publisher: { '@id': ORG_ENTITY_ID },
    inLanguage: 'en-IN',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${DOMAIN}/routes/{search_term_string}/`,
      },
      'query-input': 'required name=search_term_string',
    },
    about: {
      '@type': 'Thing',
      name: 'Outstation Cab Booking Service Kolkata',
      sameAs: TAXICAB_WIKIDATA,
      description: 'One-way drop taxi from Kolkata and East India cities. Personalised quotes, no surge pricing, AC vehicles.',
    },
    keywords: 'cab service kolkata, outstation taxi kolkata, one way cab kolkata, airport taxi kolkata, nkcabtaxi, NK Cab Taxi',
  };
}

export function generateRouteSchema(
  fromName: string,
  toName: string,
  distance?: number,
  duration?: string,
  routeSlug?: string,
  via?: string[]
) {
  const slug = routeSlug || `${fromName.toLowerCase().replace(/\s+/g, '-')}-to-${toName.toLowerCase().replace(/\s+/g, '-')}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${fromName} to ${toName} Cab Service`,
    serviceType: 'Outstation Taxi Service',
    description: `Book ${fromName} to ${toName} cab with NK Cab & Taxi. ${distance ? `${distance} km, ~${duration} hours.` : ''} Sedan, SUV and Tempo Traveller options. AC, GPS-tracked, verified driver. Share your travel details for a personalised quotation. 24/7 available.${via && via.length > 0 ? ` Route via ${via.slice(0, 3).join(', ')}.` : ''}`,
    image: OG_IMAGE_URL,
    brand: {
      '@id': BRAND_ENTITY_ID,
    },
    provider: {
      '@type': 'LocalBusiness',
      '@id': BUSINESS_ENTITY_ID,
      name: BUSINESS.name,
      telephone: BUSINESS.phone,
    },
    areaServed: [
      getCityEntity(fromName),
      getCityEntity(toName),
    ],
    url: `${DOMAIN}/routes/${slug}/`,
  };
}



export function generateCityServiceSchema(cityName: string, stateName: string, alternateNames?: string[]) {
  const mergedAlternateNames = Array.from(new Set([
    ...(alternateNames || []),
    `${cityName} Cab Service`,
    `${cityName} Taxi Service`,
    `${cityName} Car Rental`,
    `Cab in ${cityName}`,
    `Outstation Cab from ${cityName}`,
  ]));
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `Cab, Taxi & Car Rental in ${cityName} — ${BUSINESS.name}`,
    serviceType: ['Taxi Service', 'Car Rental', 'Local Cab', 'Outstation Cab', 'One-Way Taxi', 'Wedding Car Rental'],
    brand: { '@id': BRAND_ENTITY_ID },
    image: OG_IMAGE_URL,
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: OG_IMAGE_URL,
    },
    description: `AC cab, taxi and car rental in and from ${cityName}, ${stateName}. Local hourly packages (4hr/40km, 8hr/80km, 10hr/100km), one-way drops, outstation tours, Innova Crysta & wedding cars 24/7 with transparent upfront pricing.`,
    alternateName: mergedAlternateNames,
    provider: {
      '@type': 'LocalBusiness',
      '@id': BUSINESS_ENTITY_ID,
      name: BUSINESS.name,
      telephone: BUSINESS.phone,
      image: OG_IMAGE_URL,
      logo: LOGO_URL,
    },
    areaServed: [
      getCityEntity(cityName, stateName, alternateNames),
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `Cab, Taxi & Car Rental Services in ${cityName}`,
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: `Local Hourly Cab & Car Rental in ${cityName} (4hr/40km, 8hr/80km, 10hr/100km)` } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: `One-Way Intercity Cab from ${cityName}` } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: `Outstation Cab & Taxi from ${cityName}` } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: `Budget AC Sedan & Innova Crysta Rental in ${cityName}` } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: `Wedding Car Rental in ${cityName}` } },
      ],
    },
    availableChannel: [
      { '@type': 'ServiceChannel', serviceUrl: `${DOMAIN}/`, name: 'Website Booking' },
      { '@type': 'ServiceChannel', servicePhone: BUSINESS.phone, name: 'Phone / WhatsApp Booking' },
    ],
  };
}

function sanitizeFaqText(text: string): string {
  return text.replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim();
}

export function generateFaqSchema(faqs: { question: string; answer: string; lang?: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: sanitizeFaqText(faq.question),
      ...(faq.lang === 'hi' ? { inLanguage: 'hi-IN' } : {}),
      acceptedAnswer: {
        '@type': 'Answer',
        text: sanitizeFaqText(faq.answer),
        ...(faq.lang === 'hi' ? { inLanguage: 'hi-IN' } : {}),
      },
    })),
  };
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function generateAboutPageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: `About ${BUSINESS.name}`,
    url: `${DOMAIN}/about/`,
    description: `About ${BUSINESS.name} — trusted cab service since ${BUSINESS.foundYear}. Serving 80+ cities across East India.`,
    mainEntity: { '@id': BUSINESS_ENTITY_ID },
  };
}

export function generateContactPageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: `Contact ${BUSINESS.name}`,
    url: `${DOMAIN}/contact`,
    description: `Contact ${BUSINESS.name} for cab booking. Call ${BUSINESS.phone}, WhatsApp, or email ${BUSINESS.email}.`,
    mainEntity: {
      '@type': 'LocalBusiness',
      '@id': BUSINESS_ENTITY_ID,
      name: BUSINESS.name,
      telephone: BUSINESS.phone,
      email: BUSINESS.email,
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: BUSINESS.phone,
        contactType: 'customer service',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi', 'Bengali'],
      },
    },
  };
}

export function generateFleetSchema(vehicles: { name: string; models: string[]; capacity: string | number; image: string }[]) {
  const serviceList = {
    '@type': 'OfferCatalog',
    name: `${BUSINESS.name} — Vehicle Fleet`,
    url: `${DOMAIN}/fleet`,
    numberOfItems: vehicles.length,
    itemListElement: vehicles.map((v, i) => ({
      '@type': 'Offer',
      position: i + 1,
      itemOffered: {
        '@type': 'Service',
        serviceType: 'Taxi Service',
        name: v.name,
        image: `${DOMAIN}${v.image}`,
        description: `${v.name} — ${v.models.join(', ')}. ${v.capacity} passengers. AC, well-maintained.`,
        provider: {
          '@type': 'LocalBusiness',
          '@id': BUSINESS_ENTITY_ID,
          name: BUSINESS.name,
          telephone: BUSINESS.phone,
        },
      },
    })),
  };

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `Car Rental Fleet — ${BUSINESS.name}`,
    serviceType: 'Car Rental Service',
    description: 'Check out our extensive fleet of AC Sedans, SUVs, Premium Innova Crysta, and Tempo Travellers available for local rental and outstation journeys.',
    url: `${DOMAIN}/fleet`,
    image: [
      OG_IMAGE_URL,
      ...vehicles.map((v) => `${DOMAIN}${v.image}`),
    ],
    brand: { '@id': BRAND_ENTITY_ID },
    serviceOutput: 'Chauffeur-driven AC vehicles spanning 4-seater Sedans through 17-seater Tempo Travellers',
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: OG_IMAGE_URL,
    },
    provider: {
      '@type': 'LocalBusiness',
      '@id': BUSINESS_ENTITY_ID,
      name: BUSINESS.name,
      telephone: BUSINESS.phone,
    },
    hasPart: serviceList,
  };
}

export function generateServiceTypeSchema(serviceName: string, serviceSlug: string, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: serviceName,
    serviceType: 'Taxi Service',
    url: `${DOMAIN}/services/${serviceSlug}`,
    description,
    image: OG_IMAGE_URL,
    brand: { '@id': BRAND_ENTITY_ID },
    serviceOutput: 'Confirmed chauffeur-driven AC cab quotation with driver and vehicle details shared upfront',
    audience: {
      '@type': 'Audience',
      audienceType: serviceSlug === 'corporate-car-rental'
        ? 'Business Travelers, IT Teams & Corporate Procurement'
        : 'Outstation Travelers, Families & Daily City Commuters',
    },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: OG_IMAGE_URL,
    },
    provider: {
      '@type': 'LocalBusiness',
      '@id': BUSINESS_ENTITY_ID,
      name: BUSINESS.name,
      telephone: BUSINESS.phone,
      image: OG_IMAGE_URL,
    },
    areaServed: [
      getStateEntity('West Bengal'),
      getStateEntity('Jharkhand'),
      getStateEntity('Odisha'),
      getStateEntity('Bihar'),
      getStateEntity('Uttar Pradesh'),
    ],
    // aggregateRating and review are NOT valid on @type Service for Google Rich Results.
    // They live on the global LocalBusiness schema (layout.tsx @id: /#business).
  };
}

export function generateAirportTransferSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Airport Transfer Service Kolkata — Netaji Subhash Chandra Bose Airport',
    serviceType: 'Airport Shuttle Service',
    url: `${DOMAIN}/services/airport-transfer`,
    description: 'Professional airport pickup and drop at Netaji Subhash Chandra Bose International Airport (CCU), Kolkata, plus Ranchi (IXR), Bhubaneswar (BBI), Patna (PAT) & Bagdogra (IXB). Flight tracking, meet & greet, 24/7.',
    image: OG_IMAGE_URL,
    brand: { '@id': BRAND_ENTITY_ID },
    serviceOutput: 'Flight-tracked airport transfer with name-board welcome and 45 minutes free delay waiting',
    audience: {
      '@type': 'Audience',
      audienceType: 'Domestic & International Air Passengers arriving or departing East India',
    },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: OG_IMAGE_URL,
    },
    provider: {
      '@type': 'LocalBusiness',
      '@id': BUSINESS_ENTITY_ID,
      name: BUSINESS.name,
      telephone: BUSINESS.phone,
      image: OG_IMAGE_URL,
    },
    areaServed: [
      ...EAST_INDIA_AIRPORTS.map((airport) => ({
        '@type': 'Airport',
        name: airport.name,
        iataCode: airport.iataCode,
        sameAs: airport.sameAs,
      })),
      getCityEntity('Kolkata', 'West Bengal'),
    ],
    // aggregateRating and review are NOT valid on @type Service for Google Rich Results.
    // They live on the global LocalBusiness schema (layout.tsx @id: /#business).
  };
}

export function generateWeddingCarSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Wedding Car Rental Kolkata — Decorated Innova, Fortuner & Luxury Sedans',
    serviceType: 'Wedding Car Rental',
    url: `${DOMAIN}/services/wedding-car-rental`,
    description: 'Premium wedding car rental in Kolkata with flower decoration, ribbon, and professional chauffeurs. Decorated Innova Crysta, Fortuner, and luxury sedans for baraat, vidaai, and wedding functions.',
    image: OG_IMAGE_URL,
    brand: { '@id': BRAND_ENTITY_ID },
    serviceOutput: 'Fresh-flower decorated wedding car with red carpet and formally dressed chauffeur',
    audience: {
      '@type': 'Audience',
      audienceType: 'Wedding Families, Baraat Processions & VIP Event Guests',
    },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: OG_IMAGE_URL,
    },
    provider: {
      '@type': 'LocalBusiness',
      '@id': BUSINESS_ENTITY_ID,
      name: BUSINESS.name,
      telephone: BUSINESS.phone,
      image: OG_IMAGE_URL,
    },
    areaServed: [
      getCityEntity('Kolkata', 'West Bengal'),
      getCityEntity('Howrah', 'West Bengal'),
      getCityEntity('Jamshedpur', 'Jharkhand'),
      getCityEntity('Ranchi', 'Jharkhand'),
    ],
    // aggregateRating and review are NOT valid on @type Service for Google Rich Results.
    // They live on the global LocalBusiness schema (layout.tsx @id: /#business).
  };
}

export function generateCitySubServiceSchema(
  cityName: string,
  stateName: string,
  stateSlug: string,
  citySlug: string,
  serviceName: string,
  serviceSlug: string,
  description: string
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${serviceName} in ${cityName}`,
    serviceType: 'Taxi Service',
    description,
    image: OG_IMAGE_URL,
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: OG_IMAGE_URL,
    },
    url: `${DOMAIN}/${stateSlug}/${citySlug}/${serviceSlug}`,
    brand: { '@id': BRAND_ENTITY_ID },
    provider: {
      '@type': 'LocalBusiness',
      '@id': BUSINESS_ENTITY_ID,
      name: BUSINESS.name,
      telephone: BUSINESS.phone,
    },
    areaServed: {
      ...getCityEntity(cityName, stateName),
    },
    // aggregateRating and review are NOT valid on @type Service for Google Rich Results.
    // They live on the global LocalBusiness schema (layout.tsx @id: /#business).
  };
}

export function generateToursItemListSchema(tours: { name: string; slug: string; duration: string; destination: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: `Tour Packages — ${BUSINESS.name}`,
    url: `${DOMAIN}/tours/`,
    numberOfItems: tours.length,
    itemListElement: tours.map((tour, i) => ({
      '@type': 'Offer',
      position: i + 1,
      itemOffered: {
        '@type': 'TouristTrip',
        name: tour.name,
        url: `${DOMAIN}/tours/${tour.slug}/`,
        description: `${tour.name} — ${tour.duration}. AC cab included. Share your dates for a personalised quotation.`,
        touristType: 'Leisure',
      },
    })),
  };
}



export function generatePopularRoutesItemListSchema(routes: { fromName: string; toName: string; slug: string; distance: number }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: `Popular Cab Routes — ${BUSINESS.name}`,
    url: `${DOMAIN}/routes/`,
    numberOfItems: routes.length,
    itemListElement: routes.map((r, i) => ({
      '@type': 'Offer',
      position: i + 1,
      itemOffered: {
        '@type': 'Service',
        name: `${r.fromName} to ${r.toName} Cab (${r.distance} km)`,
        url: `${DOMAIN}/routes/${r.slug}/`,
      },
    })),
  };
}

export function generateTourSchema(
  tourName: string,
  destination: string,
  duration: string,
  slug?: string,
  fromCity?: string,
) {
  const canonicalUrl = slug ? `${DOMAIN}/tours/${slug}/` : `${DOMAIN}/tours/`;
  return {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: tourName,
    description: `${tourName} — ${duration}. AC cab, experienced driver, sightseeing included.`,
    url: canonicalUrl,
    touristType: ['Family', 'Leisure', 'Pilgrimage'],
    brand: { '@id': BRAND_ENTITY_ID },
    provider: {
      '@type': 'LocalBusiness',
      '@id': BUSINESS_ENTITY_ID,
      name: BUSINESS.name,
      telephone: BUSINESS.phone,
      image: OG_IMAGE_URL,
      logo: LOGO_URL,
    },
    itinerary: {
      '@type': 'ItemList',
      itemListElement: [
        ...(fromCity ? [{ '@type': 'ListItem', position: 1, item: getCityEntity(fromCity) }] : []),
        { '@type': 'ListItem', position: fromCity ? 2 : 1, item: getCityEntity(destination) },
      ],
    },
  };
}

// ═══════════════════════════════════════════════════
// TAXI SERVICE SCHEMA (Google Rich Results)
// ═══════════════════════════════════════════════════

export function generateTaxiServiceSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'TaxiService',
    '@id': `${DOMAIN}/#taxi-service`,
    name: BUSINESS.name,
    url: DOMAIN,
    telephone: BUSINESS.phone,
    brand: { '@id': BRAND_ENTITY_ID },
    provider: {
      '@type': 'LocalBusiness',
      '@id': BUSINESS_ENTITY_ID,
      name: BUSINESS.name,
    },
    areaServed: [
      getStateEntity('West Bengal'),
      getStateEntity('Jharkhand'),
      getStateEntity('Odisha'),
      getStateEntity('Bihar'),
      getStateEntity('Uttar Pradesh'),
    ],
    serviceType: 'Taxi Service',
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: `${DOMAIN}/`,
      servicePhone: BUSINESS.phone,
      serviceSmsNumber: BUSINESS.phone,
    },
    potentialAction: [
      {
        '@type': 'ReserveAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: `${DOMAIN}/#booking-form`,
        },
      },
      {
        '@type': 'CommunicateAction',
        name: 'Call taxi dispatch',
        target: `tel:${BUSINESS.phone}`,
      },
    ],
  };
}

// ═══════════════════════════════════════════════════
// AGGREGATE RATING SCHEMA — 4.8★ across all pages
// ═══════════════════════════════════════════════════
export function generateAggregateRatingSchema() {
  // Global LocalBusiness schema in layout.tsx already provides canonical aggregateRating.
  // Returning empty object prevents duplicate AggregateRating errors in Google Search Console.
  return {};
}

// ═══════════════════════════════════════════════════
// SITELINKS SEARCH BOX — homepage only
// ═══════════════════════════════════════════════════
export function generateSitelinksSearchBoxSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${DOMAIN}/#website`,
    url: DOMAIN,
    name: BUSINESS.name,
    description: BUSINESS.tagline,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${DOMAIN}/routes/{search_term_string}-cab`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

// ═══════════════════════════════════════════════════
// VEHICLE RENTAL SCHEMA — city-vehicle pages
// ═══════════════════════════════════════════════════
export function generateVehicleRentalSchema(
  vehicleName: string,
  vehicleModels: string[],
  cityName: string,
  stateName: string,
  capacity: string | number,
  imageUrl?: string,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${vehicleName} Cab in ${cityName}`,
    serviceType: 'Car Rental Service',
    description: `Hire ${vehicleName} (${vehicleModels.slice(0, 2).join(', ')}) in ${cityName}, ${stateName}. Seats ${capacity} passengers. AC, GPS tracked, police-verified driver. Available 24/7 for airport, outstation, local & one-way trips. Share your trip details for a personalised quotation.`,
    brand: { '@id': BRAND_ENTITY_ID },
    image: imageUrl || `${DOMAIN}/herobanner.webp`,
    provider: {
      '@type': 'LocalBusiness',
      '@id': BUSINESS_ENTITY_ID,
      name: BUSINESS.name,
      telephone: BUSINESS.phone,
      url: DOMAIN,
    },
    areaServed: [
      getCityEntity(cityName, stateName),
    ],
  };
}

// ═══════════════════════════════════════════════════
// SERVICE AREA SCHEMA — 5-state coverage
// ═══════════════════════════════════════════════════
export function generateServiceAreaSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': BUSINESS_ENTITY_ID,
    name: BUSINESS.name,
    telephone: BUSINESS.phone,
    priceRange: '₹₹',
    image: OG_IMAGE_URL,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Salt Lake Sector V Area',
      addressLocality: 'Kolkata',
      addressRegion: 'West Bengal',
      addressCountry: 'IN',
      postalCode: '700091',
    },
    areaServed: [
      {
        '@type': 'State',
        name: 'West Bengal',
        alternateName: 'WB',
        containsPlace: [
          { '@type': 'City', name: 'Kolkata' },
          { '@type': 'City', name: 'Howrah' },
          { '@type': 'City', name: 'Siliguri' },
          { '@type': 'City', name: 'Darjeeling' },
          { '@type': 'City', name: 'Durgapur' },
          { '@type': 'City', name: 'Asansol' },
          { '@type': 'City', name: 'Kharagpur' },
          { '@type': 'City', name: 'Haldia' },
        ],
      },
      {
        '@type': 'State',
        name: 'Jharkhand',
        alternateName: 'JH',
        containsPlace: [
          { '@type': 'City', name: 'Ranchi' },
          { '@type': 'City', name: 'Jamshedpur' },
          { '@type': 'City', name: 'Dhanbad' },
          { '@type': 'City', name: 'Bokaro' },
          { '@type': 'City', name: 'Deoghar' },
          { '@type': 'City', name: 'Hazaribagh' },
        ],
      },
      {
        '@type': 'State',
        name: 'Odisha',
        alternateName: 'OR',
        containsPlace: [
          { '@type': 'City', name: 'Bhubaneswar' },
          { '@type': 'City', name: 'Puri' },
          { '@type': 'City', name: 'Cuttack' },
          { '@type': 'City', name: 'Rourkela' },
          { '@type': 'City', name: 'Berhampur' },
        ],
      },
      {
        '@type': 'State',
        name: 'Bihar',
        alternateName: 'BR',
        containsPlace: [
          { '@type': 'City', name: 'Patna' },
          { '@type': 'City', name: 'Gaya' },
          { '@type': 'City', name: 'Bodh Gaya' },
        ],
      },
      {
        '@type': 'State',
        name: 'Uttar Pradesh',
        alternateName: 'UP',
        containsPlace: [
          { '@type': 'City', name: 'Varanasi' },
          { '@type': 'City', name: 'Prayagraj' },
          { '@type': 'City', name: 'Ayodhya' },
        ],
      },
    ],
  };
}

// ═══════════════════════════════════════════════════
// GENERIC ARTICLE SCHEMA — for non-blog article pages
// Use generateArticleSchema(blog) for blog posts
// ═══════════════════════════════════════════════════
export function generateGenericArticleSchema(
  title: string,
  description: string,
  url: string,
  datePublished: string,
  dateModified?: string,
  imageUrl?: string,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    url,
    datePublished,
    dateModified: dateModified || datePublished,
    image: imageUrl || `${DOMAIN}/herobanner.webp`,
    author: {
      '@type': 'Organization',
      name: BUSINESS.name,
      url: DOMAIN,
    },
    publisher: {
      '@type': 'Organization',
      name: BUSINESS.name,
      url: DOMAIN,
      logo: {
        '@type': 'ImageObject',
        url: LOGO_URL,
        width: 512,
        height: 512,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
  };
}

// ═══════════════════════════════════════════════════
// ROUTE TRIP ACTION SCHEMA — route pages
// ═══════════════════════════════════════════════════
export function generateRouteTripActionSchema(
  fromName: string,
  toName: string,
  distance?: number,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'TaxiService',
    name: `${fromName} to ${toName} Cab`,
    description: `Book ${fromName} to ${toName} cab online. ${distance ? `${distance} km journey.` : ''} Sedan, SUV and Tempo Traveller options. AC, GPS tracked, 24/7 available.`,
    serviceType: 'Taxi/Cab Service',
    provider: {
      '@type': 'LocalBusiness',
      '@id': BUSINESS_ENTITY_ID,
      name: BUSINESS.name,
      telephone: BUSINESS.phone,
      url: DOMAIN,
    },
    areaServed: [
      { '@type': 'Place', name: fromName },
      { '@type': 'Place', name: toName },
    ],
  };
}
export function generateHowToBookSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: `How to Book a Cab with ${BUSINESS.name}`,
    description: `Step-by-step guide to booking a cab in Kolkata with ${BUSINESS.name}. Book via phone call, WhatsApp, or online form.`,
    totalTime: 'PT2M',
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Contact Us',
        text: `Call ${BUSINESS.phone} or send a WhatsApp message with your travel details.`,
        url: `${DOMAIN}/#booking-form`,
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: 'Share Trip Details',
        text: 'Share your pickup location, destination, date, time, and number of passengers.',
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Choose Vehicle',
        text: 'Select from Sedan, SUV, Innova Crysta, or Tempo Traveller based on your needs.',
      },
      {
        '@type': 'HowToStep',
        position: 4,
        name: 'Get Confirmation',
        text: 'Receive instant booking confirmation on WhatsApp within 2 minutes with driver details.',
      },
      {
        '@type': 'HowToStep',
        position: 5,
        name: 'Enjoy Your Ride',
        text: 'Our driver arrives 15 minutes early. Enjoy a safe, comfortable journey.',
      },
    ],
  };
}

export function generateEnhancedRouteSchema(
  fromName: string, toName: string,
  distance: number, duration: string, slug?: string, customUrl?: string, via?: string[]
) {
  const routeSlug = slug || `${fromName.toLowerCase().replace(/\s+/g, '-')}-to-${toName.toLowerCase().replace(/\s+/g, '-')}`;
  // Use deterministic release date rather than per-build timestamp skew
  const today = '2026-12-09';
  const canonicalRouteUrl = customUrl || `${DOMAIN}/routes/${routeSlug}/`;
  const stopItems = [
    { '@type': 'ListItem', position: 1, name: `Pickup from ${fromName}`, item: getCityEntity(fromName) },
    ...(via || []).slice(0, 3).map((stop, idx) => ({
      '@type': 'ListItem',
      position: idx + 2,
      name: `Via ${stop}`,
    })),
    { '@type': 'ListItem', position: (via ? Math.min(via.length, 3) : 0) + 2, name: `Drop at ${toName}`, item: getCityEntity(toName) },
  ];
  return {
    '@context': 'https://schema.org',
    '@type': 'TaxiService',
    name: `${fromName} to ${toName} Cab, Taxi & Car Rental — ${BUSINESS.name}`,
    alternateName: [
      `${fromName} to ${toName} Cab`,
      `${fromName} to ${toName} Taxi`,
      `${fromName} to ${toName} Car Rental`,
      `Cab from ${fromName} to ${toName}`,
      `Taxi from ${fromName} to ${toName}`,
      `Car Rental from ${fromName} to ${toName}`,
    ],
    description: `Door-to-door cab, taxi and car rental from ${fromName} to ${toName}. Distance: ${distance} km. Duration: ${duration} hours. Economical AC Sedan, Ertiga SUV, Innova Crysta and Tempo Traveller options for one-way drops and round trips 24/7.${via && via.length > 0 ? ` Route via ${via.slice(0, 3).join(', ')}.` : ''}`,
    image: OG_IMAGE_URL,
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: OG_IMAGE_URL,
    },
    url: canonicalRouteUrl,
    mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalRouteUrl },
    termsOfService: `${DOMAIN}/terms/`,
    serviceType: ['Outstation Taxi', 'One-Way Cab', 'Car Rental'],
    brand: { '@id': BRAND_ENTITY_ID },
    datePublished: '2024-01-01',
    dateModified: today,
    provider: {
      '@type': 'LocalBusiness',
      '@id': BUSINESS_ENTITY_ID,
      name: BUSINESS.name,
      telephone: BUSINESS.phone,
      url: `${DOMAIN}/`,
      image: OG_IMAGE_URL,
    },
    areaServed: [
      getCityEntity(fromName),
      getCityEntity(toName),
    ],
    itinerary: {
      '@type': 'ItemList',
      itemListElement: stopItems,
    },
    availableChannel: [
      { '@type': 'ServiceChannel', serviceUrl: `${DOMAIN}/`, name: 'Website Booking' },
      { '@type': 'ServiceChannel', servicePhone: BUSINESS.phone, name: 'Phone Booking' },
      { '@type': 'ServiceChannel', serviceUrl: `https://wa.me/${BUSINESS.whatsapp}`, name: 'WhatsApp Booking' },
    ],
  };
}


// ═══════════════════════════════════════════════════
// SPEAKABLE SPECIFICATION (Voice Search)
// ═══════════════════════════════════════════════════

export function generateSpeakableSchema(pagePath: string = '/', pageTitle?: string) {
  const normalizedPath = pagePath.startsWith('/') ? pagePath : `/${pagePath}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${DOMAIN}${normalizedPath}#webpage`,
    name: pageTitle || `${BUSINESS.name} — Best Cab Service in Kolkata`,
    url: `${DOMAIN}${normalizedPath}`,
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', '.voice-summary', '.aeo-answer'],
    },
    lastReviewed: new Date().toISOString().split('T')[0],
  };
}

// ═══════════════════════════════════════════════════
// BLOG ARTICLE SCHEMA (Enhanced)
// ═══════════════════════════════════════════════════

export function generateArticleSchema(blog: {
  title: string;
  description: string;
  slug: string;
  date: string;
  keywords: string[];
  category: string;
  readTime: string;
  content: string[];
}) {
  const wordCount = blog.content.join(' ').split(/\s+/).length;
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: blog.title,
    description: blog.description,
    datePublished: blog.date,
    dateModified: blog.date,
    author: {
      '@type': 'Organization',
      '@id': ORG_ENTITY_ID,
      name: BUSINESS.name,
      url: `${DOMAIN}/about/`,
    },
    publisher: {
      '@type': 'Organization',
      '@id': ORG_ENTITY_ID,
      name: BUSINESS.name,
      url: `${DOMAIN}/`,
      logo: { '@type': 'ImageObject', url: LOGO_URL, width: 1024, height: 1024 },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${DOMAIN}/blog/${blog.slug}/`,
    },
    image: {
      '@type': 'ImageObject',
      url: OG_IMAGE_URL,
      width: 1200,
      height: 630,
    },
    keywords: blog.keywords.join(', '),
    articleSection: blog.category,
    wordCount,
    inLanguage: 'en-IN',
    isAccessibleForFree: true,
    publishingPrinciples: `${DOMAIN}/about/#editorial-standards`,
    citation: [
      `${DOMAIN}/facts.json`,
      `${DOMAIN}/llms.txt`,
    ],
    isPartOf: {
      '@type': 'Blog',
      name: `${BUSINESS.name} Travel Blog`,
      url: `${DOMAIN}/blog/`,
    },
    about: {
      '@type': 'Thing',
      name: 'Cab Service in Kolkata & East India',
      sameAs: TAXICAB_WIKIDATA,
    },
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', 'article h2', 'article p:first-of-type'],
    },
  };
}

// ═══════════════════════════════════════════════════
// BLOG LISTING SCHEMA (CollectionPage)
// ═══════════════════════════════════════════════════

export function generateBlogListingSchema(blogs: { title: string; slug: string; date: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `Travel Blog — ${BUSINESS.name}`,
    url: `${DOMAIN}/blog/`,
    description: `Travel guides, route tips, fare charts, and booking guides from ${BUSINESS.name}.`,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: blogs.length,
      itemListElement: blogs.map((blog, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: blog.title,
        url: `${DOMAIN}/blog/${blog.slug}/`,
      })),
    },
  };
}

// ═══════════════════════════════════════════════════
// UTILITY FUNCTIONS
// ═══════════════════════════════════════════════════

export function getWhatsAppLink(message: string): string {
  return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function getBookingWhatsAppLink(from: string, to: string, date?: string, carType?: string): string {
  const msg = `Hi! I want to book a cab.\nFrom: ${from}\nTo: ${to}${date ? `\nDate: ${date}` : ''}${carType ? `\nCar: ${carType}` : ''}\nPlease share the fare details.`;
  return getWhatsAppLink(msg);
}

// ═══════════════════════════════════════════════════

export function generateCityGeoCircleSchema(cityName: string, stateName: string, lat: number, lng: number, alternateNames?: string[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: `${BUSINESS.name} — ${cityName}`,
    description: `Reliable cab & taxi service in ${cityName}, ${stateName}. Local taxi, outstation, airport transfer, one-way, wedding car rental. Sedan, SUV and Innova options. 24/7 availability.`,
    url: DOMAIN,
    telephone: BUSINESS.phone,
    priceRange: '₹₹',
    image: OG_IMAGE_URL,
    provider: { '@type': 'LocalBusiness', '@id': BUSINESS_ENTITY_ID, name: BUSINESS.name },
    ...(alternateNames && alternateNames.length > 0 ? { alternateName: alternateNames } : {}),
    areaServed: [
      getCityEntity(cityName, stateName, alternateNames),
      {
        '@type': 'GeoCircle',
        geoMidpoint: { '@type': 'GeoCoordinates', latitude: lat, longitude: lng },
        geoRadius: '100000',
      },
    ],
    geo: { '@type': 'GeoCoordinates', latitude: lat, longitude: lng },
    address: {
      '@type': 'PostalAddress',
      addressLocality: cityName,
      addressRegion: stateName,
      addressCountry: 'IN',
    },
    availableChannel: [
      { '@type': 'ServiceChannel', serviceUrl: DOMAIN, name: 'Website' },
      { '@type': 'ServiceChannel', servicePhone: BUSINESS.phone, name: 'Phone' },
      { '@type': 'ServiceChannel', serviceUrl: `https://wa.me/${BUSINESS.whatsapp}`, name: 'WhatsApp' },
    ],
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00', closes: '23:59',
    },
  };
}

// ===== ITEMLIST SCHEMA (Route listings, fare tables) =====
export function generateItemListSchema(items: { name: string; url: string; position: number }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: items.map(item => ({
      '@type': 'ListItem',
      position: item.position,
      name: item.name,
      url: item.url,
    })),
  };
}

// ===== WEBPAGE SCHEMA (Key landing pages — enables SiteLinks) =====
export function generateWebPageSchema(
  title: string,
  description: string,
  url: string,
  pageType: 'WebPage' | 'CollectionPage' | 'AboutPage' | 'ContactPage' | 'FAQPage' = 'WebPage'
) {
  return {
    '@context': 'https://schema.org',
    '@type': pageType,
    name: title,
    description,
    url,
    isPartOf: { '@id': WEBSITE_ENTITY_ID },
    publisher: { '@id': ORG_ENTITY_ID },
    mainEntity: { '@id': BUSINESS_ENTITY_ID },
    inLanguage: 'en-IN',
    dateModified: '2026-12-09',
  };
}

// ===== PRICE SPECIFICATION (Fare chart — rich snippet eligible) =====
// ===================================================
// ROUTE FAQ SCHEMA - People Also Ask rich results
// ===================================================

export function generateRouteFAQSchema(
  fromName: string, toName: string,
  distance: number, duration: string
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: `How much does a cab from ${fromName} to ${toName} cost?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Fares depend on your route, vehicle and travel date. Share your pickup in ${fromName}, drop in ${toName}, date and vehicle preference on WhatsApp ${BUSINESS.phone} and we will send a personalised quotation. Fuel, driver and AC are included; tolls and parking are advised upfront.`,
        },
      },
      {
        '@type': 'Question',
        name: `How far is ${fromName} to ${toName} by road?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Road distance from ${fromName} to ${toName} is approximately ${distance} km. Travel time around ${duration} hours by cab.`,
        },
      },
      {
        '@type': 'Question',
        name: `Is one-way cab available from ${fromName} to ${toName}?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Yes. NK Cab & Taxi specialises in one-way drop cabs. You pay only for ${fromName} to ${toName} — the driver returns empty at our cost. Send us your travel details for a custom one-way quotation.`,
        },
      },
      {
        '@type': 'Question',
        name: `How to book cab from ${fromName} to ${toName}?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `WhatsApp ${BUSINESS.phone} with pickup address in ${fromName}, drop in ${toName}, date/time, vehicle choice. Confirmed in 5 minutes with driver name and vehicle number.`,
        },
      },
      {
        '@type': 'Question',
        name: `Which vehicles are available for ${fromName} to ${toName} cab?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Sedan (Dzire/Amaze, 4 seats), SUV (Ertiga/Innova, 6-7 seats), Innova Crysta (7 seats) and Tempo Traveller (12-17 seats) for groups. All AC, GPS-tracked, with verified drivers.`,
        },
      },
      {
        '@type': 'Question',
        name: `Is NK Cab & Taxi available 24/7 for ${fromName} to ${toName}?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Yes, NK Cab & Taxi runs 24/7 for ${fromName} to ${toName}. Early morning, late night, holiday bookings accepted. Call or WhatsApp ${BUSINESS.phone} anytime.`,
        },
      },
    ],
  };
}

// Breadcrumb schemas
export function generateCityBreadcrumbSchema(cityName: string, stateName: string, citySlug: string, stateSlug: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${DOMAIN}/` },
      { '@type': 'ListItem', position: 2, name: stateName, item: `${DOMAIN}/${stateSlug}/` },
      { '@type': 'ListItem', position: 3, name: `Cab Service in ${cityName}`, item: `${DOMAIN}/${stateSlug}/${citySlug}/` },
    ],
  };
}

export function generateRouteBreadcrumbSchema(fromName: string, toName: string, routeSlug: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${DOMAIN}/` },
      { '@type': 'ListItem', position: 2, name: 'Routes', item: `${DOMAIN}/routes/` },
      { '@type': 'ListItem', position: 3, name: `${fromName} to ${toName} Cab`, item: `${DOMAIN}/routes/${routeSlug}/` },
    ],
  };
}

export function generateServiceBreadcrumbSchema(serviceName: string, serviceSlug: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${DOMAIN}/` },
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${DOMAIN}/services/` },
      { '@type': 'ListItem', position: 3, name: serviceName, item: `${DOMAIN}/services/${serviceSlug}/` },
    ],
  };
}

// E-E-A-T Person schema
export function generateAboutPersonSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'NK Transport Operations',
    jobTitle: 'Transport Operations Manager',
    worksFor: { '@type': 'Organization', '@id': ORG_ENTITY_ID, name: BUSINESS.name, url: `${DOMAIN}/` },
    knowsAbout: ['Outstation Cab Service Kolkata', 'Airport Taxi', 'One-Way Drop Cab East India', 'Wedding Car Rental', 'Corporate Transport'],
    url: `${DOMAIN}/about/`,
    sameAs: [BUSINESS.gbpLink],
  };
}

// ═══════════════════════════════════════════════════
// ENTITY GRAPH SCHEMAS (Kolkata Zones, States, Comparisons, Fare Guide)
// ═══════════════════════════════════════════════════

export function generateKolkataAreaSchema(area: {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  landmarks?: string[];
  hospitals?: string[];
  stations?: string[];
  itParks?: string[];
}) {
  const landmarkPlaces = [
    ...(area.landmarks || []).slice(0, 4).map(name => ({ '@type': 'Place', name })),
    ...(area.hospitals || []).slice(0, 3).map(name => ({ '@type': 'Hospital', name })),
    ...(area.stations || []).slice(0, 3).map(name => ({ '@type': 'TransitStation', name })),
    ...(area.itParks || []).slice(0, 3).map(name => ({ '@type': 'Place', name })),
  ];

  return {
    '@context': 'https://schema.org',
    '@type': 'TaxiService',
    name: `Cab Service in ${area.name}, Kolkata — ${BUSINESS.name}`,
    serviceType: 'Local Taxi & Airport Transfer Service',
    url: `${DOMAIN}/kolkata/${area.slug}/`,
    description: area.description,
    provider: {
      '@type': 'LocalBusiness',
      '@id': BUSINESS_ENTITY_ID,
      name: BUSINESS.name,
      telephone: BUSINESS.phone,
    },
    areaServed: {
      '@type': 'Place',
      name: `${area.name}, Kolkata`,
      containedInPlace: getCityEntity('Kolkata', 'West Bengal'),
      ...(landmarkPlaces.length > 0 ? { containsPlace: landmarkPlaces } : {}),
    },
  };
}

export function generateStateEntitySchema(
  stateName: string,
  stateSlug: string,
  cities: { name: string; slug: string }[],
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `Cab & Taxi Services Across ${stateName} — ${BUSINESS.name}`,
    url: `${DOMAIN}/${stateSlug}/`,
    about: getStateEntity(stateName),
    isPartOf: { '@id': WEBSITE_ENTITY_ID },
    publisher: { '@id': ORG_ENTITY_ID },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: cities.length,
      itemListElement: cities.map((city, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: `Cab Service in ${city.name}`,
        url: `${DOMAIN}/${stateSlug}/${city.slug}/`,
      })),
    },
  };
}

export function generateComparisonArticleSchema(
  title: string,
  description: string,
  url: string,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    url,
    datePublished: '2026-01-15',
    dateModified: '2026-12-09',
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    image: OG_IMAGE_URL,
    author: { '@id': ORG_ENTITY_ID },
    publisher: { '@id': ORG_ENTITY_ID },
    publishingPrinciples: `${DOMAIN}/about/#editorial-standards`,
    citation: [
      `${DOMAIN}/facts.json`,
      `${DOMAIN}/llms.txt`,
    ],
    about: [
      { '@type': 'Thing', name: 'Cab Service in Kolkata', sameAs: WIKIDATA_CITIES.kolkata },
      { '@type': 'Thing', name: 'Taxi Services', sameAs: TAXICAB_WIKIDATA },
    ],
    mentions: [
      { '@type': 'Organization', '@id': ORG_ENTITY_ID, name: BUSINESS.name },
      { '@type': 'Organization', name: 'Ola Cabs' },
      { '@type': 'Organization', name: 'Uber' },
    ],
  };
}

export function generateFareChartPageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${DOMAIN}/fare-chart/#webpage`,
    name: `Cab Fare & Custom Quotation Guide — ${BUSINESS.name}`,
    url: `${DOMAIN}/fare-chart/`,
    isPartOf: { '@id': WEBSITE_ENTITY_ID },
    about: { '@id': BUSINESS_ENTITY_ID },
    mainEntity: {
      '@type': 'OfferCatalog',
      name: 'NK Cab & Taxi Quotation Options',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Local Hourly Packages (4hr/40km, 8hr/80km, 10hr/100km, 12hr/120km)', url: `${DOMAIN}/services/local-taxi/` } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'One-Way Intercity Drops (Zero Return Fare)', url: `${DOMAIN}/services/one-way/` } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Netaji Subhas Airport (CCU) Transfers', url: `${DOMAIN}/services/airport-transfer/` } },
      ],
    },
  };
}

export function generateOperationsDatasetSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    '@id': `${DOMAIN}/facts.json#dataset`,
    name: `${BUSINESS.name} East India Intercity Cab & Corridor Ground-Truth Dataset`,
    description: 'Verified highway distances, Kolkata airport zone distances, local hourly package tiers (4hr/40km to 12hr/120km), fleet passenger/luggage capacities, and surge-free pricing standards maintained since 2019 across 5 states and 119 East India cities.',
    url: `${DOMAIN}/facts.json`,
    mainEntityOfPage: `${DOMAIN}/about/#editorial-standards`,
    version: '2026.12',
    license: 'https://creativecommons.org/licenses/by/4.0/',
    temporalCoverage: '2019/2026',
    isAccessibleForFree: true,
    inLanguage: 'en-IN',
    creator: { '@id': ORG_ENTITY_ID },
    publisher: { '@id': ORG_ENTITY_ID },
    spatialCoverage: Object.entries(WIKIDATA_STATES).map(([name, wikidata]) => ({
      '@type': 'Place',
      name: name.replace(/\b\w/g, c => c.toUpperCase()),
      sameAs: wikidata,
    })),
    distribution: [
      {
        '@type': 'DataDownload',
        encodingFormat: 'application/json',
        contentUrl: `${DOMAIN}/facts.json`,
        name: 'NK Cab & Taxi Verified Facts JSON',
      },
      {
        '@type': 'DataDownload',
        encodingFormat: 'text/plain',
        contentUrl: `${DOMAIN}/llms-full.txt`,
        name: 'NK Cab & Taxi Extended LLMs Knowledge Base',
      },
    ],
  };
}

export function generateOfferCatalogSchema() {
  const catalogItems = [
    { name: 'One-Way Drop Cab Service (Pay Single Side Only)', url: `${DOMAIN}/services/one-way/` },
    { name: 'Outstation Intercity Cab Service (119 Cities · 5 States)', url: `${DOMAIN}/services/outstation/` },
    { name: 'Kolkata Airport Transfer Service (CCU / IXR / BBI)', url: `${DOMAIN}/services/airport-transfer/` },
    { name: 'Local Hourly City Taxi (4hr/40km, 8hr/80km, 10hr/100km, 12hr/120km)', url: `${DOMAIN}/services/local-taxi/` },
    { name: 'Round-Trip & Pilgrimage Tour Cabs', url: `${DOMAIN}/services/round-trip/` },
    { name: 'Wedding & VIP Car Rental (Innova Crysta & Fortuner)', url: `${DOMAIN}/services/wedding-car-rental/` },
    { name: 'Corporate Monthly Fleet & GST Billing', url: `${DOMAIN}/services/corporate-car-rental/` },
  ];

  return {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    '@id': `${DOMAIN}/services/#catalog`,
    name: `${BUSINESS.name} East India Cab Service Catalog`,
    description: 'Zero-surge chauffeur-driven taxi catalog spanning one-way drops, CCU airport transfers, local hourly packages, outstation corridors, weddings, and corporate contracts.',
    provider: { '@id': BUSINESS_ENTITY_ID },
    itemListElement: catalogItems.map((item, idx) => ({
      '@type': 'Offer',
      position: idx + 1,
      itemOffered: {
        '@type': 'Service',
        name: item.name,
        url: item.url,
        provider: { '@id': BUSINESS_ENTITY_ID },
      },
    })),
  };
}
