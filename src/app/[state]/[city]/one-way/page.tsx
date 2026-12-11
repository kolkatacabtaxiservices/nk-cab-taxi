import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Phone, Clock, Car, CheckCircle, Shield, Star, ArrowRight } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import HeroBanner from '@/components/HeroBanner';
import BookingForm from '@/components/BookingForm';
import FAQSection from '@/components/FAQSection';
import { getState, getCity, getAllCities, getVehicles, BUSINESS } from '@/lib/data';
import { getRoutesFrom } from '@/lib/routeData';
import { filterIndexableRoutes, getRouteCanonicalHref } from '@/lib/routeDataStatic';
import { generateFaqSchema, generateBreadcrumbSchema, getCityGeoMeta, generateCitySubServiceSchema, generateSpeakableSchema, formatMetaDescription, fitTitle, HERO_BANNER_IMAGES, INDEXABLE_ROBOTS } from '@/lib/seo';
import { isCityServiceIndexable, type CityServiceType } from '@/lib/seoIndexation';
import { generateOneWayServiceContent } from '@/lib/serviceContent';
import { formatBoldText } from '@/lib/textHelper';

// Pre-render pages as static HTML to avoid edge CPU execution limits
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
  const canonicalUrl = `${BUSINESS.domain}/${stateSlug}/${citySlug}/one-way/`;
  return {
    title: fitTitle([
      `One-Way Cab from ${city.name} | Drop Taxi | NK Cab`,
      `One-Way Taxi from ${city.name} | NK Cab`,
    ]),
    description: formatMetaDescription(
      `Book a budget-friendly one-way cab, taxi or car rental from ${city.name} with zero return fare — Sedan & Innova 24/7. Call ${BUSINESS.phone}.`
    ),
    openGraph: {
      title: `One-Way Taxi from ${city.name} | One-Side Billing | ${BUSINESS.name}`,
      description: `One-direction ride from ${city.name}; no return fare is added. Request a personalised quotation. Dial ${BUSINESS.phone}`,
      type: 'website', siteName: BUSINESS.name, url: canonicalUrl, locale: 'en_IN',
      images: [{ url: HERO_BANNER_IMAGES.default.url, width: HERO_BANNER_IMAGES.default.width, height: HERO_BANNER_IMAGES.default.height, alt: `One-Way Taxi from ${city.name}` }],
    },
    twitter: { card: 'summary_large_image', title: `One-Way Car Hire from ${city.name} | ${BUSINESS.name}`, images: [HERO_BANNER_IMAGES.default.url] },
    alternates: { canonical: canonicalUrl },
    other: { thumbnail: HERO_BANNER_IMAGES.default.url },
    robots: isCityServiceIndexable(city, 'one-way') ? INDEXABLE_ROBOTS : { index: false, follow: true },
  };
}

