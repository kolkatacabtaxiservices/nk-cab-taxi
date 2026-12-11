import enrichmentData from '@/data/route-enrichment.json';

export interface RouteTollItem {
  plaza: string;
  note?: string;
}

export interface RouteVerifiedReview {
  author: string;
  originCity?: string;
  date: string;
  vehicle: string;
  comment: string;
}

export interface RouteLeadDriver {
  name: string;
  experienceYears: number;
  corridorSpecialty: string;
}

export interface RoutePhoto {
  url: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
}

export interface RouteEnrichment {
  corridorBrief: string;
  tollAndPermitNote: string;
  checkpoints: string[];
  routePhoto?: RoutePhoto;
  tolls?: RouteTollItem[];
  customerReviews?: RouteVerifiedReview[];
  leadDriver?: RouteLeadDriver;
}

const ENRICHMENTS = enrichmentData as Record<string, RouteEnrichment>;

export function getRouteEnrichment(slug: string): RouteEnrichment | undefined {
  return ENRICHMENTS[slug];
}
