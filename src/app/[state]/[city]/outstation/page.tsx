import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Phone, Clock, Car, CheckCircle, Shield, Star, Route, ArrowRight } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import HeroBanner from '@/components/HeroBanner';
import BookingForm from '@/components/BookingForm';
import FAQSection from '@/components/FAQSection';
import { getState, getCity, getAllCities, getVehicles, formatDuration, BUSINESS } from '@/lib/data';
import { getRoutesFrom } from '@/lib/routeData';
import { filterIndexableRoutes, getRouteCanonicalHref } from '@/lib/routeDataStatic';
import { generateFaqSchema, generateBreadcrumbSchema, getCityGeoMeta, generateSpeakableSchema, formatMetaDescription, BUSINESS_ENTITY_ID, fitTitle, HERO_BANNER_IMAGES, INDEXABLE_ROBOTS } from '@/lib/seo';
import { isCityServiceIndexable, type CityServiceType } from '@/lib/seoIndexation';
import { generateOutstationServiceContent } from '@/lib/serviceContent';
import { formatBoldText } from '@/lib/textHelper';

// Pre-render pages as static HTML to avoid edge CPU execution limits
export const dynamicParams = false;
export const dynamic = 'force-static';
export const revalidate = false;

export async function generateStaticParams() {
  // Pre-render ALL cities at build time — eliminates SSR cold starts on CF Free Tier
  const cities = getAllCities();
  return cities.map(c => ({ state: c.state, city: c.slug }));
}


export async function generateMetadata({ params }: { params: Promise<{ state: string; city: string }> }): Promise<Metadata> {
  const { state: stateSlug, city: citySlug } = await params;
  const city = getCity(stateSlug, citySlug);
  const state = getState(stateSlug);
  if (!city) return {};
  const stateName = state?.name || stateSlug;
  const canonicalUrl = `${BUSINESS.domain}/${stateSlug}/${citySlug}/outstation/`;
  return {
    title: fitTitle([
      `Outstation Cab from ${city.name} | 24/7 Taxi | NK Cab`,
      `Outstation Taxi from ${city.name} | NK Cab`,
    ]),
    description: formatMetaDescription(
      `Hire an AC outstation cab, taxi & car rental from ${city.name}, ${stateName} — budget Sedan, Ertiga SUV, Innova Crysta & Tempo 24/7. Call ${BUSINESS.phone}.`
    ),
    openGraph: {
      title: `Outstation Taxi from ${city.name} | ${BUSINESS.name}`,
      description: `Intercity ride out of ${city.name}. Air-conditioned sedan and SUV, screened chauffeurs. Dial ${BUSINESS.phone}`,
      type: 'website', siteName: BUSINESS.name, url: canonicalUrl, locale: 'en_IN',
      images: [{ url: HERO_BANNER_IMAGES.default.url, width: HERO_BANNER_IMAGES.default.width, height: HERO_BANNER_IMAGES.default.height, alt: `Outstation taxi hire from ${city.name}` }],
    },
    twitter: { card: 'summary_large_image', title: `Outstation Taxi from ${city.name} | ${BUSINESS.name}`, images: [HERO_BANNER_IMAGES.default.url] },
    alternates: { canonical: canonicalUrl },
    other: { thumbnail: HERO_BANNER_IMAGES.default.url },
    robots: isCityServiceIndexable(city, 'outstation') ? INDEXABLE_ROBOTS : { index: false, follow: true },
  };
}

