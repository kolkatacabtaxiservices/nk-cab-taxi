import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  MapPin, Clock, Route, Phone, ArrowRight, ArrowLeft, CheckCircle,
  XCircle, ShieldCheck, Sun, Luggage, Car, Users, CalendarClock,
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import BookingForm from '@/components/BookingForm';
import FAQSection from '@/components/FAQSection';
import GoogleMapEmbed from '@/components/GoogleMapEmbed';
import HeroBanner from '@/components/HeroBanner';
import QuickAnswerBox from '@/components/QuickAnswerBox';
import AioKeyTakeaways from '@/components/AioKeyTakeaways';
import GeoCitationBlock from '@/components/GeoCitationBlock';
import LlmDecisionBlock from '@/components/LlmDecisionBlock';
import RelatedGuides from '@/components/RelatedGuides';
import IntentCabMatcher from '@/components/IntentCabMatcher';
import RouteBookmarkButton from '@/components/RouteBookmarkButton';
import TransparentFareBreakdown from '@/components/TransparentFareBreakdown';
import { getCity, getState, formatDuration, BUSINESS } from '@/lib/data';
import { getGuidesForRoute } from '@/lib/topicalClusters';
import { getRoute, getRoutesFrom } from '@/lib/routeData';
import { getIndexableRouteSlugs, getRouteCanonicalHref, isCrawlableRouteSlug, isIndexableRouteSlug } from '@/lib/routeDataStatic';
import { generateRoutePageContent } from '@/lib/routeContent';
import { getRouteEnrichment } from '@/lib/routeEnrichment';
import { generateFaqSchema, generateBreadcrumbSchema, generateEnhancedRouteSchema, generateSpeakableSchema, formatMetaDescription, fitTitle, HERO_BANNER_IMAGES, INDEXABLE_ROBOTS } from '@/lib/seo';
import { parseParagraphsWithBold } from '@/lib/textHelper';

export const dynamic = 'force-static';
export const dynamicParams = false;
export const revalidate = false;

export function generateStaticParams() {
  return getIndexableRouteSlugs().map(route => ({ route }));
}

