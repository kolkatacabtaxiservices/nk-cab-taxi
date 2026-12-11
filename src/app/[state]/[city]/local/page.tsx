import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Phone, Clock, Car, CheckCircle, Shield, Star, CreditCard, ArrowRight, MapPin } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import HeroBanner from '@/components/HeroBanner';
import BookingForm from '@/components/BookingForm';
import FAQSection from '@/components/FAQSection';
import GeoCitationBlock from '@/components/GeoCitationBlock';
import { getState, getCity, getAllCities, getVehicles, formatDuration, BUSINESS } from '@/lib/data';
import { getRoutesFrom } from '@/lib/routeData';
import { filterIndexableRoutes, getRouteCanonicalHref } from '@/lib/routeDataStatic';
import { generateFaqSchema, generateBreadcrumbSchema, getCityGeoMeta, generateSpeakableSchema, formatMetaDescription, BUSINESS_ENTITY_ID, fitTitle, HERO_BANNER_IMAGES, INDEXABLE_ROBOTS } from '@/lib/seo';
import { isCityServiceIndexable, type CityServiceType } from '@/lib/seoIndexation';
import { getCityAreas } from '@/lib/cityContent';
import { generateLocalServiceContent } from '@/lib/serviceContent';
import { formatBoldText } from '@/lib/textHelper';

// Pre-render ALL city pages at build time to avoid SSR CPU limit errors on CF Free Tier
export const dynamicParams = false;
export const dynamic = 'force-static';
export const revalidate = false;