export default async function OutstationPage({ params }: { params: Promise<{ state: string; city: string }> }) {
  const { state: stateSlug, city: citySlug } = await params;
  const state = getState(stateSlug);
  const city = getCity(stateSlug, citySlug);
  if (!state || !city) notFound();

  const routes = filterIndexableRoutes(await getRoutesFrom(citySlug)).slice(0, 12);
  const vehicles = getVehicles();
  const content = generateOutstationServiceContent({ cityName: city.name, stateName: state.name, stateSlug: state.slug, citySlug: city.slug, landmarks: city.landmarks, airport: city.airport, railway: city.railway });

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `Outstation Taxi Service in ${city.name}`,
    serviceType: 'Taxi Service',
    description: `Intercity ride out of ${city.name}, ${state.name}. Sedan and SUV options, one-way or return, at any hour.`,
    url: `${BUSINESS.domain}/${stateSlug}/${citySlug}/outstation/`,
    provider: {
      '@type': 'LocalBusiness',
      '@id': BUSINESS_ENTITY_ID,
      name: BUSINESS.name,
      telephone: BUSINESS.phone,
    },
    areaServed: {
      '@type': 'City',
      name: city.name,
      containedInPlace: { '@type': 'AdministrativeArea', name: state.name },
    },
  };

  const quickFacts = [
    { dt: 'Fleet', dd: 'Sedan, SUV, Crysta' },
    { dt: 'Trip type', dd: 'One-way or return' },
    { dt: 'Availability', dd: '24×7' },
    { dt: 'Chauffeur', dd: 'Included' },
  ];

  return (
    <>
      {(() => { const geo = getCityGeoMeta(city.name, state.slug, city.lat, city.lng); return (<><meta name="geo.region" content={geo['geo.region']} /><meta name="geo.placename" content={geo['geo.placename']} /><meta name="geo.position" content={geo['geo.position']} /><meta name="ICBM" content={geo['ICBM']} /></>); })()}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSpeakableSchema(`/${stateSlug}/${citySlug}/outstation/`, `Outstation Taxi from ${city.name}`)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFaqSchema(content.faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema([
        { name: 'Home', url: `${BUSINESS.domain}/` }, { name: state.name, url: `${BUSINESS.domain}/${state.slug}/` },
        { name: city.name, url: `${BUSINESS.domain}/${state.slug}/${city.slug}/` },
        { name: 'Outstation Taxi', url: `${BUSINESS.domain}/${stateSlug}/${citySlug}/outstation/` },
      ])) }} />

      {/* Hero */}
      <section className="relative text-white py-12 lg:py-16 overflow-hidden">
        <HeroBanner hideDots />
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <Breadcrumbs items={[{ name: state.name, href: `/${state.slug}` }, { name: city.name, href: `/${state.slug}/${city.slug}` }, { name: 'Outstation Taxi', href: `/${state.slug}/${city.slug}/outstation` }]} light />
          <span className="nk-eyebrow nk-eyebrow-light mt-4 mb-3">Intercity travel</span>
          <h1 className="nk-display text-4xl md:text-5xl lg:text-6xl mb-4 max-w-3xl">
            Outstation taxi from <span className="italic text-gradient-light">{city.name}</span>
          </h1>
          <p className="voice-summary text-white/70 max-w-2xl mb-6">
            Easy long-distance travel out of {city.name}, {state.name}. Choose an AC sedan, SUV, Innova Crysta or Tempo
            Traveller for a one-way or return journey, bookable at any hour with fares confirmed before you travel.
          </p>
          <div className="flex flex-wrap gap-3 mb-6 nk-mono text-[10px] uppercase tracking-wider">
            <span className="flex items-center gap-1.5 border border-white/20 bg-white/5 px-3 py-1.5 rounded"><Car size={13} /> Sedan &amp; SUV</span>
            <span className="flex items-center gap-1.5 border border-white/20 bg-white/5 px-3 py-1.5 rounded"><Car size={13} /> Crysta &amp; Tempo</span>
            <span className="flex items-center gap-1.5 border border-[#f59e0b]/40 bg-[#f59e0b]/15 px-3 py-1.5 rounded text-[#fcd34d]"><Star size={13} /> 4.8★ rider score</span>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center gap-2 px-6 py-3.5 btn-primary text-sm uppercase tracking-wider">
              <Phone size={16} /> {BUSINESS.phoneDisplay}
            </a>
            <a href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(`Hello! I want an outstation taxi from ${city.name}.`)}`} target="_blank" rel="noopener noreferrer" className="nk-mono inline-flex items-center gap-2 px-6 py-3.5 bg-[#1f8a54] hover:bg-[#177045] text-white font-bold rounded-lg text-sm uppercase tracking-wider">
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="py-4 bg-[#101c24] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 nk-mono text-[10px] uppercase tracking-wider text-white/60">
            {[
              { icon: <Shield size={13} />, text: 'Screened chauffeurs' },
              { icon: <Clock size={13} />, text: 'Service 24×7' },
              { icon: <Star size={13} />, text: 'Google reviews' },
              { icon: <CheckCircle size={13} />, text: 'No peak markups' },
              { icon: <Route size={13} />, text: 'Multiple routes' },
            ].map((b, i) => (
              <span key={i} className="flex items-center gap-1.5">{b.icon} {b.text}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-[1fr_380px] gap-10 lg:gap-14">
            <div className="min-w-0 space-y-10">
              <div>
                <span className="nk-eyebrow mb-3">About the service</span>
                <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-4">
                  Outstation taxi from {city.name}, {state.name}
                </h2>
                <div className="nk-rule mb-5" />

                {/* Quick facts */}
                <div className="nk-ticket p-5 mb-6" style={{ borderTop: '3px solid #f59e0b' }}>
                  <h3 className="nk-mono text-[11px] uppercase tracking-wider text-[#881337] mb-4">
                    Quick facts — {city.name} outstation taxi
                  </h3>
                  <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {quickFacts.map((f) => (
                      <div key={f.dt} className="bg-[#f4efe6] rounded-lg p-3">
                        <dt className="nk-mono text-[9px] uppercase tracking-wider text-[#14202b]/40 mb-1">{f.dt}</dt>
                        <dd className="nk-display text-base text-[#101c24]">{f.dd}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/50 mt-4">
                    Perfect for return journeys, weekend breaks and outstation drops across West Bengal, Jharkhand and Bihar.
                  </p>
                  <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/50 mt-1">
                    Round-the-clock support: <a href={`tel:${BUSINESS.phone}`} className="text-[#881337] font-bold">{BUSINESS.phone}</a>
                  </p>
                </div>

                <div className="space-y-4">
                  {content.aboutContent.map((para, i) => (
                    <p key={i} className="text-[#14202b]/75 leading-relaxed">{formatBoldText(para)}</p>
                  ))}
                </div>
              </div>

              {/* Vehicle table */}
              <div>
                <h3 className="nk-display text-xl text-[#101c24] mb-4">Vehicle options in {city.name}</h3>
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
                      {vehicles.slice(0, 4).map((v, i) => (
                        <tr key={v.id} className={i % 2 === 0 ? 'bg-white' : 'bg-[#fbf8f1]'}>
                          <td className="px-4 py-3 nk-display text-base text-[#101c24] whitespace-nowrap">{v.name}</td>
                          <td className="px-4 py-3 text-[#14202b]/65 text-sm">{v.models.slice(0, 2).join(', ')}</td>
                          <td className="px-4 py-3 text-[#14202b]/65 text-sm whitespace-nowrap">{v.capacity} pax</td>
                          <td className="px-4 py-3 text-right nk-mono text-[10px] uppercase tracking-wider text-[#881337] font-bold whitespace-nowrap">Quote</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/40 mt-3">
                  Tolls, parking and permits confirmed in your quotation. Share your details on WhatsApp.
                </p>
              </div>

              {/* Why choose */}
              <div>
                <h3 className="nk-display text-xl text-[#101c24] mb-4">
                  Why travel outstation with {BUSINESS.name} from {city.name}
                </h3>
                <ul className="grid sm:grid-cols-2 gap-2.5">
                  {[
                    'Long-distance service at any hour, including very early and very late departures',
                    'Pick one-way or return and pay only for the journey you make',
                    'Chauffeurs familiar with every intercity highway and shortcut',
                    'Fares confirmed before you travel and unchanged through festivals and holidays',
                    'Air-conditioned cars, GPS monitored and cleaned between rides',
                    'Cancel free of charge up to four hours before pickup',
                    `Pickup at home, a hotel, ${city.railway || 'the railway station'} or ${city.airport || 'the airport'}`,
                    'WhatsApp confirmation lands within two minutes',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-[#14202b]/70">
                      <CheckCircle size={15} className="text-[#1f8a54] shrink-0 mt-0.5" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="lg:sticky lg:top-28 self-start space-y-4">
              <BookingForm defaultFrom={city.name} defaultTripType="outstation" compact />
              <div className="nk-ticket p-4 text-center">
                <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/45 mb-1">Outstation support</p>
                <a href={`tel:${BUSINESS.phone}`} className="nk-display text-xl text-[#101c24] hover:text-[#881337] transition-colors">{BUSINESS.phoneDisplay}</a>
              </div>
              <a href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(`Hello! I want an outstation taxi from ${city.name}.`)}`} target="_blank" rel="noopener noreferrer" className="nk-mono block w-full p-4 bg-[#1f8a54] hover:bg-[#177045] text-white text-center rounded-lg font-bold text-xs uppercase tracking-wider transition-colors">
                Reserve via WhatsApp
              </a>
            </aside>
          </div>
        </div>
      </section>

      {/* Popular Routes */}
      {routes.length > 0 && (
        <section className="py-12 lg:py-16 bg-[#f4efe6]">
          <div className="max-w-7xl mx-auto px-4">
            <span className="nk-eyebrow mb-3">Out of {city.name}</span>
            <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-2">
              Top outstation routes from <span className="text-gradient">{city.name}</span>
            </h2>
            <p className="text-[#14202b]/60 text-sm mb-6">One-way and return available. Share your details for a personalised quotation.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
              {routes.map((r) => (
                <Link key={r.slug} href={getRouteCanonicalHref(r.slug)} className="route-card group p-4">
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="nk-mono shrink-0 w-8 h-8 bg-[#101c24] text-white rounded grid place-items-center group-hover:bg-[#9f1239] transition-colors"><ArrowRight size={14} /></span>
                    <p className="nk-mono font-semibold text-[#101c24] text-sm group-hover:text-[#881337] transition-colors truncate">{r.fromName} → {r.toName}</p>
                  </div>
                  <div className="flex items-center justify-between nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/45 pl-[2.6rem]">
                    <span>{r.distance} km</span>
                    <span>{formatDuration(r.duration)}</span>
                    <span className="text-[#881337] font-bold">Quote</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Other Services */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <span className="nk-eyebrow mb-3">More options</span>
          <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-6">
            Other services in <span className="text-gradient">{city.name}</span>
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {[
              { name: 'City Taxi', slug: 'local' as CityServiceType, hub: '/services/local-taxi' },
              { name: 'One-Way Hire', slug: 'one-way' as CityServiceType, hub: '/services/one-way' },
              { name: 'Return Tour', slug: 'round-trip' as CityServiceType, hub: '/services/round-trip' },
              { name: 'Airport Pickup', slug: 'airport-transfer' as CityServiceType, hub: '/services/airport-transfer' },
              { name: 'Wedding Vehicle', slug: 'wedding-car' as CityServiceType, hub: '/services/wedding-car-rental' },
            ].map((srv, i) => (
              <Link key={srv.slug} href={isCityServiceIndexable(city, srv.slug) ? `/${stateSlug}/${citySlug}/${srv.slug}` : srv.hub} className="nk-ticket group p-4 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_rgba(16,28,36,0.12)] transition-all">
                <span className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/35">{String(i + 1).padStart(2, '0')}</span>
                <p className="nk-display text-base text-[#101c24] group-hover:text-[#881337] transition-colors mt-1">{srv.name}</p>
                <span className="nk-mono text-[10px] uppercase tracking-wider text-[#881337] font-bold">Quote →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 lg:py-16 bg-[#f4efe6]">
        <div className="max-w-7xl mx-auto px-4">
          <FAQSection faqs={content.faqs} title={`Common questions — outstation taxi from ${city.name}, ${state.name}`} />
        </div>
      </section>

      {/* Popular Searches */}
      <section className="py-8 bg-white border-t border-[rgba(16,28,36,0.08)]">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="nk-mono text-[11px] uppercase tracking-wider text-[#14202b]/40 mb-3">Related searches</h3>
          <div className="flex flex-wrap gap-2">
            {routes.slice(0, 8).map((r) => (
              <Link key={r.slug} href={getRouteCanonicalHref(r.slug)} className="px-3 py-1.5 bg-[#f4efe6] border border-[rgba(16,28,36,0.12)] rounded-full text-xs text-[#14202b]/60 hover:border-[#9f1239] hover:text-[#881337] transition-colors">
                {city.name} to {r.toName} taxi
              </Link>
            ))}
            {[
              { label: `one-way taxi from ${city.name}`, href: isCityServiceIndexable(city, 'one-way') ? `/${stateSlug}/${citySlug}/one-way` : '/services/one-way' },
              { label: `return-trip car ${city.name}`, href: isCityServiceIndexable(city, 'round-trip') ? `/${stateSlug}/${citySlug}/round-trip` : '/services/round-trip' },
              { label: `${city.name} airport taxi`, href: isCityServiceIndexable(city, 'airport-transfer') ? `/${stateSlug}/${citySlug}/airport-transfer` : '/services/airport-transfer' },
              { label: `innova outstation ${city.name}`, href: isCityServiceIndexable(city, 'outstation') ? `/${stateSlug}/${citySlug}/outstation` : '/services/outstation' },
              { label: `${city.name} taxi service`, href: `/${stateSlug}/${citySlug}` },
            ].map((item) => (
              <Link key={item.label} href={item.href} className="px-3 py-1.5 bg-[#f4efe6] border border-[rgba(16,28,36,0.12)] rounded-full text-xs text-[#14202b]/60 hover:border-[#9f1239] hover:text-[#881337] transition-colors">
                {item.label}
              </Link>
            ))}
            {content.popularSearches.slice(8, 16).map((kw, i) => (
              <a key={i} href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(`Hello! Outstation taxi enquiry for ${city.name}: ${kw}`)}`} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 bg-[#f4efe6] border border-[rgba(16,28,36,0.12)] rounded-full text-xs text-[#14202b]/60 hover:border-[#9f1239] hover:text-[#881337] transition-colors">{kw}</a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 lg:py-20 bg-[#0b1216]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="nk-eyebrow nk-eyebrow-light mb-4">Reserve today</span>
          <h2 className="nk-display text-3xl md:text-4xl text-white mb-3">
            Outstation taxi from {city.name}
          </h2>
          <p className="text-white/50 mb-8">AC fleet · any hour · no peak fares · quote on WhatsApp</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center justify-center gap-2 px-7 py-4 btn-primary text-sm uppercase tracking-wider">
              <Phone size={18} /> {BUSINESS.phoneDisplay}
            </a>
            <a href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(`Hello! I want an outstation taxi from ${city.name}.`)}`} target="_blank" rel="noopener noreferrer" className="nk-mono inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#1f8a54] hover:bg-[#177045] text-white font-bold rounded-lg text-sm uppercase tracking-wider transition-colors">
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}