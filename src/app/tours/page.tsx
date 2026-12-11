import type { Metadata } from 'next';
import Link from 'next/link';
import { MapPin, Clock, ArrowRight, Route, Phone } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import HeroBanner from '@/components/HeroBanner';
import QuickAnswerBox from '@/components/QuickAnswerBox';
import FAQSection from '@/components/FAQSection';
import LlmDecisionBlock from '@/components/LlmDecisionBlock';
import { BUSINESS, getTours } from '@/lib/data';
import { generateBreadcrumbSchema, generateFaqSchema, generateSpeakableSchema, generateToursItemListSchema, generateWebPageSchema, HERO_BANNER_IMAGES } from '@/lib/seo';

export const dynamic = 'force-static';
export const revalidate = false;

export const metadata: Metadata = {
  title: { absolute: 'East India Cab Tours & Sightseeing | NK Cab' },
  description: `Explore Darjeeling, Puri, Konark, Sundarbans & Varanasi with chauffeur-driven AC cabs from Kolkata. Transparent multi-day quotes. Call ${BUSINESS.phone}.`,
  openGraph: {
    title: `East India Cab Tours | ${BUSINESS.name}`,
    description: `Curated AC cab tour packages across West Bengal, Odisha, Jharkhand & Uttar Pradesh. Call ${BUSINESS.phone}.`,
    type: 'website',
    siteName: BUSINESS.name,
    url: `${BUSINESS.domain}/tours/`,
    locale: 'en_IN',
    images: [{ url: HERO_BANNER_IMAGES.default.url, width: HERO_BANNER_IMAGES.default.width, height: HERO_BANNER_IMAGES.default.height, alt: `East India Cab Tours — ${BUSINESS.name}` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `East India Cab Tours | ${BUSINESS.name}`,
    description: `Multi-day AC cab tours for Darjeeling, Puri, Sundarbans & Varanasi. Call ${BUSINESS.phone}.`,
    images: [HERO_BANNER_IMAGES.default.url],
  },
  alternates: { canonical: `${BUSINESS.domain}/tours/` },
  other: { thumbnail: HERO_BANNER_IMAGES.default.url },
};

export default function ToursPage() {
  const tours = getTours();
  const tourFaqs = [
    { question: 'What is included in an East India cab tour package?', answer: `Your tour package quote covers an air-conditioned private vehicle (Sedan, Ertiga, Innova Crysta, or Tempo Traveller), fuel for the itinerary, and an experienced chauffeur throughout the trip. Tolls, parking, and state permits are shared upfront.` },
    { question: 'Can I customise the days or pickup city for a tour?', answer: `Yes. Every tour can start from Kolkata, CCU Airport, Howrah Station, Siliguri, Ranchi, or Bhubaneswar and can be extended or shortened to match your flight and hotel dates. Call ${BUSINESS.phone}.` },
    { question: 'Does the same cab and driver stay with us during sightseeing?', answer: 'Yes. The same chauffeur and private car remain dedicated to your family for the full round trip from pickup until safe drop-off back home or at the airport.' },
    { question: 'How do I book an East India cab tour with NK Cab & Taxi?', answer: `Call or WhatsApp ${BUSINESS.phone} with your preferred tour, group size, and travel dates to receive a transparent custom itinerary quotation within minutes.` },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFaqSchema(tourFaqs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSpeakableSchema('/tours/', 'East India Cab Tours & Sightseeing Packages')) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateToursItemListSchema(tours)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateWebPageSchema(
              'East India Cab Tours & Sightseeing Packages',
              `Curated multi-day AC cab tour packages across West Bengal, Odisha, Jharkhand & Uttar Pradesh with ${BUSINESS.name}.`,
              `${BUSINESS.domain}/tours/`,
              'CollectionPage',
            )
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateBreadcrumbSchema([
              { name: 'Home', url: `${BUSINESS.domain}/` },
              { name: 'Tours', url: `${BUSINESS.domain}/tours/` },
            ])
          ),
        }}
      />
      {/* Hero */}
      <section className="relative text-white py-14 lg:py-20 overflow-hidden">
        <HeroBanner />
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <Breadcrumbs items={[{ name: 'Tours', href: '/tours' }]} light />
          <span className="nk-eyebrow nk-eyebrow-light mt-4 mb-3">Tour packages</span>
          <h1 className="nk-display text-4xl md:text-5xl lg:text-6xl mb-4 max-w-2xl">East India <span className="italic text-gradient-light">cab tours</span></h1>
          <p className="voice-summary text-white/70 max-w-xl mb-7">Curated itineraries with an air-conditioned cab and experienced driver. Pick a route and request a personalised quotation.</p>
          <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center gap-2 px-6 py-3.5 btn-primary text-sm uppercase tracking-wider">
            <Phone size={16} /> Plan a tour: {BUSINESS.phoneDisplay}
          </a>
        </div>
      </section>

      {/* Tours grid */}
      <section className="max-w-7xl mx-auto px-4 py-16 lg:py-24 bg-[#f4efe6]">
        <div className="mb-10">
          <QuickAnswerBox
            voiceQuery='Say: "East India cab tour packages from Kolkata"'
            question="What cab tour packages are available from Kolkata and East India?"
            answer={`NK Cab & Taxi runs ${tours.length} curated private AC cab tour itineraries across Darjeeling, Gangtok, Puri–Konark, Sundarbans, Digha, Mandarmani, Deoghar, Gaya–Bodh Gaya, and Varanasi–Ayodhya, with Sedan, Ertiga, Innova Crysta, and 12–17 seater Tempo Traveller options departing from Kolkata, Ranchi, or Bhubaneswar.`}
            facts={[
              { label: 'Curated Tours', value: `${tours.length} Circuits` },
              { label: 'Origins', value: 'Kolkata · Ranchi · BBSR' },
              { label: 'Vehicles', value: 'Sedan / Crysta / Tempo' },
              { label: 'Driver Stay', value: 'Included' },
            ]}
          />
        </div>
        <div className="max-w-2xl mb-10">
          <span className="nk-eyebrow mb-3">Choose a tour</span>
          <h2 className="nk-display text-2xl md:text-4xl text-[#101c24]">Handpicked <span className="text-gradient">itineraries</span></h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {tours.map((tour, idx) => (
            <article key={tour.slug} className="nk-ticket group p-6 flex flex-col hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_rgba(16,28,36,0.12)] transition-all" style={{ borderTop: '3px solid #9f1239' }}>
              <div className="flex items-start justify-between mb-3">
                <span className="nk-mono text-[10px] uppercase tracking-wider text-[#881337] bg-[#9f1239]/10 border border-[#9f1239]/25 px-2 py-0.5 rounded">{tour.category}</span>
                <span className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/35">{String(idx + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="nk-display text-xl text-[#101c24] mb-1 group-hover:text-[#881337] transition-colors">{tour.name}</h3>
              <div className="flex flex-wrap gap-x-4 gap-y-1 nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/45 mb-3">
                <span className="flex items-center gap-1"><Clock size={11} /> {tour.duration}</span>
                <span className="flex items-center gap-1"><MapPin size={11} /> {tour.destination}</span>
                <span className="flex items-center gap-1"><Route size={11} /> {tour.distance} km</span>
              </div>
              <p className="text-[#14202b]/60 text-sm leading-relaxed flex-1 line-clamp-3">{tour.description}</p>
              <Link href={`/tours/${tour.slug}`} className="nk-mono inline-flex items-center justify-between text-[#881337] text-[11px] uppercase tracking-wider font-bold mt-4 pt-3 border-t border-dashed border-[rgba(16,28,36,0.18)] group-hover:gap-2 transition-all">
                View itinerary <ArrowRight size={14} />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <LlmDecisionBlock
        eyebrow="Tour Cab Matching"
        heading="Best cab choice by East India tour type & group size"
        intro="Pick the right vehicle category for Darjeeling hills, coastal Puri/Digha circuits, or multi-day family pilgrimages."
        bgClass="bg-white"
        rules={[
          {
            scenario: 'Darjeeling, Gangtok & Kalimpong mountain circuits',
            recommendation: 'Choose Toyota Innova Crysta (7-seater) or Ertiga SUV for steady hill-climb torque, higher ground clearance, and comfortable legroom on hairpin bends.',
            href: '/fleet',
            actionLabel: 'Compare SUV & Crysta specs',
            keyFact: 'Hill Station Fit',
          },
          {
            scenario: '2–4 travelers for Digha, Mandarmani, Puri or Shantiniketan weekends',
            recommendation: 'Book an AC Sedan (Swift Dzire / Honda Amaze) round-trip cab with driver halt included and upfront toll transparency.',
            href: '/services/round-trip',
            actionLabel: 'Explore round-trip cabs',
            keyFact: 'Best Weekend Value',
          },
          {
            scenario: '12–17 pilgrims or extended family groups (Deoghar, Varanasi, Gaya)',
            recommendation: 'Reserve a 12-seater or 17-seater Tempo Traveller so the whole family travels in one air-conditioned vehicle with luggage space.',
            href: '/fare-chart',
            actionLabel: 'Request Tempo Traveller quote',
            keyFact: '12–17 Passengers',
          },
        ]}
      />

      <section className="bg-[#f4efe6] border-t border-[rgba(16,28,36,0.08)]">
        <div className="max-w-7xl mx-auto px-4">
          <FAQSection faqs={tourFaqs} title="Cab tour packages — common questions" />
        </div>
      </section>
    </>
  );
}