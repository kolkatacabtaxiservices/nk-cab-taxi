import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Phone, Car, CheckCircle, Shield, Star, Sparkles } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import HeroBanner from '@/components/HeroBanner';
import BookingForm from '@/components/BookingForm';
import FAQSection from '@/components/FAQSection';
import { BUSINESS, getAllCities, getCity, getState } from '@/lib/data';
import { generateFaqSchema, generateBreadcrumbSchema, getCityGeoMeta, generateCitySubServiceSchema, generateSpeakableSchema, formatMetaDescription, fitTitle, HERO_BANNER_IMAGES, INDEXABLE_ROBOTS } from '@/lib/seo';
import { isCityServiceIndexable, type CityServiceType } from '@/lib/seoIndexation';
import { generateWeddingCarServiceContent } from '@/lib/serviceContent';
import { formatBoldText } from '@/lib/textHelper';

export const dynamic = 'force-static';
export const dynamicParams = false;
export const revalidate = false;

export function generateStaticParams() {
  return getAllCities().map(city => ({ state: city.state, city: city.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ state: string; city: string }> }): Promise<Metadata> {
  const { state, city: citySlug } = await params;
  const city = getCity(state, citySlug);
  if (!city) return {};
  const canonicalUrl = `${BUSINESS.domain}/${state}/${citySlug}/wedding-car/`;
  return {
    title: fitTitle([
      `Wedding Car Rental in ${city.name} | Baraat | NK Cab`,
      `Wedding Car in ${city.name} | NK Cab`,
    ]),
    description: formatMetaDescription(
      `Decorated wedding car rental, cab & taxi in ${city.name} — Innova Crysta, Fortuner & luxury sedans for baraat, vidaai & guest shuttles. Call ${BUSINESS.phone}.`
    ),
    openGraph: { title: `Wedding Car Hire ${city.name} | ${BUSINESS.name}`, type: 'website', siteName: BUSINESS.name, url: canonicalUrl, locale: 'en_IN', images: [{ url: HERO_BANNER_IMAGES.wedding.url, width: HERO_BANNER_IMAGES.wedding.width, height: HERO_BANNER_IMAGES.wedding.height, alt: `Wedding car hire in ${city.name}` }] },
    twitter: { card: 'summary_large_image', title: `Wedding Car ${city.name} | ${BUSINESS.name}`, images: [HERO_BANNER_IMAGES.wedding.url] },
    alternates: { canonical: canonicalUrl },
    other: { thumbnail: HERO_BANNER_IMAGES.wedding.url },
    robots: isCityServiceIndexable(city, 'wedding-car') ? INDEXABLE_ROBOTS : { index: false, follow: true },
  };
}

export default async function WeddingCarPage({ params }: { params: Promise<{ state: string; city: string }> }) {
  const { state: stateSlug, city: citySlug } = await params;
  const state = getState(stateSlug);
  const city = getCity(stateSlug, citySlug);
  if (!state || !city) notFound();

  const content = generateWeddingCarServiceContent({ cityName: city.name, stateName: state.name, stateSlug: state.slug, citySlug: city.slug, landmarks: city.landmarks, airport: city.airport, railway: city.railway });

  const quickFacts = [
    { dt: 'Vehicles', dd: 'Sedan to luxury' },
    { dt: 'Quotation', dd: 'Custom' },
    { dt: 'Occasions', dd: 'Baraat / Vidaai' },
    { dt: 'Booking', dd: 'In advance' },
  ];

  const occasions = [
    { icon: '💐', title: 'Baraat car', desc: 'Decorated lead car with flowers, ribbons and garlands for the procession.' },
    { icon: '👰', title: "Bride's car", desc: 'A dedicated, elegantly decorated car for the bride and family.' },
    { icon: '🚪', title: 'Vidaai car', desc: 'A serene, often white-flower styled car for the emotional send-off.' },
    { icon: '🚌', title: 'Guest shuttles', desc: 'Ertiga, Innova and Tempo Traveller running between hotels and the venue.' },
  ];

  return (
    <>
      {(() => { const geo = getCityGeoMeta(city.name, state.slug, city.lat, city.lng); return (<><meta name="geo.region" content={geo['geo.region']} /><meta name="geo.placename" content={geo['geo.placename']} /><meta name="geo.position" content={geo['geo.position']} /><meta name="ICBM" content={geo['ICBM']} /></>); })()}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateCitySubServiceSchema(city.name, state.name, state.slug, city.slug, 'Wedding Car Service', 'wedding-car', `Decorated wedding cars in ${city.name} — baraat car, vidaai car and guest shuttles with professional chauffeurs and a coordinator for your big day.`)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSpeakableSchema(`/${stateSlug}/${citySlug}/wedding-car/`, `Wedding Car Hire in ${city.name}`, 'wedding')) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFaqSchema(content.faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema([{ name: 'Home', url: `${BUSINESS.domain}/` }, { name: state.name, url: `${BUSINESS.domain}/${state.slug}/` }, { name: city.name, url: `${BUSINESS.domain}/${state.slug}/${city.slug}/` }, { name: 'Wedding Car', url: `${BUSINESS.domain}/${stateSlug}/${citySlug}/wedding-car/` }])) }} />

      {/* Hero */}
      <section className="relative text-white py-12 lg:py-16 overflow-hidden">
        <HeroBanner hideDots variant="wedding" />
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <Breadcrumbs items={[{ name: state.name, href: `/${state.slug}` }, { name: city.name, href: `/${state.slug}/${city.slug}` }, { name: 'Wedding Car', href: `/${state.slug}/${city.slug}/wedding-car` }]} light />
          <span className="nk-eyebrow nk-eyebrow-light mt-4 mb-3">Wedding transport</span>
          <h1 className="nk-display text-4xl md:text-5xl lg:text-6xl mb-4 max-w-3xl">
            Wedding car in <span className="italic text-gradient-light">{city.name}</span>
          </h1>
          <p className="voice-summary text-white/70 max-w-2xl mb-6">
            Decorated vehicles and professional chauffeurs for your wedding day — baraat car, vidaai car and guest
            shuttles. A coordinator keeps every vehicle on time, and we agree the quotation with you before you book.
          </p>
          <div className="flex flex-wrap gap-3 mb-6 nk-mono text-[10px] uppercase tracking-wider">
            <span className="flex items-center gap-1.5 border border-white/20 bg-white/5 px-3 py-1.5 rounded"><Sparkles size={13} /> Floral decoration</span>
            <span className="flex items-center gap-1.5 border border-white/20 bg-white/5 px-3 py-1.5 rounded"><Shield size={13} /> Screened chauffeurs</span>
            <span className="flex items-center gap-1.5 border border-[#f59e0b]/40 bg-[#f59e0b]/15 px-3 py-1.5 rounded text-[#fcd34d]"><Star size={13} /> Premium fleet</span>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center gap-2 px-6 py-3.5 btn-primary text-sm uppercase tracking-wider">
              <Phone size={16} /> {BUSINESS.phoneDisplay}
            </a>
            <a href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(`Hello! I'd like a wedding car quotation in ${city.name}.`)}`} target="_blank" rel="noopener noreferrer" className="nk-mono inline-flex items-center gap-2 px-6 py-3.5 bg-[#1f8a54] hover:bg-[#177045] text-white font-bold rounded-lg text-sm uppercase tracking-wider">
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
              { icon: <Sparkles size={13} />, text: 'Fresh flower decoration' },
              { icon: <Shield size={13} />, text: 'Screened chauffeurs' },
              { icon: <CheckCircle size={13} />, text: 'Backup vehicles' },
              { icon: <Star size={13} />, text: 'Trial decoration' },
              { icon: <Car size={13} />, text: 'Guest fleet' },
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
                  Wedding transport tailored to your event in {city.name}
                </h2>
                <div className="nk-rule mb-5" />

                <div className="nk-ticket p-5 mb-6" style={{ borderTop: '3px solid #f59e0b' }}>
                  <h3 className="nk-mono text-[11px] uppercase tracking-wider text-[#881337] mb-4">
                    Quick facts — {city.name} wedding car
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
                    No fixed package or public price is displayed — submit your requirements for a personalised response.
                  </p>
                  <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/50 mt-1">
                    Wedding transport help: <a href={`tel:${BUSINESS.phone}`} className="text-[#881337] font-bold">{BUSINESS.phone}</a>
                  </p>
                </div>

                <div className="space-y-4">
                  {content.aboutContent.map((p, i) => (
                    <p key={i} className="text-[#14202b]/75 leading-relaxed">{formatBoldText(p)}</p>
                  ))}
                </div>
              </div>

              {/* Occasions */}
              <div>
                <h3 className="nk-display text-xl text-[#101c24] mb-4">What we cover for a wedding in {city.name}</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {occasions.map((o) => (
                    <div key={o.title} className="nk-ticket p-4">
                      <div className="text-2xl mb-2">{o.icon}</div>
                      <h4 className="nk-display text-base text-[#101c24] mb-1">{o.title}</h4>
                      <p className="text-[#14202b]/60 text-sm">{o.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Custom quote note */}
              <div>
                <h3 className="nk-display text-xl text-[#101c24] mb-3">How the quotation works</h3>
                <div className="nk-ticket p-5 space-y-3">
                  {[
                    'Share your function date, venue and the vehicles you need on WhatsApp or by phone',
                    'We suggest the right vehicle combination and decoration themes for each moment',
                    'You receive a detailed quotation with decoration options and the full schedule',
                    'A trial decoration is arranged for premium bookings so nothing is a surprise',
                    '50% advance confirms the booking; the balance is settled on the wedding day',
                    'A coordinator stays in touch with your family through every function',
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm text-[#14202b]/70">
                      <CheckCircle size={15} className="text-[#1f8a54] shrink-0 mt-0.5" /> {item}
                    </div>
                  ))}
                </div>
                <div className="nk-ticket p-4 mt-3 text-center">
                  <h4 className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/45 mb-1">Custom quotation model</h4>
                  <p className="text-[#14202b]/70 text-sm">No fixed package or public price is displayed. Submit your requirements for a personalised response.</p>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="lg:sticky lg:top-28 self-start space-y-4">
              <BookingForm defaultFrom={city.name} compact />
              <div className="nk-ticket p-4 text-center">
                <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/45 mb-1">Wedding transport support</p>
                <a href={`tel:${BUSINESS.phone}`} className="nk-display text-xl text-[#101c24] hover:text-[#881337] transition-colors">{BUSINESS.phoneDisplay}</a>
              </div>
              <a href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(`Hello! I'd like a wedding car quotation in ${city.name}.`)}`} target="_blank" rel="noopener noreferrer" className="nk-mono block w-full p-4 bg-[#1f8a54] hover:bg-[#177045] text-white text-center rounded-lg font-bold text-xs uppercase tracking-wider transition-colors">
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
              { name: 'Airport Pickup', slug: 'airport-transfer' as CityServiceType, hub: '/services/airport-transfer' },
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
          <FAQSection faqs={content.faqs} title={`Common questions — wedding car in ${city.name}`} />
        </div>
      </section>

      {/* Popular Searches */}
      <section className="py-8 bg-[#f4efe6] border-t border-[rgba(16,28,36,0.08)]">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="nk-mono text-[11px] uppercase tracking-wider text-[#14202b]/40 mb-3">Related searches</h3>
          <div className="flex flex-wrap gap-2">
            {content.popularSearches.map((kw, i) => (
              <a key={i} href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(`Hello! Wedding car enquiry: ${kw}`)}`} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 bg-white border border-[rgba(16,28,36,0.12)] rounded-full text-xs text-[#14202b]/60 hover:border-[#9f1239] hover:text-[#881337] transition-colors">{kw}</a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 lg:py-20 bg-[#0b1216]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="nk-eyebrow nk-eyebrow-light mb-4">Reserve today</span>
          <h2 className="nk-display text-3xl md:text-4xl text-white mb-3">
            Wedding car in {city.name}
          </h2>
          <p className="text-white/50 mb-8">Decorated fleet · professional chauffeurs · coordinator on the day</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center justify-center gap-2 px-7 py-4 btn-primary text-sm uppercase tracking-wider">
              <Phone size={18} /> {BUSINESS.phoneDisplay}
            </a>
            <a href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(`Hello! I'd like a wedding car quotation in ${city.name}.`)}`} target="_blank" rel="noopener noreferrer" className="nk-mono inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#1f8a54] hover:bg-[#177045] text-white font-bold rounded-lg text-sm uppercase tracking-wider transition-colors">
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}