export async function generateStaticParams() {
  const cities = getAllCities();
  return cities.map(c => ({ state: c.state, city: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ state: string; city: string }> }): Promise<Metadata> {
  const { state: stateSlug, city: citySlug } = await params;
  const city = getCity(stateSlug, citySlug);
  if (!city) return {};
  const state = getState(stateSlug);
  const stateName = state?.name || stateSlug;
  const canonicalUrl = `${BUSINESS.domain}/${stateSlug}/${citySlug}/local/`;
  return {
    title: fitTitle([
      `Local Cab in ${city.name} | 4h, 8h & 10h | NK Cab`,
      `${city.name} Local Taxi & Hourly Cab | NK Cab`,
    ]),
    description: formatMetaDescription(
      `Hourly local cab, taxi & car rental in ${city.name}, ${stateName} (4hr/40km, 8hr/80km, 10hr/100km) in Sedan & Innova 24/7. Call ${BUSINESS.phone}.`
    ),
    openGraph: {
      title: `City Taxi in ${city.name} | ${BUSINESS.name}`,
      description: `Hourly car hire in ${city.name}. AC sedan and SUV, screened chauffeurs, at any hour. Dial ${BUSINESS.phone}`,
      type: 'website',
      siteName: BUSINESS.name,
      url: canonicalUrl,
      locale: 'en_IN',
      images: [{ url: HERO_BANNER_IMAGES.default.url, width: HERO_BANNER_IMAGES.default.width, height: HERO_BANNER_IMAGES.default.height, alt: `City taxi service in ${city.name}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `Local Cab in ${city.name} | ${BUSINESS.name}`,
      description: `Hourly taxi hire in ${city.name}. Get a quote on WhatsApp. Ring ${BUSINESS.phone}`,
      images: [HERO_BANNER_IMAGES.default.url],
    },
    alternates: { canonical: canonicalUrl },
    other: { thumbnail: HERO_BANNER_IMAGES.default.url },
    robots: isCityServiceIndexable(city, 'local') ? INDEXABLE_ROBOTS : { index: false, follow: true },
  };
}

export default async function LocalPage({ params }: { params: Promise<{ state: string; city: string }> }) {
  const { state: stateSlug, city: citySlug } = await params;
  const state = getState(stateSlug);
  const city = getCity(stateSlug, citySlug);
  if (!state || !city) notFound();

  const vehicles = getVehicles();
  const routes = filterIndexableRoutes(await getRoutesFrom(citySlug)).slice(0, 6);
  const localAreas = getCityAreas(city);

  const content = generateLocalServiceContent({
    cityName: city.name,
    stateName: state.name,
    stateSlug: state.slug,
    citySlug: city.slug,
    landmarks: city.landmarks,
    airport: city.airport,
    railway: city.railway,
  });

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `City Taxi Service in ${city.name}`,
    serviceType: 'Taxi Service',
    description: `Hourly city taxi hire in ${city.name}, ${state.name}. Hospital, airport and shopping runs at any hour.`,
    url: `${BUSINESS.domain}/${stateSlug}/${citySlug}/local/`,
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
    { dt: 'Local plans', dd: '4h · 8h · 10h · 12h' },
    { dt: 'Fleet', dd: 'Sedan / SUV' },
    { dt: 'Chauffeur', dd: 'Included' },
    { dt: 'Availability', dd: '24×7' },
  ];

  return (
    <>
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

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSpeakableSchema(`/${stateSlug}/${citySlug}/local/`, `City Taxi in ${city.name}, ${state.name}`)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFaqSchema(content.faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema([
        { name: 'Home', url: `${BUSINESS.domain}/` },
        { name: state.name, url: `${BUSINESS.domain}/${state.slug}/` },
        { name: city.name, url: `${BUSINESS.domain}/${state.slug}/${city.slug}/` },
        { name: 'City Taxi', url: `${BUSINESS.domain}/${stateSlug}/${citySlug}/local/` },
      ])) }} />

      {/* Hero */}
      <section className="relative text-white py-12 lg:py-16 overflow-hidden">
        <HeroBanner hideDots />
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <Breadcrumbs items={[
            { name: state.name, href: `/${state.slug}` },
            { name: city.name, href: `/${state.slug}/${city.slug}` },
            { name: 'City Taxi', href: `/${state.slug}/${city.slug}/local` },
          ]} light />
          <span className="nk-eyebrow nk-eyebrow-light mt-4 mb-3">In and around {city.name}</span>
          <h1 className="nk-display text-4xl md:text-5xl lg:text-6xl mb-4 max-w-3xl">
            City taxi in <span className="italic text-gradient-light">{city.name}</span>
          </h1>
          <p className="voice-summary text-white/70 max-w-2xl mb-6">
            Hourly car hire in {city.name}, {state.name} for hospital visits, airport runs, shopping, sightseeing and
            every short trip around town. AC fleet, screened chauffeurs and steady fares, available at any hour.
          </p>
          <div className="flex flex-wrap gap-3 mb-6 nk-mono text-[10px] uppercase tracking-wider">
            <span className="flex items-center gap-1.5 border border-white/20 bg-white/5 px-3 py-1.5 rounded"><Clock size={13} /> 4hr / 8hr / 12hr</span>
            <span className="flex items-center gap-1.5 border border-white/20 bg-white/5 px-3 py-1.5 rounded"><Car size={13} /> Sedan &amp; SUV</span>
            <span className="flex items-center gap-1.5 border border-[#f59e0b]/40 bg-[#f59e0b]/15 px-3 py-1.5 rounded text-[#fcd34d]"><Star size={13} /> 4.8★ rider score</span>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center gap-2 px-6 py-3.5 btn-primary text-sm uppercase tracking-wider">
              <Phone size={16} /> {BUSINESS.phoneDisplay}
            </a>
            <a href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(`Hello! I want a city taxi in ${city.name}.`)}`} target="_blank" rel="noopener noreferrer" className="nk-mono inline-flex items-center gap-2 px-6 py-3.5 bg-[#1f8a54] hover:bg-[#177045] text-white font-bold rounded-lg text-sm uppercase tracking-wider">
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
              { icon: <CreditCard size={13} />, text: 'Cash · UPI · card' },
            ].map((b, i) => (
              <span key={i} className="flex items-center gap-1.5">{b.icon} {b.text}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-[1fr_420px] gap-10 lg:gap-12">
            <div className="min-w-0 space-y-10">
              <div>
                <span className="nk-eyebrow mb-3">About the service</span>
                <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-4">
                  City taxi in {city.name}, {state.name}
                </h2>
                <div className="nk-rule mb-5" />

                <div className="nk-ticket p-5 mb-6" style={{ borderTop: '3px solid #f59e0b' }}>
                  <h3 className="nk-mono text-[11px] uppercase tracking-wider text-[#881337] mb-4">
                    Quick facts — {city.name} city taxi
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
                    Great for errands around town, landmark tours, client meetings and check-ups with several stops along the way.
                  </p>
                  <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/50 mt-1">
                    Always-on support: <a href={`tel:${BUSINESS.phone}`} className="text-[#881337] font-bold">{BUSINESS.phone}</a> — cars sanitized between rides.
                  </p>
                </div>

                <div className="space-y-4">
                  {content.aboutContent.map((para, i) => (
                    <p key={i} className="text-[#14202b]/75 leading-relaxed">{formatBoldText(para)}</p>
                  ))}
                </div>
              </div>

              {/* Packages Table */}
              <div>
                <h3 className="nk-display text-xl text-[#101c24] mb-4">City plans in {city.name}</h3>
                <div className="overflow-x-auto nk-ticket">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-[#101c24] text-white">
                        <th className="px-4 py-3 text-left nk-mono text-[10px] uppercase tracking-wider font-semibold">Plan</th>
                        <th className="px-4 py-3 text-left nk-mono text-[10px] uppercase tracking-wider font-semibold">Sedan</th>
                        <th className="px-4 py-3 text-left nk-mono text-[10px] uppercase tracking-wider font-semibold">SUV</th>
                        <th className="px-4 py-3 text-left nk-mono text-[10px] uppercase tracking-wider font-semibold">Tempo</th>
                      </tr>
                    </thead>
                    <tbody>
                      {['4 Hrs / 40 Km', '8 Hrs / 80 Km', '10 Hrs / 100 Km', '12 Hrs / 120 Km'].map((plan, i) => (
                        <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-[#fbf8f1]'}>
                          <td className="px-4 py-3 nk-display text-base text-[#101c24] whitespace-nowrap">{plan}</td>
                          <td className="px-4 py-3 nk-mono text-sm text-[#881337] font-bold">Quote</td>
                          <td className="px-4 py-3 nk-mono text-sm text-[#881337] font-bold">Quote</td>
                          <td className="px-4 py-3 nk-mono text-sm text-[#881337] font-bold">Quote</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/40 mt-3">
                  Share your travel details on WhatsApp for a personalised quotation. Rates are confirmed before you book.
                </p>

                <GeoCitationBlock
                  title={`${city.name} local hourly package record`}
                  sourcePath={`/${stateSlug}/${citySlug}/local/`}
                  stats={[
                    { label: 'Hourly Tiers', value: '4h · 8h · 10h · 12h' },
                    { label: 'Chauffeur', value: 'Police-Verified' },
                    { label: 'Booking Speed', value: 'Under 2 Min' },
                    { label: 'Surge Pricing', value: 'Zero' },
                  ]}
                  methodology={`Local hourly cab hire in ${city.name}, ${state.name} uses standardized 4hr/40km, 8hr/80km, 10hr/100km, and 12hr/120km city slabs with AC Sedan, SUV, Innova Crysta, and Tempo Traveller dispatch.`}
                />
              </div>

              {/* Use Cases */}
              <div>
                <h3 className="nk-display text-xl text-[#101c24] mb-4">Scenarios for a city taxi in {city.name}</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {content.useCases.map((uc, i) => (
                    <div key={i} className="nk-ticket p-4 text-center">
                      <div className="text-2xl mb-2">{uc.icon}</div>
                      <h4 className="nk-display text-sm text-[#101c24] mb-1">{uc.title}</h4>
                      <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/50">{uc.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Why Choose */}
              <div>
                <h3 className="nk-display text-xl text-[#101c24] mb-4">
                  Why pick {BUSINESS.name} for a city taxi in {city.name}
                </h3>
                <ul className="grid sm:grid-cols-2 gap-2.5">
                  {content.whyChooseUs.map((point, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-[#14202b]/70">
                      <CheckCircle size={15} className="text-[#1f8a54] shrink-0 mt-0.5" /> {point}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Local Coverage Zones */}
              {localAreas.length > 0 && (
                <div>
                  <span className="nk-eyebrow mb-2">Local Coverage</span>
                  <h3 className="nk-display text-xl text-[#101c24] mb-2">Zones &amp; neighborhoods covered in {city.name}</h3>
                  <p className="text-[#14202b]/60 text-sm mb-4">Fast local pickup across all major residential, commercial and transit hubs in {city.name}:</p>
                  <div className="grid sm:grid-cols-2 gap-3 mb-5">
                    {localAreas.map((area, i) => (
                      <div key={i} className="nk-ticket p-4 bg-[#fbf8f1]" style={{ borderTop: '3px solid #9f1239' }}>
                        <div className="flex items-start justify-between gap-2 mb-1.5">
                          <span className="flex items-center gap-2 font-semibold text-sm text-[#101c24]">
                            <MapPin size={14} className="text-[#9f1239] shrink-0" />
                            {area.name}
                          </span>
                          {area.eta && (
                            <span className="nk-mono text-[9px] uppercase tracking-wider text-[#1f8a54] font-bold shrink-0">
                              ~{area.eta}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#14202b]/65 leading-relaxed">{area.areas}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Landmarks */}
              {city.landmarks && city.landmarks.length > 0 && (
                <div>
                  <h3 className="nk-display text-xl text-[#101c24] mb-3">Pickup spots across {city.name}</h3>
                  <p className="text-[#14202b]/60 text-sm mb-3">We collect and drop off at any point across {city.name}:</p>
                  <div className="flex flex-wrap gap-2">
                    {city.landmarks.map((l) => (
                      <span key={l} className="px-3 py-1.5 bg-[#f4efe6] border border-[rgba(16,28,36,0.12)] rounded-full nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/70">{l}</span>
                    ))}
                    {city.airport && <span className="px-3 py-1.5 bg-[#9f1239]/10 border border-[#9f1239]/25 rounded-full nk-mono text-[10px] uppercase tracking-wider text-[#881337] font-bold">✈ {city.airport}</span>}
                    {city.railway && <span className="px-3 py-1.5 bg-[#9f1239]/10 border border-[#9f1239]/25 rounded-full nk-mono text-[10px] uppercase tracking-wider text-[#881337] font-bold">🚂 {city.railway}</span>}
                  </div>
                </div>
              )}

              {/* Fleet Info */}
              <div>
                <h3 className="nk-display text-xl text-[#101c24] mb-4">Cars available in {city.name}</h3>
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
              </div>
            </div>

            {/* Sidebar */}
            <aside className="min-w-0 lg:sticky lg:top-24 self-start space-y-4">
              <BookingForm defaultFrom={city.name} defaultTripType="local" />
              <div className="nk-ticket p-4 text-center">
                <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/45 mb-1">{city.name} taxi support</p>
                <a href={`tel:${BUSINESS.phone}`} className="nk-display text-xl text-[#101c24] hover:text-[#881337] transition-colors">{BUSINESS.phoneDisplay}</a>
              </div>
              <a href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(`Hello! I want a city taxi in ${city.name}.`)}`} target="_blank" rel="noopener noreferrer" className="nk-mono block w-full p-4 bg-[#1f8a54] hover:bg-[#177045] text-white text-center rounded-lg font-bold text-xs uppercase tracking-wider transition-colors">
                Reserve via WhatsApp
              </a>
              <div className="nk-ticket p-4 space-y-3">
                <h4 className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/45">Quick quote in {city.name}</h4>
                <div className="flex justify-between text-sm"><span className="text-[#14202b]/60">Local 4h / 40km</span><span className="nk-mono font-bold text-[#881337] text-xs uppercase tracking-wider">Quote</span></div>
                <div className="flex justify-between text-sm"><span className="text-[#14202b]/60">Local 8h / 80km</span><span className="nk-mono font-bold text-[#881337] text-xs uppercase tracking-wider">Quote</span></div>
                <div className="flex justify-between text-sm"><span className="text-[#14202b]/60">Local 10h / 100km</span><span className="nk-mono font-bold text-[#101c24] text-xs uppercase tracking-wider">Quote</span></div>
                <div className="flex justify-between text-sm"><span className="text-[#14202b]/60">Local 12h / 120km</span><span className="nk-mono font-bold text-[#101c24] text-xs uppercase tracking-wider">Quote</span></div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Popular Routes */}
      {routes.length > 0 && (
        <section className="py-12 lg:py-16 bg-[#f4efe6]">
          <div className="max-w-7xl mx-auto px-4">
            <span className="nk-eyebrow mb-3">Going farther</span>
            <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-2">
              Outstation taxi from <span className="text-gradient">{city.name}</span>
            </h2>
            <p className="text-[#14202b]/60 text-sm mb-6">Heading beyond {city.name}? Share your details for a personalised quotation on an outstation ride.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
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
              { name: 'Outstation Ride', slug: 'outstation' as CityServiceType, hub: '/services/outstation' },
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
          <FAQSection faqs={content.faqs} title={`Common questions — city taxi in ${city.name}, ${state.name}`} />
        </div>
      </section>

      {/* Popular Searches */}
      <section className="py-8 bg-white border-t border-[rgba(16,28,36,0.08)]">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="nk-mono text-[11px] uppercase tracking-wider text-[#14202b]/40 mb-3">Related searches</h3>
          <div className="flex flex-wrap gap-2">
            {content.popularSearches.slice(0, 24).map((kw, i) => (
              <a key={i} href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(`Hello! City taxi enquiry for ${city.name}: ${kw}`)}`} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 bg-[#f4efe6] border border-[rgba(16,28,36,0.12)] rounded-full text-xs text-[#14202b]/60 hover:border-[#9f1239] hover:text-[#881337] transition-colors">{kw}</a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 lg:py-20 bg-[#0b1216]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="nk-eyebrow nk-eyebrow-light mb-4">Reserve today</span>
          <h2 className="nk-display text-3xl md:text-4xl text-white mb-3">
            City taxi in {city.name}
          </h2>
          <p className="text-white/50 mb-8">Flexible hourly plans · AC fleet · any hour · no peak fares</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center justify-center gap-2 px-7 py-4 btn-primary text-sm uppercase tracking-wider">
              <Phone size={18} /> {BUSINESS.phoneDisplay}
            </a>
            <a href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(`Hello! I want a city taxi in ${city.name}.`)}`} target="_blank" rel="noopener noreferrer" className="nk-mono inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#1f8a54] hover:bg-[#177045] text-white font-bold rounded-lg text-sm uppercase tracking-wider transition-colors">
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}