import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MapPin, Route, Phone, Clock, ArrowRight, CheckCircle, RotateCcw, Plane, Heart, Car, Users, Bus, Star } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import HeroBanner from '@/components/HeroBanner';

import BookingForm from '@/components/BookingForm';
import FAQSection from '@/components/FAQSection';
import GoogleMapEmbed from '@/components/GoogleMapEmbed';
import FleetSection from '@/components/FleetSection';
import QuickAnswerBox from '@/components/QuickAnswerBox';
import RelatedGuides from '@/components/RelatedGuides';
import IntentCabMatcher from '@/components/IntentCabMatcher';
import FleetPrefillLink from '@/components/FleetPrefillLink';
import { getState, getCity, getAllCities, getVehicles, formatDuration, BUSINESS, type Route as RouteData } from '@/lib/data';
import { getRoutesFrom, getRoutesTo, getPopularLocalRoutes } from '@/lib/routeData';
import { filterIndexableRoutes, getRouteCanonicalHref } from '@/lib/routeDataStatic';
import { isCityServiceIndexable, isCityPageIndexable, type CityServiceType } from '@/lib/seoIndexation';
import { generateFaqSchema, generateBreadcrumbSchema, generateCityServiceSchema, getCityGeoMeta, generateCityGeoCircleSchema, generateSpeakableSchema, formatMetaDescription, fitTitle, HERO_BANNER_IMAGES, INDEXABLE_ROBOTS } from '@/lib/seo';
import { generateCityPageContent } from '@/lib/cityContent';
import { getGuidesForCity } from '@/lib/topicalClusters';
import { formatBoldText } from '@/lib/textHelper';

// Only pre-built city pages served; unknown state/city combos → 404 (no on-demand ISR)
export const dynamicParams = false;
// Force fully static SSG — zero ISR Reads/Writes on Vercel
export const dynamic = 'force-static';
export const revalidate = false;

export async function generateStaticParams() {
  const cities = getAllCities();
  return cities.map(c => ({ state: c.state, city: c.slug }));
}


