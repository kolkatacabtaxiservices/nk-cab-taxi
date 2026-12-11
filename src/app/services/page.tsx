import { Metadata } from 'next';
import Link from 'next/link';
import { MapPin, Route, ArrowRight, Repeat, Plane, Heart, Building, Phone } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import HeroBanner from '@/components/HeroBanner';
import QuickAnswerBox from '@/components/QuickAnswerBox';
import FAQSection from '@/components/FAQSection';
import LlmDecisionBlock from '@/components/LlmDecisionBlock';
import GoogleMapEmbed from '@/components/GoogleMapEmbed';
import { BUSINESS, getAllCities } from '@/lib/data';
import { isCityServiceIndexable, type CityServiceType } from '@/lib/seoIndexation';
import { generateFaqSchema, generateBreadcrumbSchema, generateSpeakableSchema, generateOfferCatalogSchema, generateOperationsDatasetSchema, formatMetaDescription, HERO_BANNER_IMAGES } from '@/lib/seo';

export const dynamic = 'force-static';
export const revalidate = false;
export const metadata: Metadata = {
  title: { absolute: `Cab & Taxi Services in Kolkata | Local & Outstation | NK Cab` },
  description: formatMetaDescription(`Book local hourly taxis, outstation cabs, one-way drops, airport transfers, wedding cars & corporate fleets with ${BUSINESS.name} 24/7. Call ${BUSINESS.phone}.`),
  openGraph: {
    title: `Taxi & Cab Services in Kolkata | ${BUSINESS.name}`,
    description: `Full range of cab services — local, outstation, airport, wedding & corporate 24/7. Call ${BUSINESS.phone}.`,
    type: 'website',
    siteName: BUSINESS.name,
    url: `${BUSINESS.domain}/services/`,
    locale: 'en_IN',
    images: [{ url: HERO_BANNER_IMAGES.default.url, width: HERO_BANNER_IMAGES.default.width, height: HERO_BANNER_IMAGES.default.height, alt: `Cab Services by ${BUSINESS.name}` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Our Services | ${BUSINESS.name}`,
    description: `Every cab service — local, outstation, airport, wedding. Get a quote on WhatsApp: ${BUSINESS.phone}`,
    images: [HERO_BANNER_IMAGES.default.url],
  },
  alternates: { canonical: `${BUSINESS.domain}/services/` },
  other: { thumbnail: HERO_BANNER_IMAGES.default.url },
};

const serviceCards = [
  { name: 'Local Taxi', slug: 'local-taxi', icon: MapPin, desc: 'Hourly cab hire for trips around the city — shopping, hospitals, sightseeing and meetings. AC sedan or SUV with chauffeur.', features: ['Flexible hourly plans', 'AC sedans & SUVs', 'Verified chauffeurs', 'Open round the clock'] },
  { name: 'Outstation Cab', slug: 'outstation', icon: Route, desc: 'AC cab for intercity, long-distance journeys. One-way or round trip choices across 80+ cities.', features: ['One-way & round trips', 'Over 80 cities', 'Driver stay included', 'Get a quote on WhatsApp'] },
  { name: 'One-Way Taxi', slug: 'one-way', icon: ArrowRight, desc: 'Pay for a single direction only — no return fare. A convenient way to move between cities.', features: ['Zero return fare', 'Point to point', 'Every route covered', 'Best fare on request'] },
  { name: 'Round Trip', slug: 'round-trip', icon: Repeat, desc: 'A full round journey with driver stay for multi-day tours, pilgrimages and holidays.', features: ['Driver remains with you', 'Multi-day trips', 'Flexible itinerary', 'Quote on request'] },
  { name: 'Airport Transfer', slug: 'airport-transfer', icon: Plane, desc: 'Airport pickup and drop with live flight tracking. CCU, Ranchi and Bhubaneswar airports.', features: ['Live flight tracking', 'Transparent quotes', 'Arrivals meet & greet', 'Early & late flights'] },
  { name: 'Wedding Car Rental', slug: 'wedding-car-rental', icon: Heart, desc: 'Decorated cars for baraat, vidaai and receptions — Innova Crysta, Fortuner and luxury sedans.', features: ['Flower decor', 'Red carpet welcome', 'Multi-car fleet', 'Uniformed chauffeur'] },
  { name: 'Corporate Car Rental', slug: 'corporate-car-rental', icon: Building, desc: 'Dedicated cars for staff transport, client visits and business trips, with GST invoices on every booking.', features: ['Monthly agreements', 'Competitive rates', 'GST billing', 'Exclusive cars'] },
];

const HUB_CITY_SERVICES = [
  { slug: 'local', serviceHub: 'local-taxi', name: 'Local Taxi', icon: MapPin },
  { slug: 'outstation', serviceHub: 'outstation', name: 'Outstation Cab', icon: Route },
  { slug: 'one-way', serviceHub: 'one-way', name: 'One-Way Taxi', icon: ArrowRight },
  { slug: 'round-trip', serviceHub: 'round-trip', name: 'Round Trip', icon: Repeat },
  { slug: 'airport-transfer', serviceHub: 'airport-transfer', name: 'Airport Transfer', icon: Plane },
  { slug: 'wedding-car', serviceHub: 'wedding-car-rental', name: 'Wedding Car', icon: Heart },
  { slug: 'corporate-car-rental', serviceHub: 'corporate-car-rental', name: 'Corporate Car', icon: Building },
];

function HubCitiesSection() {
  const allCities = getAllCities();
  const hubCities = allCities.filter(c => c.type === 'hub');
  if (hubCities.length === 0) return null;

  return (
    <section className="py-16 lg:py-20 bg-[#f4efe6] border-t border-[rgba(16,28,36,0.12)]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="max-w-2xl mb-8">
          <span className="nk-eyebrow mb-3">City-wise booking</span>
          <h2 className="nk-display text-2xl md:text-3xl text-[#101c24]">City-wise cab services — <span className="text-gradient">book online</span></h2>
          <p className="text-[#14202b]/60 text-sm mt-2">Pick your city to view local, outstation, airport and all other services.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {hubCities.map((city) => (
            <div key={city.slug} className="nk-ticket p-5">
              <div className="flex items-center gap-3 mb-4">
                <span className="nk-mono w-10 h-10 bg-[#101c24] text-white rounded grid place-items-center"><MapPin size={18} /></span>
                <div>
                  <h3 className="nk-display text-lg text-[#101c24]">{city.name}</h3>
                  <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/45">{city.stateName}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {HUB_CITY_SERVICES.map(svc => {
                  const href = svc.slug === 'corporate-car-rental'
                    ? '/services/corporate-car-rental/'
                    : isCityServiceIndexable(city, svc.slug as CityServiceType)
                      ? `/${city.state}/${city.slug}/${svc.slug}/`
                      : `/services/${svc.serviceHub}/`;
                  return (
                  <Link
                    key={svc.slug}
                    href={href}
                    className="flex items-center gap-2 px-3 py-2 bg-[#f4efe6] rounded border border-[rgba(16,28,36,0.1)] hover:border-[#9f1239]/40 hover:bg-white transition-all text-xs text-[#14202b]/70 hover:text-[#881337]"
                  >
                    <svc.icon size={12} />
                    <span className="truncate">{svc.name}</span>
                  </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ServicesPage() {
  const faqs = [
    { question: `Which cab services does ${BUSINESS.name} provide?`, answer: `Seven cab service types are available: Local Taxi (hourly hire), Outstation Cab (intercity), One-Way Taxi (single-direction), Round Trip, Airport Transfer, Wedding Car Rental (decorated) and Corporate Car Rental. Every service runs round the clock across West Bengal, Jharkhand, Odisha, Bihar and Uttar Pradesh.` },
    { question: 'Which cab option is the most affordable?', answer: `A one-way cab is usually the most economical choice for intercity travel because you pay strictly for the forward leg with zero return fare. Within Kolkata, hourly packages starting from 4 hours / 40 km keep multi-stop trips predictable. Call or WhatsApp ${BUSINESS.phone} for an upfront quotation.` },
    { question: 'Are AC cabs available across all services?', answer: 'Yes — the whole fleet is air-conditioned, clean and sanitised. Sedan (Swift Dzire, Honda Amaze), SUV (Ertiga, Innova), Innova Crysta, Tempo Traveller and luxury cars are all available for every service type.' },
    { question: `How do I reserve a cab with ${BUSINESS.name}?`, answer: `Ring ${BUSINESS.phone}, message us on WhatsApp, or complete the booking form on this site. You get an immediate confirmation along with the driver name and contact. No app download is needed.` },
    { question: 'Do fares surge during festival seasons?', answer: `No — unlike Ola and Uber, ${BUSINESS.name} follows consistent, competitive rates with no surge pricing, even during Durga Puja, Diwali, Christmas, New Year or any busy period.` },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSpeakableSchema('/services/', 'Cab & Taxi Services in Kolkata')) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateOfferCatalogSchema()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateOperationsDatasetSchema()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFaqSchema(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema([
        { name: 'Home', url: `${BUSINESS.domain}/` },
        { name: 'Services', url: `${BUSINESS.domain}/services/` },
      ])) }} />

      {/* Hero */}
      <section className="relative text-white py-14 lg:py-20 overflow-hidden">
        <HeroBanner hideDots />
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <Breadcrumbs items={[{ name: 'Our Services', href: '/services' }]} light />
          <span className="nk-eyebrow nk-eyebrow-light mt-4 mb-3">Our services</span>
          <h1 className="nk-display text-4xl md:text-5xl lg:text-6xl mb-4 max-w-3xl">
            Taxi &amp; cab <span className="italic text-gradient-light">services</span> in Kolkata
          </h1>
          <p className="voice-summary text-white/70 text-lg max-w-2xl mb-7">
            End-to-end taxi and cab solutions for every journey — local, outstation, airport, wedding and corporate. No surge, available around the clock in 80+ cities.
          </p>
          <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center gap-2 px-6 py-3.5 btn-primary text-sm uppercase tracking-wider">
            <Phone size={16} /> Get a quote: {BUSINESS.phoneDisplay}
          </a>
        </div>
      </section>

      {/* Services grid */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-10">
            <QuickAnswerBox
              voiceQuery='Say: "What cab services does NK Cab offer in Kolkata?"'
              question="Which cab services does NK Cab & Taxi offer across Kolkata and East India?"
              answer={`NK Cab & Taxi operates 7 core services 24/7 across 119 cities in 5 states: One-Way Drop Cabs, Outstation Intercity Cabs, CCU Airport Transfers with live flight tracking, Local Hourly Taxis (4hr–12hr), Multi-Day Round-Trip Tours, Wedding Car Rentals, and Corporate GST Fleets.`}
              facts={[
                { label: 'Service Types', value: '7 Core Lines' },
                { label: 'Coverage', value: '5 States · 119 Cities' },
                { label: 'Confirmation', value: 'Under 2 Min' },
                { label: 'Surge Multiplier', value: 'Zero' },
              ]}
            />
          </div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
            <div className="max-w-2xl">
              <span className="nk-eyebrow mb-3">Select your service</span>
              <h2 className="nk-display text-2xl md:text-4xl text-[#101c24]">Cab services in Kolkata</h2>
            </div>
            <p className="text-[#14202b]/60 max-w-sm md:text-right text-sm">Seven services, one operator — choose the ride that fits your trip.</p>
          </div>
          <div className="nk-rule mb-10" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {serviceCards.map((service, idx) => {
              const Icon = service.icon;
              return (
                <Link key={service.slug} href={`/services/${service.slug}`}
                  className="nk-ticket group p-6 flex flex-col hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_rgba(16,28,36,0.12)] transition-all">
                  <div className="flex items-start justify-between mb-4">
                    <span className="w-12 h-12 bg-[#101c24] text-white rounded grid place-items-center group-hover:bg-[#9f1239] transition-colors"><Icon size={22} /></span>
                    <span className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/35">{String(idx + 1).padStart(2, '0')}</span>
                  </div>
                  <h3 className="nk-display text-xl text-[#101c24] mb-1 group-hover:text-[#881337] transition-colors">{service.name}</h3>
                  <p className="text-[#14202b]/55 text-sm mb-4 flex-1 leading-relaxed">{service.desc}</p>
                  <ul className="space-y-1.5 mb-4">
                    {service.features.map((f, i) => (
                      <li key={i} className="flex items-center gap-2 nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/55">
                        <span className="w-1.5 h-1.5 bg-[#1f8a54] shrink-0" /> {f}
                      </li>
                    ))}
                  </ul>
                  <span className="nk-mono inline-flex items-center gap-1.5 text-[#881337] text-[11px] uppercase tracking-wider font-bold pt-3 border-t border-dashed border-[rgba(16,28,36,0.18)] group-hover:gap-2.5 transition-all">
                    View details <ArrowRight size={13} />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick service guide */}
      <section className="py-16 lg:py-20 bg-[#f4efe6]">
        <div className="max-w-5xl mx-auto px-4">
          <div className="max-w-2xl mb-8">
            <span className="nk-eyebrow mb-3">Quick guide</span>
            <h2 className="nk-display text-2xl md:text-3xl text-[#101c24]">Service <span className="text-gradient">guide</span></h2>
          </div>
          <div className="border border-[rgba(16,28,36,0.14)] rounded-lg overflow-x-auto bg-white">
            <table className="w-full min-w-[480px] border-collapse">
              <thead>
                <tr className="bg-[#101c24] text-white">
                  <th className="nk-mono px-4 py-3 text-left text-[10px] uppercase tracking-wider">Service type</th>
                  <th className="nk-mono px-4 py-3 text-center text-[10px] uppercase tracking-wider">Sedan</th>
                  <th className="nk-mono px-4 py-3 text-center text-[10px] uppercase tracking-wider">SUV</th>
                  <th className="nk-mono px-4 py-3 text-center text-[10px] uppercase tracking-wider">Tempo</th>
                </tr>
              </thead>
              <tbody>
                {['Local (Hourly)', 'Outstation', 'One-Way', 'Airport Transfer', 'Wedding Cars'].map((s, i) => (
                  <tr key={i} className="border-t border-[rgba(16,28,36,0.08)]">
                    <td className="px-4 py-3 font-semibold text-sm text-[#101c24]">{s}</td>
                    <td className="px-4 py-3 text-center nk-mono text-xs text-[#881337] font-bold uppercase tracking-wider">Get quote</td>
                    <td className="px-4 py-3 text-center nk-mono text-xs text-[#881337] font-bold uppercase tracking-wider">Get quote</td>
                    <td className="px-4 py-3 text-center nk-mono text-xs text-[#881337] font-bold uppercase tracking-wider">Get quote</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/45 mt-3">* Toll, parking and state permit billed as applicable. WhatsApp for the best fare.</p>
        </div>
      </section>

      <HubCitiesSection />

      <LlmDecisionBlock bgClass="bg-[#fbf8f1]" />

      {/* FAQ */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <FAQSection faqs={faqs} title="Our cab services — FAQ" />
        </div>
      </section>

      <GoogleMapEmbed />

      {/* CTA */}
      <section className="py-16 lg:py-24 bg-[#0b1216]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="nk-eyebrow nk-eyebrow-light mb-4">Need a cab?</span>
          <h2 className="nk-display text-3xl md:text-5xl text-white mb-4">Get a quote <span className="italic text-gradient-light">today</span></h2>
          <p className="text-white/50 mb-8 max-w-lg mx-auto">Round-the-clock service in 80+ cities, competitive rates and AC cabs driven by verified chauffeurs.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center justify-center gap-2 px-7 py-4 btn-primary text-sm uppercase tracking-wider">
              <Phone size={18} /> {BUSINESS.phoneDisplay}
            </a>
            <a href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent('Hi! I would like to get a cab quote.')}`} className="nk-mono inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#1f8a54] hover:bg-[#177045] text-white font-bold rounded-lg text-sm uppercase tracking-wider transition-colors">
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}