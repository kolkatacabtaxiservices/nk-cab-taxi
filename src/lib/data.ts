import citiesData from '@/data/cities.json';
import fleetData from '@/data/fleet.json';
import toursData from '@/data/tours.json';

export interface City {
  name: string;
  slug: string;
  alternateNames?: string[];
  lat: number;
  lng: number;
  type?: string;
  tourist: boolean;
  description: string;
  landmarks: string[];
  airport?: string;
  railway?: string;
}

export interface StateData {
  name: string;
  capital: string;
  slug: string;
  description: string;
  cities: City[];
}

export interface Route {
  from: string;
  fromName: string;
  fromState: string;
  to: string;
  toName: string;
  toState: string;
  distance: number;
  duration: string;
  slug: string;
  via: string[];
}

const states = citiesData as Record<string, StateData>;

export function getAllStates(): StateData[] {
  return Object.values(states);
}

/** Ensures bare duration ranges like "3-4" render with units ("3-4 hrs"). */
export function formatDuration(duration: string): string {
  const clean = duration.trim();
  if (!clean) return '';
  return /(hr|hour|min)/i.test(clean) ? clean : `${clean} hrs`;
}

export function getState(slug: string): StateData | undefined {
  return states[slug];
}

export function getAllStateSlugs(): string[] {
  return Object.keys(states);
}

export function getAllCities(): (City & { state: string; stateName: string })[] {
  const cities: (City & { state: string; stateName: string })[] = [];
  for (const [stateSlug, stateData] of Object.entries(states)) {
    for (const city of stateData.cities) {
      cities.push({
        ...city,
        state: stateSlug,
        stateName: stateData.name,
      });
    }
  }
  return cities;
}

export function getCity(stateSlug: string, citySlug: string): City | undefined {
  return states[stateSlug]?.cities.find(c => c.slug === citySlug);
}

export function getCitiesByState(stateSlug: string): City[] {
  return states[stateSlug]?.cities || [];
}

export function getHubCities(): (City & { state: string; stateName: string })[] {
  return getAllCities().filter(c => c.type === 'hub');
}

export function getTouristCities(): (City & { state: string; stateName: string })[] {
  return getAllCities().filter(c => c.tourist);
}

export function getFleet() {
  return fleetData;
}

export const VEHICLE_SLUGS = ['sedan', 'suv', 'tempo', 'luxury'] as const;
export type VehicleSlug = typeof VEHICLE_SLUGS[number];

export function getVehicles() {
  return fleetData.vehicles;
}

export function getVehicle(slug: string) {
  return fleetData.vehicles.find(v => v.id === slug);
}

export function getVehicleSlugs(): string[] {
  return VEHICLE_SLUGS as unknown as string[];
}

export function getServices() {
  return fleetData.services;
}

export const BUSINESS = {
  name: 'NK Cab & Taxi',
  phone: '+919883619471',
  phoneDisplay: '+91 988-361-9471',
  whatsapp: '919883619471',
  whatsappLink: 'https://wa.me/919883619471',
  email: 'nkcabtaxi@gmail.com',
  tagline: 'Your Trusted Cab & Taxi Service in Kolkata & East India',
  hours: '24/7, 365 Days',
  payment: 'Cash, UPI, Card, Online Transfer',
  // Single source of truth for the site domain. Override per-deployment via
  // NEXT_PUBLIC_SITE_URL (Cloudflare Pages env var) — prevents cross-domain
  // canonical/sitemap leaks when this codebase is deployed elsewhere.
  domain: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.nkcabtaxi.com',
  foundYear: 2019,
  gbpLink: 'https://g.page/r/CVj0IXiBoX-NEBM/review',
  gbpReviewLink: 'https://g.page/r/CVj0IXiBoX-NEBM/review',
  externalSameAs: Array.from(
    new Set([
      ...(process.env.NEXT_PUBLIC_SOCIAL_PROFILES || '')
        .split(',')
        .map(url => url.trim())
        .filter(url => /^https?:\/\//i.test(url)),
      'https://www.safarcabby.com/kolkata/nk-cab-taxi-kolkata-west-bengal',
      'https://www.trustpilot.com/review/nkcabtaxi.com',
      'https://www.hotfrog.in/company/AaJpLsc6cnW0h5rW-r701g/nk-cab-taxi/kolkata/taxi-services',
      'https://in.enrollbusiness.com/BusinessProfile/8079357/NK-Cab-Taxi-Kolkata-700091-West-Bengal',
      'https://global.showmelocal.com/40621392-nk-cab-taxi-taxi-service-kolkata',
      'https://www.brownbook.net/business/56449273/nk-cab-taxi',
      'https://about.me/nkcabtaxi',
      'https://nkcabtaxi.substack.com/',
      'https://nkcabtaxi.blogspot.com/',
      'https://gravatar.com/nkcabtaxi',
      'https://www.tripoto.com/profile/nehakhatun78684113',
      'https://in.pinterest.com/nkcabtaxi/',
      'https://www.quora.com/profile/Neha-Khatun-299',
      'https://www.crunchbase.com/organization/nk-cab-taxi',
      'https://www.youtube.com/@nkcabtaxi',
    ]),
  ),
  states: ['West Bengal', 'Jharkhand', 'Odisha', 'Bihar', 'Uttar Pradesh'],
  hubs: ['Kolkata', 'Ranchi', 'Bhubaneswar', 'Jamshedpur', 'Patna'],
};

export interface TourItinerary {
  day: number;
  title: string;
  details: string;
}

export interface Tour {
  id: string;
  name: string;
  slug: string;
  duration: string;
  days: number;
  fromCity: string;
  fromSlug: string;
  destination: string;
  state: string;
  distance: number;
  category: string;
  highlights: string[];
  description: string;
  itinerary: TourItinerary[];
  included: string[];
  excluded: string[];
}

const tours = toursData as Tour[];

export function getTours(): Tour[] {
  return tours;
}

export function getTour(slug: string): Tour | undefined {
  return tours.find(t => t.slug === slug);
}

export function getTourSlugs(): string[] {
  return tours.map(t => t.slug);
}

export function getToursByCategory(category: string): Tour[] {
  return tours.filter(t => t.category === category);
}

export function getToursFromCity(citySlug: string): Tour[] {
  return tours.filter(t => t.fromSlug === citySlug);
}
