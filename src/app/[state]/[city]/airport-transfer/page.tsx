import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Phone, Clock, CheckCircle, Shield, Star, Plane } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import HeroBanner from '@/components/HeroBanner';
import BookingForm from '@/components/BookingForm';
import FAQSection from '@/components/FAQSection';
import GeoCitationBlock from '@/components/GeoCitationBlock';
import { getState, getCity, getAllCities, getVehicles, BUSINESS } from '@/lib/data';
import { generateFaqSchema, generateBreadcrumbSchema, getCityGeoMeta, generateCitySubServiceSchema, generateSpeakableSchema, formatMetaDescription, fitTitle, HERO_BANNER_IMAGES, INDEXABLE_ROBOTS } from '@/lib/seo';
import { isCityServiceIndexable, type CityServiceType } from '@/lib/seoIndexation';
import { generateAirportServiceContent } from '@/lib/serviceContent';
import { formatBoldText } from '@/lib/textHelper';

// Pre-render ALL city pages at build time — eliminates SSR CPU limit errors on CF Free Tier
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
  const airportName = city.airport || `${city.name} Airport`;
  const canonicalUrl = `${BUSINESS.domain}/${stateSlug}/${citySlug}/airport-transfer/`;
  return {
    title: fitTitle([
      `Airport Taxi in ${city.name} | ${airportName} 24/7 | NK Cab`,
      `Airport Cab in ${city.name} | Pickup & Drop | NK Cab`,
      `${city.name} Airport Taxi 24/7 | NK Cab`,
    ]),
    description: formatMetaDescription(
      `Airport cab in ${city.name} for ${airportName} pickups and drops. AC Sedan, SUV & Tempo Traveller with flight tracking 24/7. Call ${BUSINESS.phone}.`
    ),
    openGraph: { title: `Airport Taxi ${city.name} | ${BUSINESS.name}`, type: 'website', siteName: BUSINESS.name, url: canonicalUrl, locale: 'en_IN', images: [{ url: HERO_BANNER_IMAGES.airport.url, width: HERO_BANNER_IMAGES.airport.width, height: HERO_BANNER_IMAGES.airport.height, alt: `Airport taxi in ${city.name}` }] },
    twitter: { card: 'summary_large_image', title: `Airport Cab ${city.name} | ${BUSINESS.name}`, images: [HERO_BANNER_IMAGES.airport.url] },
    alternates: { canonical: canonicalUrl },
    other: { thumbnail: HERO_BANNER_IMAGES.airport.url },
    robots: isCityServiceIndexable(city, 'airport-transfer') ? INDEXABLE_ROBOTS : { index: false, follow: true },
  };
}