export default async function OneWayPage({ params }: { params: Promise<{ state: string; city: string }> }) {
  const { state: stateSlug, city: citySlug } = await params;
  const state = getState(stateSlug);
  const city = getCity(stateSlug, citySlug);
  if (!state || !city) notFound();

  const routes = filterIndexableRoutes(await getRoutesFrom(citySlug)).slice(0, 10);
  const vehicles = getVehicles();
  const content = generateOneWayServiceContent({ cityName: city.name, stateName: state.name, stateSlug: state.slug, citySlug: city.slug, landmarks: city.landmarks, airport: city.airport, railway: city.railway });

  const quickFacts = [
    { dt: 'Vehicles', dd: '4 options' },
    { dt: 'Quotation', dd: 'On request' },
    { dt: 'Round-trip saving', dd: '40-50%' },
    { dt: 'Return-leg fee', dd: 'None' },
  ];

  return (
    <>
      {(() => { const geo = getCityGeoMeta(city.name, state.slug, city.lat, city.lng); return (<><meta name="geo.region" content={geo['geo.region']} /><meta name="geo.placename" content={geo['geo.placename']} /><meta name="geo.position" content={geo['geo.position']} /><meta name="ICBM" content={geo['ICBM']} /></>); })()}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateCitySubServiceSchema(city.name, state.name, state.slug, city.slug, 'Single-Way Taxi Service', 'one-way', `One-way ride out of ${city.name}. You settle the outward leg only. Sedan, SUV and Tempo Traveller options with no return fare.`)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSpeakableSchema(`/${stateSlug}/${citySlug}/one-way/`, `One-Way Taxi from ${city.name}`)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFaqSchema(content.faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema([
        { name: 'Home', url: `${BUSINESS.domain}/` }, { name: state.name, url: `${BUSINESS.domain}/${state.slug}/` },
        { name: city.name, url: `${BUSINESS.domain}/${state.slug}/${city.slug}/` },
        { name: 'One-Way Taxi', url: `${BUSINESS.domain}/${stateSlug}/${citySlug}/one-way/` },
      ])) }} />

      {/* Hero */}
      <section className="relative text-white py-12 lg:py-16 overflow-hidden">
        <HeroBanner hideDots />
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <Breadcrumbs items={[{ name: state.name, href: `/${state.slug}` }, { name: city.name, href: `/${state.slug}/${city.slug}` }, { name: 'One-Way Taxi', href: `/${state.slug}/${city.slug}/one-way` }]} light />
          <span className="nk-eyebrow nk-eyebrow-light mt-4 mb-3">One-way travel</span>
          <h1 className="nk-display text-4xl md:text-5xl lg:text-6xl mb-4 max-w-3xl">
            One-way taxi from <span className="italic text-gradient-light">{city.name}</span>
          </h1>
          <p className="voice-summary text-white/70 max-w-2xl mb-6">
            A budget intercity ride leaving {city.name}. You are billed for the outward distance alone and the way back
            is free, which typically lands 40-50% under a round trip. Air-conditioned cars, screened chauffeurs and
            service at any hour.
          </p>
          <div className="flex flex-wrap gap-3 mb-6 nk-mono text-[10px] uppercase tracking-wider">
            <span className="flex items-center gap-1.5 border border-white/20 bg-white/5 px-3 py-1.5 rounded"><Car size={13} /> Sedan</span>
            <span className="flex items-center gap-1.5 border border-white/20 bg-white/5 px-3 py-1.5 rounded"><Car size={13} /> SUV</span>
            <span className="flex items-center gap-1.5 border border-[#f59e0b]/40 bg-[#f59e0b]/15 px-3 py-1.5 rounded text-[#fcd34d]"><Star size={13} /> 40-50% cheaper</span>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center gap-2 px-6 py-3.5 btn-primary text-sm uppercase tracking-wider">
              <Phone size={16} /> {BUSINESS.phoneDisplay}
            </a>
            <a href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(`Hello! I'd like a quotation for a one-way taxi from ${city.name}.`)}`} target="_blank" rel="noopener noreferrer" className="nk-mono inline-flex items-center gap-2 px-6 py-3.5 bg-[#1f8a54] hover:bg-[#177045] text-white font-bold rounded-lg text-sm uppercase tracking-wider">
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
              { icon: <CheckCircle size={13} />, text: 'No return fare' },
              { icon: <Shield size={13} />, text: 'Screened drivers' },
              { icon: <Clock size={13} />, text: 'Service 24×7' },
              { icon: <Star size={13} />, text: '4.8★ rider score' },
              { icon: <Car size={13} />, text: 'AC fleet' },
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
                  One-way hire from {city.name}, {state.name}
                </h2>
                <div className="nk-rule mb-5" />

                <div className="nk-ticket p-5 mb-6" style={{ borderTop: '3px solid #f59e0b' }}>
                  <h3 className="nk-mono text-[11px] uppercase tracking-wider text-[#881337] mb-4">
                    Quick facts — {city.name} one-way taxi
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
                    Perfect for pure drop rides, house shifting, airport drops into other cities or a calm one-direction journey.
                  </p>
                  <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/50 mt-1">
                    Round-the-clock help: <a href={`tel:${BUSINESS.phone}`} className="text-[#881337] font-bold">{BUSINESS.phone}</a>
                  </p>
                </div>

                <div className="space-y-4">
                  {content.aboutContent.map((para, i) => (
                    <p key={i} className="text-[#14202b]/75 leading-relaxed">{formatBoldText(para)}</p>
                  ))}
                </div>
              </div>

              {/* Comparison */}
              <div>
                <h3 className="nk-display text-xl text-[#101c24] mb-4">Outbound vs round trip from {city.name}</h3>
                <div className="overflow-x-auto nk-ticket">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-[#101c24] text-white">
                        <th className="px-4 py-3 text-left nk-mono text-[10px] uppercase tracking-wider font-semibold">Journey</th>
                        <th className="px-4 py-3 text-left nk-mono text-[10px] uppercase tracking-wider font-semibold">Billing</th>
                        <th className="px-4 py-3 text-left nk-mono text-[10px] uppercase tracking-wider font-semibold">Sedan</th>
                        <th className="px-4 py-3 text-left nk-mono text-[10px] uppercase tracking-wider font-semibold">SUV</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="bg-[#f4efe6]">
                        <td className="px-4 py-3 nk-mono font-semibold text-[#1f8a54] text-sm">Outbound</td>
                        <td className="px-4 py-3 text-[#14202b]/70 text-sm">outward distance only</td>
                        <td className="px-4 py-3 nk-mono text-sm text-[#1f8a54] font-bold">Available</td>
                        <td className="px-4 py-3 nk-mono text-sm text-[#1f8a54] font-bold">Available</td>
                      </tr>
                      <tr className="bg-white">
                        <td className="px-4 py-3 nk-mono font-semibold text-[#881337] text-sm">Round trip</td>
                        <td className="px-4 py-3 text-[#14202b]/70 text-sm">outward + return distance</td>
                        <td className="px-4 py-3 nk-mono text-sm text-[#881337] font-bold">Available</td>
                        <td className="px-4 py-3 nk-mono text-sm text-[#881337] font-bold">Available</td>
                      </tr>
                      <tr className="bg-[#fbf8f1]">
                        <td className="px-4 py-3 nk-mono font-bold text-[#881337] text-sm">Your saving</td>
                        <td className="px-4 py-3 text-[#14202b]/70 text-sm font-medium">about 50% lower</td>
                        <td className="px-4 py-3 nk-mono font-bold text-[#881337] text-sm">40-50%</td>
                        <td className="px-4 py-3 nk-mono font-bold text-[#881337] text-sm">40-50%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Vehicle table */}
              <div>
                <h3 className="nk-display text-xl text-[#101c24] mb-4">One-way options from {city.name}</h3>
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
                  Tolls and parking billed separately. No return fare applies. GST is included.
                </p>
              </div>

              {/* Why choose */}
              <div>
                <h3 className="nk-display text-xl text-[#101c24] mb-4">
                  Reasons to take a one-way taxi from {city.name}
                </h3>
                <ul className="grid sm:grid-cols-2 gap-2.5">
                  {[
                    'Bill covers only the outward distance; nothing for the empty return',
                    'The same distance typically costs 40-50% less than a round trip',
                    'Identical air-conditioned cars and screened chauffeurs as the return option',
                    'No peak-hour markup — one stable quotation every day',
                    'Operates day and night, including festivals and dawn departures',
                    'WhatsApp booking with a two-minute confirmation',
                    'Cancel without charge up to four hours before your ride',
                    `We collect you from home, office, ${city.railway || 'the railway station'} or ${city.airport || 'the airport'}`,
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
              <BookingForm defaultFrom={city.name} compact />
              <div className="nk-ticket p-4 text-center">
                <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/45 mb-1">One-way support</p>
                <a href={`tel:${BUSINESS.phone}`} className="nk-display text-xl text-[#101c24] hover:text-[#881337] transition-colors">{BUSINESS.phoneDisplay}</a>
              </div>
              <a href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(`Hello! I'd like a quotation for a one-way taxi from ${city.name}.`)}`} target="_blank" rel="noopener noreferrer" className="nk-mono block w-full p-4 bg-[#1f8a54] hover:bg-[#177045] text-white text-center rounded-lg font-bold text-xs uppercase tracking-wider transition-colors">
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
              Top one-way routes from <span className="text-gradient">{city.name}</span>
            </h2>
            <p className="text-[#14202b]/60 text-sm mb-6">You pay only the outward fare; nothing for the way back.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
              {routes.map((r) => (
                <Link key={r.slug} href={getRouteCanonicalHref(r.slug)} className="route-card group p-4">
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="nk-mono shrink-0 w-8 h-8 bg-[#101c24] text-white rounded grid place-items-center group-hover:bg-[#9f1239] transition-colors"><ArrowRight size={14} /></span>
                    <p className="nk-mono font-semibold text-[#101c24] text-sm group-hover:text-[#881337] transition-colors truncate">{r.fromName} → {r.toName}</p>
                  </div>
                  <div className="flex items-center justify-between nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/45 pl-[2.6rem]">
                    <span>{r.distance} km</span>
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
              { name: 'Outstation Ride', slug: 'outstation' as CityServiceType, hub: '/services/outstation' },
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
          <FAQSection faqs={content.faqs} title={`Common questions — one-way taxi from ${city.name}`} />
        </div>
      </section>

      {/* Popular Searches */}
      <section className="py-8 bg-white border-t border-[rgba(16,28,36,0.08)]">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="nk-mono text-[11px] uppercase tracking-wider text-[#14202b]/40 mb-3">Related searches</h3>
          <div className="flex flex-wrap gap-2">
            {content.popularSearches.slice(0, 24).map((kw, i) => (
              <a key={i} href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(`Hello! One-way taxi enquiry: ${kw}`)}`} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 bg-[#f4efe6] border border-[rgba(16,28,36,0.12)] rounded-full text-xs text-[#14202b]/60 hover:border-[#9f1239] hover:text-[#881337] transition-colors">{kw}</a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 lg:py-20 bg-[#0b1216]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="nk-eyebrow nk-eyebrow-light mb-4">Reserve today</span>
          <h2 className="nk-display text-3xl md:text-4xl text-white mb-3">
            One-way taxi from {city.name} — save 50%
          </h2>
          <p className="text-white/50 mb-8">Sedan · SUV · no return fare · any hour · quote on WhatsApp</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center justify-center gap-2 px-7 py-4 btn-primary text-sm uppercase tracking-wider">
              <Phone size={18} /> {BUSINESS.phoneDisplay}
            </a>
            <a href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(`Hello! I'd like a quotation for a one-way taxi from ${city.name}.`)}`} target="_blank" rel="noopener noreferrer" className="nk-mono inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#1f8a54] hover:bg-[#177045] text-white font-bold rounded-lg text-sm uppercase tracking-wider transition-colors">
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}