export async function generateMetadata({ params }: { params: Promise<{ state: string; city: string }> }): Promise<Metadata> {
  const { state: stateSlug, city: citySlug } = await params;
  const state = getState(stateSlug);
  const city = getCity(stateSlug, citySlug);
  if (!state || !city) return {};
  const canonicalUrl = `${BUSINESS.domain}/${state.slug}/${city.slug}/`;
  const isKolkata = city.slug === 'kolkata';
  const title = isKolkata
    ? fitTitle([
        `Outstation Cab from Kolkata | Intercity & One-Way | NK Cab`,
        `Kolkata Outstation Cab & One-Way Taxi | NK Cab`,
        `Outstation Taxi Kolkata | NK Cab`,
      ])
    : fitTitle([
        `Cab Service in ${city.name} | Outstation & One-Way | NK Cab`,
        `Cab Service in ${city.name} | Taxi & Rental | NK Cab`,
        `${city.name} Cab & Taxi Service | NK Cab`,
        `${city.name} Cab Service | NK Cab`,
      ]);
  const description = isKolkata
    ? formatMetaDescription(
        `Book outstation & one-way AC cabs from Kolkata to Digha, Siliguri, Puri, Ranchi & 80+ East India cities 24/7 — Sedan, Ertiga & Innova. Call ${BUSINESS.phone}.`
      )
    : formatMetaDescription(
        `Book AC cab, taxi & car rental in & from ${city.name} — budget Sedan, Innova, one-way, outstation & wedding cars 24/7. Call ${BUSINESS.phone}.`
      );
  return {
    title,
    description,
    openGraph: {
      title: isKolkata
        ? `Outstation Cab from Kolkata | ${BUSINESS.name}`
        : `Cab Service in ${city.name}, ${state.name} | ${BUSINESS.name}`,
      description,
      type: 'website',
      siteName: BUSINESS.name,
      url: canonicalUrl,
      locale: 'en_IN',
      images: [{ url: HERO_BANNER_IMAGES.default.url, width: HERO_BANNER_IMAGES.default.width, height: HERO_BANNER_IMAGES.default.height, alt: `Cab, taxi and car rental in ${city.name}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: isKolkata ? `Outstation Cab from Kolkata | ${BUSINESS.name}` : `Cab Service in ${city.name} | ${BUSINESS.name}`,
      description,
      images: [HERO_BANNER_IMAGES.default.url],
    },
    alternates: { canonical: canonicalUrl },
    other: { thumbnail: HERO_BANNER_IMAGES.default.url },
    robots: isCityPageIndexable(city.slug) ? INDEXABLE_ROBOTS : { index: false, follow: true },
  };
}

export default async function CityPage({ params }: { params: Promise<{ state: string; city: string }> }) {
  const { state: stateSlug, city: citySlug } = await params;
  const state = getState(stateSlug);
  const city = getCity(stateSlug, citySlug);
  if (!state || !city) notFound();

  const REDIRECTED_CITY_SLUGS = new Set(['salt-lake-kolkata', 'new-town-kolkata']);
  const notRedirectedRoute = (r: RouteData) => !REDIRECTED_CITY_SLUGS.has(r.from) && !REDIRECTED_CITY_SLUGS.has(r.to);

  const routesFromAll = (await getRoutesFrom(citySlug)).filter(notRedirectedRoute);
  const routesToAll = (await getRoutesTo(citySlug)).filter(notRedirectedRoute);
  const localRoutesAll = (await getPopularLocalRoutes(citySlug, 24)).filter(notRedirectedRoute);
  const getRouteHref = getRouteCanonicalHref;

  const getCityServiceHref = (service: CityServiceType, fallbackHubHref: string) =>
    isCityServiceIndexable(city, service) ? `/${stateSlug}/${citySlug}/${service}` : fallbackHubHref;

  const routesFrom = filterIndexableRoutes(routesFromAll).slice(0, 24);
  const routesTo = filterIndexableRoutes(routesToAll).slice(0, 24);
  const localRoutes = filterIndexableRoutes(localRoutesAll).slice(0, 16);

  const vehicles = getVehicles();

  // Generate rich, unique content for this city
  const content = generateCityPageContent({
    city,
    stateName: state.name,
    stateSlug: state.slug,
    routesFrom: routesFromAll.slice(0, 50),
    routesTo: routesToAll.slice(0, 30),
  });

  const serviceTypes: Array<{ name: string; slug: CityServiceType; hubHref: string; icon: React.ReactNode; desc: string; price: string }> = [
    { name: 'Local Taxi & Hourly', slug: 'local', hubHref: '/services/local-taxi', icon: <MapPin size={20} />, desc: `4h/8h/10h local cab & car rental within ${city.name}`, price: 'Request a Quote' },
    { name: 'Outstation Cab', slug: 'outstation', hubHref: '/services/outstation', icon: <Route size={20} />, desc: `Intercity taxi & car rental from ${city.name}`, price: 'Request a Quote' },
    { name: 'One-Way Drop', slug: 'one-way', hubHref: '/services/one-way', icon: <ArrowRight size={20} />, desc: `Economical single-side cab from ${city.name} — no return fare`, price: 'Request a Quote' },
    { name: 'Round Trip Rental', slug: 'round-trip', hubHref: '/services/round-trip', icon: <RotateCcw size={20} />, desc: `Multi-day car rental from ${city.name} with dedicated driver`, price: 'Request a Quote' },
    { name: 'Airport Taxi', slug: 'airport-transfer', hubHref: '/services/airport-transfer', icon: <Plane size={20} />, desc: `24/7 flight-tracked airport pickup & drop in ${city.name}`, price: 'Request a Quote' },
    { name: 'Wedding Car Rental', slug: 'wedding-car', hubHref: '/services/wedding-car-rental', icon: <Heart size={20} />, desc: `Decorated wedding cab, baraat & Innova guest fleet in ${city.name}`, price: 'Request a Quote' },
  ];

  // OfferCatalog schema for routes (avoids Google Carousel ItemList validation errors)
  const routeItemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: `Cab Routes from ${city.name}`,
    url: `${BUSINESS.domain}/${state.slug}/${city.slug}/`,
    numberOfItems: routesFrom.length,
    itemListElement: routesFrom.map((r, i) => ({
      '@type': 'Offer',
      position: i + 1,
      itemOffered: {
        '@type': 'Service',
        name: `${r.fromName} to ${r.toName} Cab`,
        url: `${BUSINESS.domain}${getRouteHref(r.slug)}/`,
      },
    })),
  };

  return (
    <>
      {/* Geo Meta Tags — city-specific for local ranking */}
      {(() => {
        const geo = getCityGeoMeta(city.name, state.slug, city.lat, city.lng);
        return (
          <>
            <meta name="geo.region" content={geo['geo.region']} />
            <meta name="geo.placename" content={geo['geo.placename']} />
            <meta name="geo.position" content={geo['geo.position']} />
            <meta name="ICBM" content={geo['ICBM']} />
          </>
        );
      })()}

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSpeakableSchema(`/${state.slug}/${city.slug}/`, `Cab Service in ${city.name}, ${state.name}`)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFaqSchema(content.faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema([
        { name: 'Home', url: `${BUSINESS.domain}/` },
        { name: state.name, url: `${BUSINESS.domain}/${state.slug}/` },
        { name: city.name, url: `${BUSINESS.domain}/${state.slug}/${city.slug}/` },
      ])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateCityServiceSchema(city.name, state.name, city.alternateNames)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateCityGeoCircleSchema(city.name, state.name, city.lat, city.lng, city.alternateNames)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(routeItemListSchema) }} />

      {/* Hero */}
      <section className="relative text-white py-12 lg:py-16 overflow-hidden">
        <HeroBanner hideDots />
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <Breadcrumbs items={[
            { name: state.name, href: `/${state.slug}` },
            { name: city.name, href: `/${state.slug}/${city.slug}` },
          ]} light />
          <span className="nk-eyebrow nk-eyebrow-light mt-4 mb-3">{state.name} · Local, Outstation &amp; Car Rental</span>
          <h1 className="nk-display text-4xl md:text-5xl lg:text-6xl mb-4 max-w-3xl">
            {city.name} Cab, Taxi &amp; <span className="italic text-gradient-light">Car Rental</span>{' '}
            <span className="block nk-mono text-sm md:text-base font-medium tracking-wider text-white/75 mt-3 uppercase">In &amp; from {city.name} · Local · One-Way · Outstation · Innova · Wedding</span>
          </h1>
          {city.alternateNames && city.alternateNames.length > 0 && (
            <p className="nk-mono text-[11px] text-white/40 mb-3 uppercase tracking-wider">
              Also known as: {city.alternateNames.join(', ')}
            </p>
          )}
          <p className="text-white/70 max-w-2xl mb-5">{city.description}</p>
          <div className="flex flex-wrap gap-2 mb-6 nk-mono text-[11px] uppercase tracking-wider">
            {city.airport && <span className="flex items-center gap-1.5 border border-white/20 bg-white/5 px-3 py-1.5 rounded">✈ {city.airport}</span>}
            {city.railway && <span className="flex items-center gap-1.5 border border-white/20 bg-white/5 px-3 py-1.5 rounded">🚆 {city.railway}</span>}
            <span className="flex items-center gap-1.5 border border-[#9f1239]/40 bg-[#9f1239]/15 px-3 py-1.5 rounded text-[#fcd34d]">☎ {BUSINESS.phone}</span>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="#booking-form" className="nk-mono inline-flex items-center gap-2 px-6 py-3.5 btn-primary text-sm uppercase tracking-wider">
              Book {city.name} cab <ArrowRight size={16} />
            </a>
            <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/25 rounded-lg text-sm uppercase tracking-wider transition-colors">
              <Phone size={16} /> Call {BUSINESS.phoneDisplay}
            </a>
            <a href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(`Hi! I need a cab in ${city.name}.`)}`} className="nk-mono inline-flex items-center gap-2 px-6 py-3.5 bg-[#15803d] hover:bg-[#166534] text-white font-bold rounded-lg text-sm uppercase tracking-wider">
              WhatsApp
            </a>
            <Link href={getCityServiceHref('local', '/services/local-taxi')} prefetch={false} className="nk-mono inline-flex items-center gap-2 px-5 py-3.5 bg-white/5 hover:bg-white/15 text-[#fcd34d] border border-[#f59e0b]/40 rounded-lg text-xs sm:text-sm uppercase tracking-wider transition-colors">
              8h / 80km Local Plan →
            </Link>
          </div>
        </div>
      </section>

      {/* Rich About Content — SEO Core */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <article className="max-w-4xl" itemScope itemType="https://schema.org/Article">
            <span className="nk-eyebrow mb-3">About our service</span>
            <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-6">
              Cab, taxi &amp; budget car rental in {city.name}, {state.name} — <span className="text-gradient">doorstep pickup near you</span>
            </h2>

            {/* ── QUICK ANSWER BOX — targets AI Overviews / Featured Snippets ── */}
            <div className="mb-6">
              <QuickAnswerBox
                asSubheading
                voiceQuery={`Say: "Book a cab, taxi or car rental near me in ${city.name}"`}
                question={`How do I book an economical local, Innova, wedding, or outstation cab in ${city.name}?`}
                answer={`Call or WhatsApp ${BUSINESS.phone} for cab, taxi, and car rental in and from ${city.name}, ${state.name}. ${BUSINESS.name} offers budget-friendly AC Sedans, Ertiga SUVs, Innova Crystas, wedding cars, and Tempo Travellers with transparent zero-surge pricing across 4hr/40km–12hr/120km local packages, one-way drops, airport pickups, and intercity tours.`}
              />
            </div>

            <div className="nk-ticket p-5 mb-6" style={{ borderTop: '3px solid #f59e0b' }}>
              <h3 className="nk-mono text-[11px] uppercase tracking-wider text-[#881337] mb-4">
                Fast facts — {city.name} at a glance
              </h3>
              <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { dt: 'City package', dd: 'Custom quote' },
                  { dt: 'Quotation', dd: 'On request' },
                  { dt: 'Airport run', dd: 'Pickup & drop' },
                  { dt: 'Coverage', dd: 'Across the city' },
                ].map((f) => (
                  <div key={f.dt} className="bg-[#f4efe6] rounded-lg p-3">
                    <dt className="nk-mono text-[9px] uppercase tracking-wider text-[#14202b]/75 mb-1">{f.dt}</dt>
                    <dd className="nk-display text-base text-[#101c24]">{f.dd}</dd>
                  </div>
                ))}
              </dl>
              <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/50 mt-4">
                Trip options: hourly city plans, one-way outstation, round trip, airport drops, wedding cars.
              </p>
              <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/50 mt-1">
                Reserve anytime: <a href={`tel:${BUSINESS.phone}`} className="text-[#881337] font-bold">{BUSINESS.phone}</a> — every trip quoted personally.
              </p>
            </div>

            <div className="space-y-4">
              {content.aboutContent.map((para, i) => (
                <p key={i} className="text-[#14202b]/75 leading-relaxed">{formatBoldText(para)}</p>
              ))}
            </div>
          </article>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12 lg:py-16 bg-[#f4efe6]">
        <div className="max-w-7xl mx-auto px-4">
          <span className="nk-eyebrow mb-3">What we offer</span>
          <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-2">Services in <span className="text-gradient">{city.name}</span></h2>
          <p className="text-[#14202b]/60 text-sm mb-6">Local hourly, one-way drop, outstation, Innova &amp; wedding car rental in and from {city.name} with zero-surge transparent quotes</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {serviceTypes.map((srv, idx) => (
              <Link key={srv.slug} href={getCityServiceHref(srv.slug, srv.hubHref)} prefetch={false} className="nk-ticket group p-5 flex flex-col hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_rgba(16,28,36,0.12)] transition-all">
                <div className="flex items-start justify-between mb-3">
                  <span className="w-10 h-10 bg-[#101c24] text-white rounded grid place-items-center group-hover:bg-[#9f1239] transition-colors">{srv.icon}</span>
                  <span className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/75">{String(idx + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="nk-display text-lg text-[#101c24] group-hover:text-[#881337] transition-colors">{srv.name}</h3>
                <p className="text-[#14202b]/75 text-xs mt-1 flex-1">{srv.desc}</p>
                <span className="nk-mono inline-flex items-center gap-1.5 text-[#881337] text-[10px] uppercase tracking-wider font-bold mt-3 pt-3 border-t border-dashed border-[rgba(16,28,36,0.18)] group-hover:gap-2.5 transition-all">
                  {srv.price} <ArrowRight size={12} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us — City Specific */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <span className="nk-eyebrow mb-3">Why book with us</span>
          <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-6">
            Why choose {BUSINESS.name} in <span className="text-gradient">{city.name}</span>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {content.whyChooseUs.map((item, i) => (
              <div key={i} className="nk-ticket p-5 bg-[#fbf8f1]" style={{ borderTop: '3px solid #9f1239' }}>
                <div className="flex items-center justify-between mb-3">
                  <span className="w-9 h-9 bg-[#101c24] text-white rounded grid place-items-center"><CheckCircle size={17} /></span>
                  <span className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/35">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="nk-display text-lg text-[#101c24] mb-1.5">{item.title}</h3>
                <p className="text-[#14202b]/65 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Local Coverage & Pickup Zones */}
      {content.areas.length > 0 && (
        <section className="py-12 lg:py-16 bg-[#f4efe6]" id="local-coverage">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
              <div>
                <span className="nk-eyebrow mb-2">Local Coverage · Doorstep Pickup</span>
                <h2 className="nk-display text-2xl md:text-3xl text-[#101c24]">
                  Localities &amp; zones covered in <span className="text-gradient">{city.name}</span>
                </h2>
                <p className="text-[#14202b]/65 text-sm mt-1.5">
                  Fast doorstep cab dispatch across {content.areas.length}+ major zones, stations and residential colonies in {city.name}.
                </p>
              </div>
              <Link
                href={getCityServiceHref('local', '/services/local-taxi')}
                className="nk-mono inline-flex items-center gap-2 px-4 py-2.5 btn-dark text-xs uppercase tracking-wider shrink-0 self-start md:self-auto"
              >
                {city.name} local taxi plans <ArrowRight size={13} />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {content.areas.map((area, i) => {
                const cardBody = (
                  <>
                    <div className="flex items-start justify-between gap-2 mb-2.5">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="w-8 h-8 bg-[#9f1239] text-white rounded grid place-items-center shrink-0">
                          <MapPin size={15} />
                        </span>
                        <p className="nk-display text-base text-[#101c24] group-hover:text-[#881337] transition-colors leading-snug">
                          {area.name}
                        </p>
                      </div>
                      {area.zoneType && (
                        <span className="nk-mono shrink-0 text-[9px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#f4efe6] border border-[rgba(16,28,36,0.12)] text-[#14202b]/70 font-semibold">
                          {area.zoneType}
                        </span>
                      )}
                    </div>
                    <p className="text-[#14202b]/65 text-xs leading-relaxed flex-1">{area.areas}</p>
                    <div className="mt-3 pt-2.5 border-t border-dashed border-[rgba(16,28,36,0.14)] flex items-center justify-between nk-mono text-[10px] uppercase tracking-wider">
                      <span className="text-[#1f8a54] font-semibold flex items-center gap-1">
                        <Clock size={11} /> Pickup ~{area.eta || '15–20 min'}
                      </span>
                      <span className="text-[#881337] font-bold">
                        {area.href ? 'Area guide →' : '24/7 pickup'}
                      </span>
                    </div>
                  </>
                );

                return area.href ? (
                  <Link
                    key={i}
                    href={area.href}
                    className="nk-ticket group p-4 flex flex-col hover:-translate-y-0.5 hover:shadow-[5px_5px_0_rgba(16,28,36,0.12)] transition-all"
                    style={{ borderTop: '3px solid #9f1239' }}
                  >
                    {cardBody}
                  </Link>
                ) : (
                  <div
                    key={i}
                    className="nk-ticket p-4 flex flex-col"
                    style={{ borderTop: '3px solid #9f1239' }}
                  >
                    {cardBody}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

{/* Popular Local Routes — Key SEO Section */}
      {localRoutes.length > 0 && (
        <section className="py-12 lg:py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <span className="nk-eyebrow mb-3">Popular routes</span>
            <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-2">Outstation routes from <span className="text-gradient">{city.name}</span></h2>
            <p className="text-[#14202b]/60 text-sm mb-6">Plan an outstation trip from {city.name} with a quote on WhatsApp. One-way and round-trip on every route.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
              {localRoutes.map((route) => (
                <Link key={route.slug} href={getRouteHref(route.slug)} prefetch={false} className="route-card group p-4">
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="nk-mono shrink-0 w-8 h-8 bg-[#101c24] text-white rounded grid place-items-center group-hover:bg-[#9f1239] transition-colors"><ArrowRight size={14} /></span>
                    <p className="nk-mono font-semibold text-[#101c24] text-sm group-hover:text-[#881337] transition-colors truncate">{route.fromName} → {route.toName}</p>
                  </div>
                  <div className="flex items-center justify-between nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/45 pl-[2.6rem]">
                    <span className="flex items-center gap-1"><MapPin size={10} /> {route.distance} km</span>
                    <span className="flex items-center gap-1"><Clock size={10} /> {formatDuration(route.duration)}</span>
                    <span className="text-[#881337] font-bold">Quote</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Routes From City */}
      {routesFrom.length > 0 && (
        <section className="py-12 lg:py-16 bg-[#f4efe6]">
          <div className="max-w-7xl mx-auto px-4">
            <span className="nk-eyebrow mb-3">Out of {city.name}</span>
            <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-2">
              Full route list from <span className="text-gradient">{city.name}</span>
            </h2>
            <p className="text-[#14202b]/60 text-sm mb-6">{routesFrom.length} outstation routes from {city.name} — one-way and round-trip available</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {routesFrom.map((route) => (
                <Link key={route.slug} href={getRouteHref(route.slug)} prefetch={false} className="route-card group flex items-center justify-between gap-2 p-3.5">
                  <span className="nk-mono text-xs font-semibold text-[#101c24] group-hover:text-[#881337] truncate">{route.fromName} → {route.toName}</span>
                  <span className="nk-mono text-[9px] uppercase tracking-wider text-[#881337] font-bold shrink-0">Quote</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Routes To City */}
      {routesTo.length > 0 && (
        <section className="py-12 lg:py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <span className="nk-eyebrow mb-3">Into {city.name}</span>
            <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-2">
              Taxi routes to <span className="text-gradient">{city.name}</span>
            </h2>
            <p className="text-[#14202b]/60 text-sm mb-6">Reserve a ride from nearby cities to {city.name}</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {routesTo.map((route) => (
                <Link key={route.slug} href={getRouteHref(route.slug)} prefetch={false} className="route-card group flex items-center justify-between gap-2 p-3.5">
                  <span className="nk-mono text-xs font-semibold text-[#101c24] group-hover:text-[#881337] truncate">{route.fromName} → {route.toName}</span>
                  <span className="nk-mono text-[9px] uppercase tracking-wider text-[#881337] font-bold shrink-0">Quote</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Vehicle Options */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <span className="nk-eyebrow mb-3">Fleet</span>
          <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-6">
            Vehicle options in <span className="text-gradient">{city.name}</span>
          </h2>
          <div className="overflow-x-auto nk-ticket">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-[#101c24] text-white">
                  <th className="px-4 py-3 text-left nk-mono text-[10px] uppercase tracking-wider font-semibold">Vehicle</th>
                  <th className="px-4 py-3 text-left nk-mono text-[10px] uppercase tracking-wider font-semibold">Models</th>
                  <th className="px-4 py-3 text-left nk-mono text-[10px] uppercase tracking-wider font-semibold">Seats</th>
                  <th className="px-4 py-3 text-right nk-mono text-[10px] uppercase tracking-wider font-semibold">Quotation</th>
                </tr>
              </thead>
              <tbody>
                {vehicles.slice(0, 5).map((v, i) => (
                  <tr key={v.id} className={i % 2 === 0 ? 'bg-white' : 'bg-[#fbf8f1]'}>
                    <td className="px-4 py-3 nk-display text-base text-[#101c24] whitespace-nowrap">{v.name}</td>
                    <td className="px-4 py-3 text-[#14202b]/65 text-sm">{v.models.slice(0, 2).join(', ')}</td>
                    <td className="px-4 py-3 text-[#14202b]/65 text-sm whitespace-nowrap">{v.capacity} seats</td>
                    <td className="px-4 py-3 text-right nk-mono text-[10px] uppercase tracking-wider text-[#881337] font-bold whitespace-nowrap">Quote</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="nk-display text-xl text-[#101c24] mt-8 mb-4">City taxi plans in {city.name}</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {['Hourly City Plan', 'Half-Day City Plan', 'Full-Day City Plan', 'Custom City Plan'].map((plan, i) => (
              <div key={plan} className="nk-ticket p-5" style={{ borderTop: '3px solid #9f1239' }}>
                <span className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/35">{String(i + 1).padStart(2, '0')}</span>
                <h4 className="nk-display text-lg text-[#101c24] mt-1 mb-2">{plan}</h4>
                <p className="nk-mono text-[11px] text-[#14202b]/55 flex justify-between">Sedan <span className="text-[#881337] font-bold">On request</span></p>
                <p className="nk-mono text-[11px] text-[#14202b]/55 flex justify-between">SUV <span className="text-[#881337] font-bold">On request</span></p>
                <p className="nk-mono text-[11px] text-[#14202b]/55 flex justify-between">Tempo <span className="text-[#881337] font-bold">On request</span></p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fleet Section — Our Vehicles */}
      <FleetSection cityName={city.name} citySlug={citySlug} stateSlug={stateSlug} />

      {/* Landmarks */}
      {city.landmarks && city.landmarks.length > 0 && (
        <section className="py-12 lg:py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <span className="nk-eyebrow mb-3">Pickup &amp; drop</span>
            <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-2">
              Locations we cover in <span className="text-gradient">{city.name}</span>
            </h2>
            <p className="text-[#14202b]/60 text-sm mb-6">We cover every major spot in {city.name}</p>
            <div className="flex flex-wrap gap-2.5">
              {city.landmarks.map((l) => (
                <span key={l} className="px-4 py-2 bg-[#f4efe6] border border-[rgba(16,28,36,0.12)] rounded-full text-sm text-[#14202b]/75">{l}</span>
              ))}
              {city.airport && <span className="px-4 py-2 bg-[#9f1239]/10 border border-[#9f1239]/25 rounded-full text-sm text-[#881337] font-semibold">✈ {city.airport}</span>}
              {city.railway && <span className="px-4 py-2 bg-[#9f1239]/10 border border-[#9f1239]/25 rounded-full text-sm text-[#881337] font-semibold">🚆 {city.railway}</span>}
            </div>
          </div>
        </section>
      )}

      {/* Booking */}
      <section className="py-12 lg:py-16 bg-[#f4efe6]">
        <div className="max-w-5xl mx-auto px-4 space-y-8">
          <IntentCabMatcher
            contextLabel={city.name}
            defaultFrom={city.name}
            heading={`Choose your ride intent in ${city.name}`}
            subheading={`One-way outstation drop, 8h/80km local city run, airport transfer, or multi-day tour from ${city.name}.`}
          />
          <div className="max-w-2xl mx-auto">
            <span className="nk-eyebrow mb-3 justify-center w-full">Reserve</span>
            <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-6 text-center">
              Book a cab in <span className="text-gradient">{city.name}</span>
            </h2>
            <BookingForm defaultFrom={city.name} />
          </div>
        </div>
      </section>

      {/* FAQ — Now with 10+ FAQs */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <FAQSection faqs={content.faqs} title={`Common Queries — Taxi Service in ${city.name}`} />
        </div>
      </section>

      {/* Popular Searches — Real SEO Internal Links (crawlable by Google) */}
      <section className="py-8 bg-[#f4efe6] border-t border-[rgba(16,28,36,0.08)]">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="nk-mono text-[11px] uppercase tracking-wider text-[#14202b]/40 mb-3">People also search for</h3>
          <div className="flex flex-wrap gap-2">
            {routesFrom.slice(0, 8).map((route) => (
              <Link
                key={route.slug}
                href={getRouteHref(route.slug)}
                className="px-3 py-1.5 bg-white border border-[rgba(16,28,36,0.12)] rounded-full text-xs text-[#14202b]/60 hover:border-[#9f1239] hover:text-[#881337] transition-colors"
              >
                {city.name} to {route.toName} cab
              </Link>
            ))}
            {[
              { label: `${city.name} cab & taxi`, href: getCityServiceHref('local', '/services/local-taxi') },
              { label: `${city.name} car rental`, href: getCityServiceHref('outstation', '/services/outstation') },
              { label: `cab from ${city.name}`, href: getCityServiceHref('outstation', '/services/outstation') },
              { label: `one way cab ${city.name}`, href: getCityServiceHref('one-way', '/services/one-way') },
              { label: `local taxi ${city.name}`, href: getCityServiceHref('local', '/services/local-taxi') },
              { label: `${city.name} innova cab`, href: getCityServiceHref('outstation', '/services/outstation') },
              { label: `wedding car rental ${city.name}`, href: getCityServiceHref('wedding-car', '/services/wedding-car-rental') },
              { label: `${city.name} airport taxi`, href: getCityServiceHref('airport-transfer', '/services/airport-transfer') },
              { label: `round trip cab ${city.name}`, href: getCityServiceHref('round-trip', '/services/round-trip') },
              { label: `budget sedan cab ${city.name}`, href: getCityServiceHref('one-way', '/services/one-way') },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="px-3 py-1.5 bg-white border border-[rgba(16,28,36,0.12)] rounded-full text-xs text-[#14202b]/60 hover:border-[#9f1239] hover:text-[#881337] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </section>


      {/* Google Maps — City Coverage */}
      <GoogleMapEmbed
        cityName={city.name}
        cityLat={city.lat}
        cityLng={city.lng}
        title={`Taxi Service Coverage in ${city.name}`}
        subtitle={`We offer taxi pickup and drop across every area of ${city.name}, ${state.name}. See our full coverage zone.`}
      />

      {/* Vehicle Type Internal Links */}
      <section className="py-10 lg:py-14 bg-white" aria-label="Book by vehicle type">
        <div className="max-w-7xl mx-auto px-4">
          <span className="nk-eyebrow mb-3">By vehicle</span>
          <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-6">
            Book by vehicle in <span className="text-gradient">{city.name}</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Budget Sedan Cab', slug: 'sedan', icon: <Car size={20} />, desc: 'Economical Dzire / Amaze' },
              { label: 'Innova & SUV Rental', slug: 'suv', icon: <Users size={20} />, desc: 'Ertiga / Innova Crysta' },
              { label: 'Tempo Traveller', slug: 'tempo', icon: <Bus size={20} />, desc: '12-Seater AC Group Van' },
              { label: 'Wedding & Luxury Car', slug: 'luxury', icon: <Star size={20} />, desc: 'Fortuner / BMW / Crysta' },
            ].map((v, i) => (
                <FleetPrefillLink
                  key={v.slug}
                  href="#booking-form"
                  vehicleId={v.slug}
                  contextLabel={`in ${city.name}`}
                  className="nk-ticket group p-5 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_rgba(16,28,36,0.12)] transition-all"
                  style={{ borderTop: '3px solid #9f1239' }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="w-10 h-10 bg-[#101c24] text-white rounded grid place-items-center group-hover:bg-[#9f1239] transition-colors">{v.icon}</span>
                    <span className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/75">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <h3 className="nk-display text-lg text-[#101c24] group-hover:text-[#881337] transition-colors">{v.label}</h3>
                  <p className="text-[#14202b]/75 text-xs mt-1">{v.desc}</p>
                  <span className="nk-mono inline-flex items-center gap-1.5 text-[#881337] text-[10px] uppercase tracking-wider font-bold mt-3 pt-3 border-t border-dashed border-[rgba(16,28,36,0.18)]">
                    Reserve Now <ArrowRight size={12} />
                  </span>
                </FleetPrefillLink>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <RelatedGuides guides={getGuidesForCity(city.slug, state.slug)} heading={`Travel guides for ${city.name} & ${state.name}`} />

      <section className="py-16 lg:py-24 bg-[#0b1216]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="nk-eyebrow nk-eyebrow-light mb-4">Reserve today</span>
          <h2 className="nk-display text-3xl md:text-5xl text-white mb-4">Taxi in {city.name} — <span className="italic text-gradient-light">book in minutes</span></h2>
          <p className="text-white/75 mb-8 max-w-lg mx-auto">One call and you are set. Available day and night in {city.name}.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center justify-center gap-2 px-7 py-4 btn-primary text-sm uppercase tracking-wider">
              <Phone size={18} /> {BUSINESS.phoneDisplay}
            </a>
            <a href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(`Hi! I need a cab in ${city.name}.`)}`} className="nk-mono inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#15803d] hover:bg-[#166534] text-white font-bold rounded-lg text-sm uppercase tracking-wider transition-colors">
              WhatsApp us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