export default async function AirportTransferPage({ params }: { params: Promise<{ state: string; city: string }> }) {
  const { state: stateSlug, city: citySlug } = await params;
  const state = getState(stateSlug); const city = getCity(stateSlug, citySlug);
  if (!state || !city) notFound();
  const vehicles = getVehicles();
  const airportName = city.airport || `${city.name} Airport`;
  const content = generateAirportServiceContent({ cityName: city.name, stateName: state.name, stateSlug: state.slug, citySlug: city.slug, landmarks: city.landmarks, airport: city.airport, railway: city.railway });

  const quickFacts = [
    { dt: 'Vehicles', dd: '4 options' },
    { dt: 'Quotation', dd: 'On request' },
    { dt: 'Delay waiting', dd: 'Free' },
    { dt: 'Tolls & parking', dd: 'In quote' },
  ];

  return (
    <>
      {(() => { const geo = getCityGeoMeta(city.name, state.slug, city.lat, city.lng); return (<><meta name="geo.region" content={geo['geo.region']} /><meta name="geo.placename" content={geo['geo.placename']} /><meta name="geo.position" content={geo['geo.position']} /><meta name="ICBM" content={geo['ICBM']} /></>); })()}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateCitySubServiceSchema(city.name, state.name, state.slug, city.slug, 'Airport Taxi Service', 'airport-transfer', `Reliable airport transfer service to and from ${airportName}, ${city.name} with live flight tracking, terminal reception and round-the-clock operation.`)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSpeakableSchema(`/${stateSlug}/${citySlug}/airport-transfer/`, `Airport Taxi in ${city.name}`, 'airport')) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFaqSchema(content.faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema([{ name: 'Home', url: `${BUSINESS.domain}/` }, { name: state.name, url: `${BUSINESS.domain}/${state.slug}/` }, { name: city.name, url: `${BUSINESS.domain}/${state.slug}/${city.slug}/` }, { name: 'Airport Taxi', url: `${BUSINESS.domain}/${stateSlug}/${citySlug}/airport-transfer/` }])) }} />

      {/* Hero */}
      <section className="relative text-white py-12 lg:py-16 overflow-hidden">
        <HeroBanner hideDots variant="airport" />
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <Breadcrumbs items={[{ name: state.name, href: `/${state.slug}` }, { name: city.name, href: `/${state.slug}/${city.slug}` }, { name: 'Airport Taxi', href: `/${state.slug}/${city.slug}/airport-transfer` }]} light />
          <span className="nk-eyebrow nk-eyebrow-light mt-4 mb-3">Airport transfers</span>
          <h1 className="nk-display text-4xl md:text-5xl lg:text-6xl mb-4 max-w-3xl">
            Airport taxi in <span className="italic text-gradient-light">{city.name}</span>
          </h1>
          <p className="voice-summary text-white/70 max-w-2xl mb-6">
            Rides to and from {airportName} with live flight tracking, a name-board welcome at the terminal and help
            with luggage. One agreed price, never a surge, at any hour.
          </p>
          <div className="flex flex-wrap gap-3 mb-6 nk-mono text-[10px] uppercase tracking-wider">
            <span className="flex items-center gap-1.5 border border-white/20 bg-white/5 px-3 py-1.5 rounded"><Plane size={13} /> Flight tracking</span>
            <span className="flex items-center gap-1.5 border border-white/20 bg-white/5 px-3 py-1.5 rounded"><Shield size={13} /> Meet &amp; greet</span>
            <span className="flex items-center gap-1.5 border border-[#f59e0b]/40 bg-[#f59e0b]/15 px-3 py-1.5 rounded text-[#fcd34d]"><Star size={13} /> 4.8★ rider score</span>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center gap-2 px-6 py-3.5 btn-primary text-sm uppercase tracking-wider">
              <Phone size={16} /> {BUSINESS.phoneDisplay}
            </a>
            <a href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(`Hello! I'd like an airport taxi quotation in ${city.name}.`)}`} target="_blank" rel="noopener noreferrer" className="nk-mono inline-flex items-center gap-2 px-6 py-3.5 bg-[#1f8a54] hover:bg-[#177045] text-white font-bold rounded-lg text-sm uppercase tracking-wider">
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
              { icon: <Plane size={13} />, text: 'Live flight updates' },
              { icon: <Shield size={13} />, text: 'Meet & greet' },
              { icon: <Clock size={13} />, text: 'Service 24×7' },
              { icon: <Star size={13} />, text: 'Agreed price' },
              { icon: <CheckCircle size={13} />, text: 'No surge' },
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
                  Airport transfer in {city.name} — {airportName}
                </h2>
                <div className="nk-rule mb-5" />

                <div className="nk-ticket p-5 mb-6" style={{ borderTop: '3px solid #f59e0b' }}>
                  <h3 className="nk-mono text-[11px] uppercase tracking-wider text-[#881337] mb-4">
                    Quick facts — {city.name} airport cab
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
                    Direct rides to and from {airportName} with live flight monitoring and a terminal welcome.
                  </p>
                  <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/50 mt-1">
                    Always-on support: <a href={`tel:${BUSINESS.phone}`} className="text-[#881337] font-bold">{BUSINESS.phone}</a>
                  </p>
                </div>

                <div className="space-y-4">
                  {content.aboutContent.map((p, i) => (
                    <p key={i} className="text-[#14202b]/75 leading-relaxed">{formatBoldText(p)}</p>
                  ))}
                </div>
              </div>

              {/* Vehicle table */}
              <div>
                <h3 className="nk-display text-xl text-[#101c24] mb-4">Airport taxi options in {city.name}</h3>
                <div className="overflow-x-auto nk-ticket">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-[#101c24] text-white">
                        <th className="px-4 py-3 text-left nk-mono text-[10px] uppercase tracking-wider font-semibold">Vehicle</th>
                        <th className="px-4 py-3 text-left nk-mono text-[10px] uppercase tracking-wider font-semibold">Seats</th>
                        <th className="px-4 py-3 text-right nk-mono text-[10px] uppercase tracking-wider font-semibold">Quotation</th>
                      </tr>
                    </thead>
                    <tbody>
                      {vehicles.slice(0, 4).map((v, i) => (
                        <tr key={v.id} className={i % 2 === 0 ? 'bg-white' : 'bg-[#fbf8f1]'}>
                          <td className="px-4 py-3 nk-display text-base text-[#101c24] whitespace-nowrap">{v.name}</td>
                          <td className="px-4 py-3 text-[#14202b]/65 text-sm whitespace-nowrap">{v.capacity} pax</td>
                          <td className="px-4 py-3 text-right nk-mono text-[10px] uppercase tracking-wider text-[#881337] font-bold whitespace-nowrap">Quote</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/40 mt-3">
                  One agreed price within the airport zone. Tolls and parking are built into your quotation.
                </p>

                <GeoCitationBlock
                  title={`${city.name} airport transfer citation record`}
                  sourcePath={`/${stateSlug}/${citySlug}/airport-transfer/`}
                  stats={[
                    { label: 'Flight Tracking', value: 'Live Status' },
                    { label: 'Delay Waiting', value: '45 Min Free' },
                    { label: 'Service Hours', value: '24/7 Dispatch' },
                    { label: 'Surge Pricing', value: 'Zero' },
                  ]}
                  methodology={`Airport transfer procedures for ${airportName} (${city.name}, ${state.name}) follow verified arrival-gate pickup protocols, real-time flight tracking, and upfront fixed-zone quotations without rain or late-night surge multipliers.`}
                />
              </div>

              {/* Features */}
              <div>
                <h3 className="nk-display text-xl text-[#101c24] mb-4">Airport taxi features in {city.name}</h3>
                <ul className="grid sm:grid-cols-2 gap-2.5">
                  {[
                    'Live flight monitoring; we reschedule if your flight runs late',
                    'A name board greeting at the arrivals gate',
                    'Up to 45 minutes of free waiting when flights are delayed',
                    'The chauffeur lends a hand with your baggage',
                    'One agreed price — no meter, no peak fees, nothing hidden',
                    'Open at all hours, even 3 AM arrivals',
                    'Air-conditioned cars, GPS monitored and cleaned between trips',
                    'Business airport plans with GST invoices',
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
              <BookingForm defaultFrom={city.name} defaultTripType="airport" compact />
              <div className="nk-ticket p-4 text-center">
                <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/45 mb-1">Airport support</p>
                <a href={`tel:${BUSINESS.phone}`} className="nk-display text-xl text-[#101c24] hover:text-[#881337] transition-colors">{BUSINESS.phoneDisplay}</a>
              </div>
              <a href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(`Hello! I'd like an airport taxi quotation in ${city.name}.`)}`} target="_blank" rel="noopener noreferrer" className="nk-mono block w-full p-4 bg-[#1f8a54] hover:bg-[#177045] text-white text-center rounded-lg font-bold text-xs uppercase tracking-wider transition-colors">
                Reserve via WhatsApp
              </a>
            </aside>
          </div>
        </div>
      </section>

      {/* Other Services */}
      <section className="py-12 lg:py-16 bg-[#f4efe6]">
        <div className="max-w-7xl mx-auto px-4">
          <span className="nk-eyebrow mb-3">More options</span>
          <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-6">
            Other services in <span className="text-gradient">{city.name}</span>
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {[
              { name: 'City Taxi', slug: 'local' as CityServiceType, hub: '/services/local-taxi' },
              { name: 'Outstation Ride', slug: 'outstation' as CityServiceType, hub: '/services/outstation' },
              { name: 'One-Way Hire', slug: 'one-way' as CityServiceType, hub: '/services/one-way' },
              { name: 'Return Tour', slug: 'round-trip' as CityServiceType, hub: '/services/round-trip' },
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
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <FAQSection faqs={content.faqs} title={`Common questions — airport taxi in ${city.name}`} />
        </div>
      </section>

      {/* Popular Searches */}
      <section className="py-8 bg-[#f4efe6] border-t border-[rgba(16,28,36,0.08)]">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="nk-mono text-[11px] uppercase tracking-wider text-[#14202b]/40 mb-3">Related searches</h3>
          <div className="flex flex-wrap gap-2">
            {content.popularSearches.slice(0, 24).map((kw, i) => (
              <a key={i} href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(`Hello! Airport taxi enquiry: ${kw}`)}`} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 bg-white border border-[rgba(16,28,36,0.12)] rounded-full text-xs text-[#14202b]/60 hover:border-[#9f1239] hover:text-[#881337] transition-colors">{kw}</a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 lg:py-20 bg-[#0b1216]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="nk-eyebrow nk-eyebrow-light mb-4">Reserve today</span>
          <h2 className="nk-display text-3xl md:text-4xl text-white mb-3">
            Airport taxi in {city.name}
          </h2>
          <p className="text-white/50 mb-8">Live tracking · terminal welcome · any hour · quote on WhatsApp</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center justify-center gap-2 px-7 py-4 btn-primary text-sm uppercase tracking-wider">
              <Phone size={18} /> {BUSINESS.phoneDisplay}
            </a>
            <a href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(`Hello! I'd like an airport taxi in ${city.name}.`)}`} target="_blank" rel="noopener noreferrer" className="nk-mono inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#1f8a54] hover:bg-[#177045] text-white font-bold rounded-lg text-sm uppercase tracking-wider transition-colors">
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}