export async function generateMetadata({ params }: { params: Promise<{ route: string }> }): Promise<Metadata> {
  const route = await getRoute((await params).route);
  if (!route) return {};
  const fromCity = getCity(route.fromState, route.from);
  const toCity = getCity(route.toState, route.to);
  const durationLabel = formatDuration(route.duration);
  const hash = (route.fromName + route.toName).split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const tv = hash % 4;
  const dv = hash % 4;
  const viaHint = route.via.length > 0 ? ` via ${route.via.slice(0, 2).join(', ')}` : '';
  const altWords = [
    ...(fromCity?.alternateNames || []).slice(0, 1),
    ...(toCity?.alternateNames || []).slice(0, 1),
  ];
  const altSuffix = altWords.length > 0 ? ` (${altWords.join(', ')})` : '';

  const titleSets = [
    [
      `${route.fromName} to ${route.toName} Cab & One-Way Taxi | NK Cab`,
      `${route.fromName} to ${route.toName} Cab & Taxi | NK Cab`,
      `${route.fromName} to ${route.toName} Cab | NK Cab`,
    ],
    [
      `${route.fromName} to ${route.toName} Taxi | One-Way & Return | NK Cab`,
      `${route.fromName} to ${route.toName} One-Way Cab | NK Cab`,
      `${route.fromName} to ${route.toName} Taxi | NK Cab`,
    ],
    [
      `Book ${route.fromName} to ${route.toName} Cab (${route.distance} km) | NK Cab`,
      `${route.fromName} to ${route.toName} Cab (${route.distance} km) | NK Cab`,
      `${route.fromName} to ${route.toName} Cab | NK Cab`,
    ],
    [
      `${route.fromName}–${route.toName} Cab Service | Sedan & Innova | NK Cab`,
      `${route.fromName}–${route.toName} Cab & Taxi | NK Cab`,
      `${route.fromName}–${route.toName} Cab | NK Cab`,
    ],
  ];
  const title = fitTitle(titleSets[tv]);

  const descVariants = [
    `Book AC cab, taxi or car rental from ${route.fromName} to ${route.toName}${altSuffix} (${route.distance} km, ${durationLabel}${viaHint}). One-way & round trip 24/7. Call ${BUSINESS.phone}.`,
    `${route.fromName} to ${route.toName} one-way drop & round-trip taxi (${route.distance} km, ~${durationLabel}${viaHint}). AC Dzire, Ertiga & Innova Crysta with zero surge. Call ${BUSINESS.phone}.`,
    `Need a cab from ${route.fromName} to ${route.toName}? Private ${route.distance} km highway transfer in ${durationLabel}${viaHint}. Verified drivers, upfront quote. Call ${BUSINESS.phone}.`,
    `24/7 intercity taxi from ${route.fromName} to ${route.toName}${altSuffix} — ${route.distance} km in ${durationLabel}. Sedan, SUV & Tempo Traveller for drops or tours. Call ${BUSINESS.phone}.`,
  ];
  const enrichment = getRouteEnrichment(route.slug);
  const pageImage = enrichment?.routePhoto || HERO_BANNER_IMAGES.default;
  const description = formatMetaDescription(descVariants[dv]);
  const canonicalUrl = `${BUSINESS.domain}/routes/${route.slug}/`;
  return {
    title,
    description,
    openGraph: {
      title: `${route.fromName} to ${route.toName} Cab, Taxi & Car Rental | ${BUSINESS.name}`,
      description,
      type: 'website',
      siteName: BUSINESS.name,
      url: canonicalUrl,
      locale: 'en_IN',
      images: [{ url: pageImage.url, width: pageImage.width, height: pageImage.height, alt: enrichment?.routePhoto?.alt || `Cab, taxi and car rental from ${route.fromName} to ${route.toName} — ${BUSINESS.name}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${route.fromName} to ${route.toName} Cab, Taxi & Car Rental | ${BUSINESS.name}`,
      description,
      images: [pageImage.url],
    },
    alternates: { canonical: canonicalUrl },
    other: { thumbnail: pageImage.url },
    robots: isIndexableRouteSlug(route.slug)
      ? INDEXABLE_ROBOTS
      : { index: false, follow: true },
  };
}

function SectionHead({ index, label, title }: { index: string; label: string; title: string }) {
  return (
    <div className="mb-4">
      <div className="flex items-center gap-3 mb-2">
        <span className="nk-mono text-[11px] font-semibold text-[#881337]">{index}</span>
        <span className="nk-eyebrow">{label}</span>
      </div>
      <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] text-balance">{title}</h2>
      <div className="nk-rule mt-3" />
    </div>
  );
}

export default async function RoutePage({ params }: { params: Promise<{ route: string }> }) {
  const route = await getRoute((await params).route);
  if (!route) notFound();

  const fromCity = getCity(route.fromState, route.from);
  const toCity = getCity(route.toState, route.to);
  const fromState = getState(route.fromState);
  const toState = getState(route.toState);
  const content = generateRoutePageContent({
    route,
    fromCity,
    toCity,
    fromStateName: fromState?.name,
    toStateName: toState?.name,
  });

  const durationLabel = formatDuration(route.duration);
  const enrichment = getRouteEnrichment(route.slug);
  const popularSearches = content.popularKeywords.slice(0, 8);
  const getRouteHref = getRouteCanonicalHref;
  const rawOnward = (await getRoutesFrom(route.to)).filter((r) => r.to !== route.from);
  const onwardRoutes = rawOnward.filter((r) => isCrawlableRouteSlug(r.slug)).slice(0, 6);
  const reverseIsIndexable = isCrawlableRouteSlug(content.reverseRouteSlug);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateEnhancedRouteSchema(route.fromName, route.toName, route.distance, durationLabel, route.slug, undefined, route.via)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSpeakableSchema(`/routes/${route.slug}/`, `${route.fromName} to ${route.toName} Cab Service`)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFaqSchema(content.faqs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateBreadcrumbSchema([
              { name: 'Home', url: `${BUSINESS.domain}/` },
              { name: 'Routes', url: `${BUSINESS.domain}/routes/` },
              { name: `${route.fromName} to ${route.toName}`, url: `${BUSINESS.domain}/routes/${route.slug}/` },
            ])
          ),
        }}
      />

      {/* ── Hero ── */}
      <section className="relative text-white py-12 lg:py-16 overflow-hidden">
        <HeroBanner />
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <Breadcrumbs items={[{ name: 'Routes', href: '/routes' }, { name: `${route.fromName} to ${route.toName}`, href: `/routes/${route.slug}` }]} light />
          <span className="nk-eyebrow nk-eyebrow-light mt-4 mb-3">Outstation cab · Taxi · Car rental</span>
          <h1 className="nk-display text-4xl md:text-5xl lg:text-6xl mb-4 max-w-3xl">
            {route.fromName} <span className="italic text-gradient-light">to</span> {route.toName} Cab, Taxi &amp; Car Rental
          </h1>
          <p className="text-white/75 max-w-2xl mb-6">
            Door-to-door AC cab, taxi and car rental from {route.fromName} to {route.toName} ({route.distance} km, {durationLabel}). Book budget Sedan, Ertiga SUV, Innova Crysta or Tempo Traveller for one-way drops or round trips 24/7.
          </p>

          {/* Route line visual */}
          <div className="flex items-center gap-3 max-w-md nk-mono text-xs uppercase tracking-wider">
            <span className="flex items-center gap-1.5 text-[#fcd34d]">
              <span className="w-2 h-2 rounded-full bg-[#9f1239]" /> {route.fromName}
            </span>
            <span className="flex-1 h-px bg-white/20 relative">
              <span className="absolute right-0 -top-[3px] w-1.5 h-1.5 rounded-full bg-[#f59e0b]" />
            </span>
            <span className="flex items-center gap-1.5 text-[#fcd34d]">
              {route.toName} <span className="w-2 h-2 rounded-full bg-[#f59e0b]" />
            </span>
          </div>

          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8 max-w-2xl">
            {[
              { icon: <Route size={15} />, label: 'Distance', value: `${route.distance} km` },
              { icon: <Clock size={15} />, label: 'Duration', value: durationLabel },
              { icon: <Car size={15} />, label: 'Vehicles', value: 'Sedan · SUV · Tempo' },
              { icon: <CalendarClock size={15} />, label: 'Availability', value: '24/7, 365 days' },
            ].map((s, i) => (
              <div key={i} className="border border-white/12 bg-white/[0.04] rounded-lg px-3 py-2.5">
                <dt className="flex items-center gap-1.5 nk-mono text-[10px] uppercase tracking-wider text-white/45">
                  {s.icon} {s.label}
                </dt>
                <dd className="text-white text-sm font-semibold mt-1">{s.value}</dd>
              </div>
            ))}
          </dl>

          {/* Above-the-fold Transactional Intent Bar */}
          <div className="flex flex-wrap gap-3 mt-7">
            <a
              href="#booking-form"
              className="nk-mono inline-flex items-center gap-2 px-6 py-3.5 btn-primary text-xs sm:text-sm uppercase tracking-wider"
            >
              Get {route.fromName}–{route.toName} Quote <ArrowRight size={15} />
            </a>
            <a
              href={`tel:${BUSINESS.phone}`}
              className="nk-mono inline-flex items-center gap-2 px-5 py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/25 rounded-lg text-xs sm:text-sm uppercase tracking-wider transition-colors"
            >
              <Phone size={15} /> Call {BUSINESS.phoneDisplay}
            </a>
            <a
              href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(`Hi! I need a cab from ${route.fromName} to ${route.toName}.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="nk-mono inline-flex items-center gap-2 px-5 py-3.5 bg-[#1f8a54] hover:bg-[#177045] text-white font-bold rounded-lg text-xs sm:text-sm uppercase tracking-wider transition-colors"
            >
              WhatsApp Quote
            </a>
            <RouteBookmarkButton
              slug={route.slug}
              fromName={route.fromName}
              toName={route.toName}
              distance={route.distance}
              duration={route.duration}
            />
          </div>
        </div>
      </section>

      {/* ── Body ── */}
      <section className="max-w-7xl mx-auto px-4 py-12 lg:py-16 grid lg:grid-cols-[1fr_420px] gap-10 lg:gap-12">
        <div className="min-w-0">
          <div className="mb-10">
            <QuickAnswerBox
              voiceQuery={`Say: "Book a cab or car rental from ${route.fromName} to ${route.toName}"`}
              question={`What is the distance, drive time, and cab or car rental option from ${route.fromName} to ${route.toName}?`}
              answer={`The road distance from ${route.fromName} to ${route.toName} is approximately ${route.distance} km, taking ${durationLabel} by AC cab${route.via.length > 0 ? ` via ${route.via.slice(0, 3).join(', ')}` : ''}. NK Cab & Taxi provides economical one-way drops, round-trip taxis, and outstation car rentals in Sedan, Ertiga SUV, Innova Crysta, and Tempo Traveller with verified drivers 24/7.`}
              facts={[
                { label: 'Road Distance', value: `${route.distance} km` },
                { label: 'Drive Time', value: durationLabel },
                { label: 'Trip Options', value: 'One-Way & Return' },
                { label: 'Fleet', value: 'Budget Sedan · Innova' },
              ]}
            />
          </div>

          <AioKeyTakeaways
            title={`${route.fromName} to ${route.toName} cab summary`}
            items={[
              { label: 'Distance & duration', value: `${route.distance} km road journey averaging ${durationLabel}${route.via.length > 0 ? ` via ${route.via.slice(0, 3).join(', ')}` : ''}.` },
              { label: 'Booking flexibility', value: '24/7 pickup from home, hotel, airport, or railway station with zero midnight surcharge.' },
              { label: 'Fare transparency', value: 'Upfront directional quote via WhatsApp; highway tolls and parking billed strictly at actuals.' },
            ]}
          />

          {/* Overview */}
          <div className="mb-10">
            <SectionHead index="01" label="Plan your trip" title={`Book cab, taxi or car rental from ${route.fromName} to ${route.toName}`} />
            <p className="text-[#14202b]/75 leading-relaxed">
              We serve travellers booking a cab, taxi, or car rental from {fromCity?.name || route.fromName}
              {fromState ? `, ${fromState.name}` : ''} to {toCity?.name || route.toName}
              {toState ? `, ${toState.name}` : ''}. Choose an economical AC Sedan, Ertiga SUV, Innova Crysta, or Tempo Traveller for a one-way drop or round trip, and our team will share an upfront WhatsApp quotation.
            </p>
          </div>

          {/* About the route */}
          <article className="mb-10">
            <SectionHead index="02" label="Route guide" title={`${route.fromName} to ${route.toName} taxi & car rental guide`} />
            <div className="space-y-4">
              {content.aboutContent.map((paragraph, index) => (
                <p key={index} className="text-[#14202b]/75 leading-relaxed">{paragraph}</p>
              ))}
            </div>
            <GeoCitationBlock
              title={`${route.fromName} to ${route.toName} route verification`}
              sourcePath={`/routes/${route.slug}/`}
              stats={[
                { label: 'Road Distance', value: `${route.distance} km` },
                { label: 'Est. Drive Time', value: durationLabel },
                { label: 'Trip Format', value: 'One-Way / Return' },
                { label: 'Surge Policy', value: 'Zero' },
              ]}
              methodology={`Distance (${route.distance} km) and average drive duration (${durationLabel}) from ${route.fromName} to ${route.toName}${route.via.length > 0 ? ` via ${route.via.slice(0, 3).join(', ')}` : ''} reflect active chauffeur dispatch records with pre-confirmed directional quotes.`}
            />
          </article>

          {/* Road + tips */}
          <div className="grid sm:grid-cols-2 gap-6 mb-10">
            <div className="nk-ticket p-5" style={{ borderTop: '3px solid #9f1239' }}>
              <span className="nk-eyebrow mb-2">The road</span>
              <h3 className="nk-display text-xl text-[#101c24] mb-2">Road &amp; route conditions</h3>
              <p className="text-[#14202b]/70 text-sm leading-relaxed">{content.roadDescription}</p>
            </div>
            <div className="nk-ticket p-5" style={{ borderTop: '3px solid #f59e0b' }}>
              <span className="nk-eyebrow mb-2">Planning tips</span>
              <h3 className="nk-display text-xl text-[#101c24] mb-2">Before you leave</h3>
              <ul className="space-y-2">
                {content.travelTips.map((tip, i) => (
                  <li key={i} className="flex gap-2 text-[#14202b]/70 text-sm leading-relaxed">
                    <span className="nk-mono text-[10px] font-bold text-[#881337] shrink-0 mt-1">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Corridor-specific dispatch, tolls & checkpoints */}
          {enrichment && (
            <div className="nk-ticket p-6 mb-10 bg-white" style={{ borderTop: '3px solid #14312c' }}>
              <span className="nk-eyebrow mb-2">Verified Highway Corridor</span>
              <h3 className="nk-display text-xl text-[#101c24] mb-2">
                {route.fromName} to {route.toName} highway corridor &amp; toll breakdown
              </h3>
              <p className="text-[#14202b]/80 text-sm leading-relaxed mb-4">{enrichment.corridorBrief}</p>

              {enrichment.routePhoto && (
                <figure className="mb-4 overflow-hidden rounded-lg border border-[rgba(16,28,36,0.12)]">
                  <Image
                    src={enrichment.routePhoto.url.replace(BUSINESS.domain, '')}
                    alt={enrichment.routePhoto.alt}
                    width={enrichment.routePhoto.width}
                    height={enrichment.routePhoto.height}
                    className="w-full h-auto object-cover"
                  />
                  {enrichment.routePhoto.caption && (
                    <figcaption className="px-3 py-2 text-xs text-[#14202b]/65 bg-[#fbf8f1]">
                      {enrichment.routePhoto.caption}
                    </figcaption>
                  )}
                </figure>
              )}

              {enrichment.checkpoints.length > 0 && (
                <div className="mb-4">
                  <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/65 font-semibold mb-2">
                    Key highway junctions along this route
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    {enrichment.checkpoints.map((cp, idx) => (
                      <span key={cp} className="nk-mono text-xs px-2.5 py-1 rounded bg-[#fbf8f1] border border-[rgba(16,28,36,0.12)] text-[#101c24]">
                        {idx > 0 ? '→ ' : ''}{cp}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="p-3.5 rounded-lg bg-[#fbf8f1] border border-[rgba(16,28,36,0.1)] text-xs text-[#14202b]/75 leading-relaxed">
                <strong className="text-[#101c24]">FASTag Tolls &amp; State Permits:</strong> {enrichment.tollAndPermitNote}
              </div>

              {enrichment.tolls && enrichment.tolls.length > 0 && (
                <ul className="mt-3 space-y-1 text-xs text-[#14202b]/75">
                  {enrichment.tolls.map((t) => (
                    <li key={t.plaza}>• <strong>{t.plaza}</strong>{t.note ? ` — ${t.note}` : ''}</li>
                  ))}
                </ul>
              )}

              {enrichment.leadDriver && (
                <div className="mt-4 pt-3 border-t border-dashed border-[rgba(16,28,36,0.14)] text-xs text-[#14202b]/80">
                  <strong className="text-[#101c24]">Route Chauffeur Specialist:</strong> {enrichment.leadDriver.name} ({enrichment.leadDriver.experienceYears}+ yrs experience — {enrichment.leadDriver.corridorSpecialty})
                </div>
              )}

              {enrichment.customerReviews && enrichment.customerReviews.length > 0 && (
                <div className="mt-4 pt-3 border-t border-dashed border-[rgba(16,28,36,0.14)] space-y-2">
                  <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/65 font-semibold">
                    Verified Passenger Feedback
                  </p>
                  {enrichment.customerReviews.map((rev, i) => (
                    <blockquote key={i} className="text-xs text-[#14202b]/80 bg-[#fbf8f1] p-3 rounded border border-[rgba(16,28,36,0.08)]">
                      &ldquo;{rev.comment}&rdquo; — <strong className="text-[#101c24]">{rev.author}</strong> ({rev.vehicle}, {rev.date})
                    </blockquote>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Deep guide */}
          <div className="mb-10">
            <SectionHead index="03" label="In depth" title={`The ${route.fromName}–${route.toName} journey explained`} />
            <div className="space-y-4">
              {content.deepGuide.map((paragraph, index) => (
                <p key={index} className="text-[#14202b]/75 leading-relaxed">{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Vehicle comparison */}
          <div className="mb-10">
            <SectionHead index="04" label="Choose your ride" title="Which vehicle suits this trip?" />
            <div className="overflow-x-auto nk-ticket">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-[#101c24] text-white">
                    <th className="px-4 py-3 text-left nk-mono text-[10px] uppercase tracking-wider font-semibold">Vehicle</th>
                    <th className="px-4 py-3 text-left nk-mono text-[10px] uppercase tracking-wider font-semibold">Models</th>
                    <th className="px-4 py-3 text-left nk-mono text-[10px] uppercase tracking-wider font-semibold">Seats</th>
                    <th className="px-4 py-3 text-left nk-mono text-[10px] uppercase tracking-wider font-semibold">Luggage</th>
                    <th className="px-4 py-3 text-left nk-mono text-[10px] uppercase tracking-wider font-semibold">Best for</th>
                  </tr>
                </thead>
                <tbody>
                  {content.vehicleGuide.map((v, i) => (
                    <tr key={v.name} className={i % 2 === 0 ? 'bg-white' : 'bg-[#fbf8f1]'}>
                      <td className="px-4 py-3 font-semibold text-[#101c24] whitespace-nowrap">{v.name}</td>
                      <td className="px-4 py-3 text-[#14202b]/65">{v.models}</td>
                      <td className="px-4 py-3 text-[#14202b]/65 whitespace-nowrap">{v.seats}</td>
                      <td className="px-4 py-3 text-[#14202b]/65 whitespace-nowrap">{v.bags}</td>
                      <td className="px-4 py-3 text-[#14202b]/65">{v.bestFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/40 mt-3">
              All vehicles are air-conditioned, cleaned before departure and GPS-tracked.
            </p>
          </div>

          {/* Inclusions + Competitor Transparent Billing */}
          <div className="mb-10">
            <TransparentFareBreakdown fromName={route.fromName} toName={route.toName} distance={route.distance} />
          </div>

          <div className="grid sm:grid-cols-2 gap-6 mb-10">
            <div className="nk-ticket p-5">
              <span className="nk-eyebrow mb-3">Included</span>
              <ul className="space-y-2">
                {content.inclusions.included.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-[#14202b]/75 text-sm leading-relaxed">
                    <CheckCircle size={15} className="text-[#1f8a54] shrink-0 mt-0.5" /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="nk-ticket p-5">
              <span className="nk-eyebrow mb-3">Not included</span>
              <ul className="space-y-2">
                {content.inclusions.excluded.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-[#14202b]/65 text-sm leading-relaxed">
                    <XCircle size={15} className="text-[#14202b]/30 shrink-0 mt-0.5" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Why book */}
          <div className="mb-10">
            <SectionHead index="05" label="Why NK Cab & Taxi" title="Reasons to book this route with us" />
            <div className="space-y-4">
              {content.whyBook.map((paragraph, index) => (
                <p key={index} className="text-[#14202b]/75 leading-relaxed">{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Trip types */}
          <div className="nk-ticket p-6 mb-10" style={{ borderTop: '3px solid #9f1239' }}>
            <span className="nk-eyebrow mb-2">One-way, round-trip or multi-day</span>
            <h3 className="nk-display text-xl text-[#101c24] mb-3">Choose how you travel</h3>
            <p className="text-[#14202b]/75 leading-relaxed">{content.tripTypes}</p>
          </div>

          {/* Safety + best time */}
          <div className="grid sm:grid-cols-2 gap-6 mb-10">
            <div className="nk-ticket p-5" style={{ borderTop: '3px solid #14312c' }}>
              <span className="w-9 h-9 bg-[#14312c] text-white rounded grid place-items-center mb-3"><ShieldCheck size={18} /></span>
              <h3 className="nk-display text-lg text-[#101c24] mb-2">Safety on this route</h3>
              <p className="text-[#14202b]/70 text-sm leading-relaxed">{content.safety}</p>
            </div>
            <div className="nk-ticket p-5" style={{ borderTop: '3px solid #f59e0b' }}>
              <span className="w-9 h-9 bg-[#f59e0b] text-[#101c24] rounded grid place-items-center mb-3"><Sun size={18} /></span>
              <h3 className="nk-display text-lg text-[#101c24] mb-2">Best time to travel</h3>
              <p className="text-[#14202b]/70 text-sm leading-relaxed">{content.bestTime}</p>
            </div>
          </div>

          {/* Seasonal */}
          {content.seasonalContent && (
            <div className="nk-ticket p-6 mb-10" style={{ borderTop: '3px solid #9f1239' }}>
              <span className="nk-eyebrow mb-2">Seasonal guide</span>
              <h3 className="nk-display text-xl text-[#101c24] mb-3">When to travel on this route</h3>
              <div className="space-y-3 text-[#14202b]/75 text-sm leading-relaxed">
                {parseParagraphsWithBold(content.seasonalContent, 'mb-3 last:mb-0')}
              </div>
            </div>
          )}

          {/* Local tips */}
          <div className="mb-10">
            <SectionHead index="06" label="Good to know" title="Local tips for the drive" />
            <ul className="grid sm:grid-cols-2 gap-3">
              {content.localTips.map((tip, i) => (
                <li key={i} className="flex gap-3 p-4 bg-white border border-[rgba(16,28,36,0.12)] rounded-lg">
                  <Luggage size={16} className="text-[#881337] shrink-0 mt-0.5" />
                  <span className="text-[#14202b]/70 text-sm leading-relaxed">{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* How to book */}
          <div className="mb-10">
            <SectionHead index="07" label="How it works" title="Book in five simple steps" />
            <ol className="space-y-4">
              {content.bookingSteps.map((step) => (
                <li key={step.step} className="flex gap-4">
                  <span className="shrink-0 w-9 h-9 rounded-full bg-[#101c24] text-white nk-mono text-sm font-bold grid place-items-center">
                    {step.step}
                  </span>
                  <div className="pt-1">
                    <h3 className="nk-display text-lg text-[#101c24]">{step.title}</h3>
                    <p className="text-[#14202b]/70 text-sm leading-relaxed mt-1">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Reverse route */}
          {reverseIsIndexable && (
            <div className="nk-ticket p-5 mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <span className="nk-eyebrow mb-1">Travelling the other way?</span>
                <p className="text-[#14202b]/70 text-sm">Looking for a cab on the return leg instead?</p>
              </div>
              <Link
                href={getRouteHref(content.reverseRouteSlug)}
                prefetch={false}
                className="nk-mono inline-flex items-center gap-2 px-4 py-2.5 btn-dark text-[11px] uppercase tracking-wider shrink-0"
              >
                <ArrowLeft size={14} /> {content.reverseRouteLabel}
              </Link>
            </div>
          )}

          {/* Onward Corridors from Destination */}
          {onwardRoutes.length > 0 && (
            <div className="nk-ticket p-5 mb-8" style={{ borderTop: '3px solid #f59e0b' }}>
              <span className="nk-eyebrow mb-1">Continue your journey</span>
              <h3 className="nk-display text-xl text-[#101c24] mb-3">
                Explore onward cab routes from {route.toName}
              </h3>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {onwardRoutes.map((onward) => (
                  <Link
                    key={onward.slug}
                    href={getRouteHref(onward.slug)}
                    prefetch={false}
                    className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg bg-[#fbf8f1] border border-[rgba(16,28,36,0.12)] hover:border-[#9f1239] transition-colors group"
                  >
                    <span className="text-sm font-medium text-[#101c24] group-hover:text-[#881337] truncate">
                      {onward.fromName} → {onward.toName}
                    </span>
                    <span className="nk-mono text-[10px] text-[#14202b]/55 shrink-0">
                      {onward.distance} km · {formatDuration(onward.duration)}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Popular searches */}
          <div>
            <h3 className="nk-mono text-[11px] uppercase tracking-wider text-[#14202b]/75 mb-3">People also search for</h3>
            <div className="flex flex-wrap gap-2">
              {popularSearches.map((keyword) => (
                <span
                  key={keyword}
                  className="px-3 py-1.5 bg-white border border-[rgba(16,28,36,0.12)] rounded-full text-xs text-[#14202b]/75"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky booking */}
        <aside className="min-w-0 lg:sticky lg:top-24 self-start space-y-4">
          <BookingForm defaultFrom={route.fromName} defaultTo={route.toName} />
          <a
            href={`tel:${BUSINESS.phone}`}
            className="nk-mono flex items-center justify-center gap-2 px-4 py-3 btn-dark text-[11px] uppercase tracking-wider"
          >
            <Phone size={14} /> Prefer to call? {BUSINESS.phoneDisplay} <ArrowRight size={13} />
          </a>
          <div className="nk-ticket p-4" style={{ borderTop: '3px solid #9f1239' }}>
            <span className="nk-eyebrow mb-2">At a glance</span>
            <ul className="space-y-1.5">
              {content.keyHighlights.map((h) => (
                <li key={h.label} className="flex items-center justify-between gap-3 text-xs">
                  <span className="nk-mono uppercase tracking-wider text-[#14202b]/75">{h.label}</span>
                  <span className="text-[#14202b]/80 font-semibold text-right">{h.value}</span>
                </li>
              ))}
            </ul>
          </div>
          {route.via.length > 0 && (
            <div className="nk-ticket p-4">
              <span className="nk-eyebrow mb-2">Via</span>
              <p className="text-[#14202b]/70 text-sm">{route.via.join(' · ')}</p>
            </div>
          )}
          <div className="nk-ticket p-4" style={{ borderTop: '3px solid #f59e0b' }}>
            <span className="nk-eyebrow mb-2">Talk to us</span>
            <div className="space-y-2 text-sm">
              <a href={`tel:${BUSINESS.phone}`} className="flex items-center gap-2 text-[#14202b]/75 hover:text-[#881337]">
                <Phone size={14} /> {BUSINESS.phoneDisplay}
              </a>
              <a
                href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(`Hi! I need a cab from ${route.fromName} to ${route.toName}.`)}`}
                className="flex items-center gap-2 text-[#14202b]/75 hover:text-[#881337]"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Users size={14} /> WhatsApp us
              </a>
              <span className="flex items-center gap-2 text-[#14202b]/75">
                <MapPin size={14} /> {fromCity?.name || route.fromName} → {toCity?.name || route.toName}
              </span>
            </div>
          </div>
        </aside>
      </section>

      {/* ── Interactive Cab & Trip Intent Matcher ── */}
      <section className="bg-white py-10 border-t border-[rgba(16,28,36,0.08)]">
        <div className="max-w-7xl mx-auto px-4">
          <IntentCabMatcher
            contextLabel={`${route.fromName} → ${route.toName}`}
            defaultFrom={route.fromName}
            defaultTo={route.toName}
            heading={`Configure your ${route.fromName} to ${route.toName} ride`}
            subheading={`Choose one-way or round trip plus passenger count for the ${route.distance} km highway run (${durationLabel}).`}
          />
        </div>
      </section>

      {/* ── Route Map ── */}
      <GoogleMapEmbed
        fromCity={route.fromName}
        toCity={route.toName}
        fromLat={fromCity?.lat}
        fromLng={fromCity?.lng}
        toLat={toCity?.lat}
        toLng={toCity?.lng}
        title={`${route.fromName} to ${route.toName} driving route map`}
        subtitle={`Live highway route from ${route.fromName} to ${route.toName} (${route.distance} km, approx. ${durationLabel}).${route.via.length > 0 ? ` Route via ${route.via.join(', ')}.` : ''}`}
      />

      {/* ── FAQ ── */}
      <section className="bg-[#f4efe6] border-t border-[rgba(16,28,36,0.1)]">
        <div className="max-w-7xl mx-auto px-4">
          <FAQSection faqs={content.faqs} title={`${route.fromName} to ${route.toName} cab — common questions`} />
        </div>
      </section>

      {/* ── Vehicle & Trip Mode Recommendation Guide ── */}
      <LlmDecisionBlock
        eyebrow="Cab & Trip Selection"
        heading={`Which option should you pick from ${route.fromName} to ${route.toName}?`}
        intro={`Match your passenger count, luggage, and return timing across the ${route.distance} km ${route.fromName}–${route.toName} corridor.`}
        bgClass="bg-white"
        rules={[
          {
            scenario: `Solo or 2–4 passengers on a single-leg ${route.fromName} to ${route.toName} trip`,
            recommendation: `Pick an AC Sedan (Swift Dzire / Honda Amaze) one-way drop — billed for one direction only with zero empty return fee.`,
            href: '#booking-form',
            actionLabel: `Book ${route.fromName}–${route.toName} Sedan`,
            keyFact: '1–4 Pax · One-Way',
          },
          {
            scenario: `Family of 5–6 or heavy luggage (${route.distance} km highway)`,
            recommendation: `Upgrade to Maruti Ertiga SUV or Toyota Innova Crysta for captain-seat highway comfort, rear boot space, and stronger AC.`,
            href: '#booking-form',
            actionLabel: `Book ${route.fromName}–${route.toName} SUV`,
            keyFact: '5–7 Pax · Family',
          },
          {
            scenario: `Returning within 1–3 days or group of 12–17 passengers`,
            recommendation: `Book a dedicated Round-Trip SUV/Innova Crysta or Tempo Traveller so the same driver and car stay with your group throughout.`,
            href: '/services/round-trip',
            actionLabel: 'Round-trip & group packages',
            keyFact: 'Same Car & Driver',
          },
        ]}
      />

      {/* ── CTA ── */}
      <RelatedGuides guides={getGuidesForRoute(route.from, route.to)} heading={`${route.fromName} to ${route.toName} corridor guides`} bgClass="bg-[#f4efe6]" />

      <section className="bg-[#0b1216] py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="nk-eyebrow nk-eyebrow-light mb-4">Reserve today</span>
          <h2 className="nk-display text-3xl md:text-5xl text-white mb-4">
            {route.fromName} to {route.toName} — <span className="italic text-gradient-light">book in minutes</span>
          </h2>
          <p className="text-white/75 mb-8 max-w-lg mx-auto">
            One call and you are set. Available day and night on this route.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center justify-center gap-2 px-7 py-4 btn-primary text-sm uppercase tracking-wider">
              <Phone size={18} /> {BUSINESS.phoneDisplay}
            </a>
            <a
              href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(`Hi! I need a cab from ${route.fromName} to ${route.toName}.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="nk-mono inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#15803d] hover:bg-[#166534] text-white font-bold rounded-lg text-sm uppercase tracking-wider transition-colors"
            >
              WhatsApp us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}