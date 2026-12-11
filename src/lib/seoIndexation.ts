import type { City } from './data';

export type CityServiceType =
  | 'local'
  | 'outstation'
  | 'one-way'
  | 'round-trip'
  | 'airport-transfer'
  | 'wedding-car';

/**
 * Top commercial, metro, and tourist cities whose dedicated service sub-pages
 * have genuine standalone search demand and unique local context.
 * Secondary towns keep their main /[state]/[city]/ page indexable while
 * marking repetitive service sub-pages noindex,follow to prevent scaled content dilution.
 */
export const PRIORITY_SERVICE_CITY_SLUGS = new Set([
  'kolkata',
  'howrah',
  'kolkata-airport',
  'siliguri',
  'darjeeling',
  'kalimpong',
  'durgapur',
  'asansol',
  'bardhaman',
  'kharagpur',
  'haldia',
  'malda',
  'digha',
  'mandarmani',
  'bolpur-shantiniketan',
  'shantiniketan',
  'murshidabad',
  'kalyani',
  'krishnanagar',
  'barasat',
  'midnapore',
  'bankura',
  'purulia',
  'cooch-behar',
  'jalpaiguri',
  'mayapur',
  'gangasagar',
  'ranchi',
  'jamshedpur',
  'dhanbad',
  'bokaro',
  'deoghar',
  'hazaribagh',
  'bhubaneswar',
  'puri',
  'cuttack',
  'rourkela',
  'sambalpur',
  'konark',
  'berhampur',
  'patna',
  'gaya',
  'bodh-gaya',
  'rajgir',
  'muzaffarpur',
  'varanasi',
  'prayagraj',
]);

export const AIRPORT_CATCHMENT_CITY_SLUGS = new Set([
  'kolkata',
  'howrah',
  'kolkata-airport',
  'dum-dum',
  'barasat',
  'siliguri',
  'darjeeling',
  'durgapur',
  'asansol',
  'ranchi',
  'jamshedpur',
  'deoghar',
  'bhubaneswar',
  'puri',
  'cuttack',
  'patna',
  'gaya',
  'bodh-gaya',
  'varanasi',
  'prayagraj',
]);

export const KOLKATA_LOCAL_DELEGATED_CITIES = new Set([
  'kolkata',
  'howrah',
  'kolkata-airport',
  'dum-dum',
  'barasat',
]);

export const DELEGATED_CITY_PAGE_SLUGS = new Set([
  'kolkata-airport',
  'dum-dum',
  'salt-lake-kolkata',
  'new-town-kolkata',
]);

export function isCityPageIndexable(citySlug: string): boolean {
  return !DELEGATED_CITY_PAGE_SLUGS.has(citySlug);
}

export function isCityServiceIndexable(city: City, service: CityServiceType): boolean {
  // Yield Kolkata local city taxi & CCU airport keywords to kolkatacabservice.com
  // to eliminate cross-domain keyword cannibalization; nkcabtaxi.com owns East India outstation/intercity.
  if ((service === 'local' || service === 'airport-transfer') && KOLKATA_LOCAL_DELEGATED_CITIES.has(city.slug)) {
    return false;
  }
  if (service === 'airport-transfer') {
    return Boolean(city.airport) || AIRPORT_CATCHMENT_CITY_SLUGS.has(city.slug);
  }
  return city.type === 'hub' || PRIORITY_SERVICE_CITY_SLUGS.has(city.slug);
}
