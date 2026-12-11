import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import HeroBanner from '@/components/HeroBanner';
import QuickAnswerBox from '@/components/QuickAnswerBox';
import BookingForm from '@/components/BookingForm';
import FAQSection from '@/components/FAQSection';
import GoogleMapEmbed from '@/components/GoogleMapEmbed';
import RelatedGuides from '@/components/RelatedGuides';
import QuestionAnswersBlock from '@/components/QuestionAnswersBlock';
import LlmDecisionBlock from '@/components/LlmDecisionBlock';
import { BUSINESS } from '@/lib/data';
import { getGuidesForService } from '@/lib/topicalClusters';
import { SERVICE_AEO_QUESTIONS } from '@/lib/aeoQuestions';
import { getPopularRoutes } from '@/lib/routeData';
import { generateFaqSchema, generateBreadcrumbSchema, generateServiceTypeSchema, generateSpeakableSchema, formatMetaDescription, HERO_BANNER_IMAGES } from '@/lib/seo';
import { Phone, CheckCircle } from 'lucide-react';
import type { Metadata } from 'next';

export const dynamic = 'force-static';
export const revalidate = false;

export const metadata: Metadata = {
  title: { absolute: `Round-Trip Cab Kolkata | Multi-Day Taxi | NK Cab` },
  description: formatMetaDescription(`Multi-day round-trip cab from Kolkata with dedicated chauffeur for Darjeeling, Puri, Konark & Varanasi tours. No surge pricing. Call ${BUSINESS.phone}.`),
  alternates: { canonical: `${BUSINESS.domain}/services/round-trip/` },
  openGraph: {
    title: `Round Trip Cab Kolkata | Darjeeling, Puri & Varanasi | ${BUSINESS.name}`,
    description: `Multi-day round-trip cabs from Kolkata with dedicated chauffeur for family tours and pilgrimages. Call ${BUSINESS.phone}.`,
    type: 'website',
    siteName: BUSINESS.name,
    url: `${BUSINESS.domain}/services/round-trip/`,
    locale: 'en_IN',
    images: [{ url: HERO_BANNER_IMAGES.default.url, width: HERO_BANNER_IMAGES.default.width, height: HERO_BANNER_IMAGES.default.height, alt: `Round Trip Taxi Service Kolkata — ${BUSINESS.name}` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Round Trip Cab Kolkata | Driver Stays With You | ${BUSINESS.name}`,
    description: `Multi-day tour cabs from Kolkata. Driver stays all days. Darjeeling, Puri, Varanasi. Personalised quotation on WhatsApp. Call ${BUSINESS.phone}`,
    images: [HERO_BANNER_IMAGES.default.url],
  },
  other: { thumbnail: HERO_BANNER_IMAGES.default.url },
};

export default async function RoundTripPage() {
  const routes = await getPopularRoutes(9);

  const faqs = [
    { question: 'What does round trip cab service from Kolkata mean?', answer: `Round trip cab from Kolkata means the driver starts with you in Kolkata, stays with you for the whole tour, and finally brings you back to Kolkata. It suits multi-day tours, pilgrimages and family holidays. Call ${BUSINESS.phone}.` },
    { question: 'How is the round trip fare from Kolkata calculated?', answer: `Round-trip fares from Kolkata are quoted upfront based on destination distance, total tour days (minimum 250 km/day guideline), vehicle category, and driver allowance — with tolls and parking itemized transparently. Call or WhatsApp ${BUSINESS.phone} for your itinerary quote.` },
    { question: 'How is a round trip different from a one-way cab?', answer: 'One-way: the driver drops you at your destination and returns; you pay only one side. Round trip: the driver remains with you for the entire itinerary including the return. Choose round trip when you want the cab at your disposal throughout your stay.' },
    { question: 'Can I take a Kolkata to Darjeeling-Gangtok round trip?', answer: 'Yes — our most booked round trip from Kolkata is Darjeeling-Gangtok (5–7 days). We recommend the Innova Crysta, which handles mountain roads very well. Full itinerary help and sightseeing stops are included. Call for a custom quote.' },
    { question: 'Is driver accommodation covered on a round trip?', answer: 'Yes — driver accommodation is part of every round trip booking from Kolkata. The driver arranges his own stay at each destination, and the stay is included in your quoted fare.' },
    { question: 'Which round trip packages are popular from Kolkata?', answer: 'Favourite round trips from Kolkata: Kolkata-Digha-Kolkata (2 days), Kolkata-Darjeeling-Kolkata (4–5 days), Kolkata-Puri-Konark-Kolkata (3–4 days), Kolkata-Varanasi-Ayodhya-Kolkata (5–6 days) and Kolkata-Sundarbans-Kolkata (2–3 days).' },
  ];

  const popularTours = [
    { name: 'Kolkata → Darjeeling → Kolkata', days: '4–5 Days', dist: '600 km', vehicle: 'Innova Crysta' },
    { name: 'Kolkata → Puri → Konark → Kolkata', days: '3–4 Days', dist: '500 km', vehicle: 'Sedan / SUV' },
    { name: 'Kolkata → Digha → Mandarmani → Kolkata', days: '2 Days', dist: '200 km', vehicle: 'Sedan' },
    { name: 'Kolkata → Sundarbans → Kolkata', days: '2–3 Days', dist: '150 km', vehicle: 'Sedan' },
    { name: 'Kolkata → Varanasi → Ayodhya → Kolkata', days: '5–6 Days', dist: '700 km', vehicle: 'Innova / Sedan' },
    { name: 'Kolkata → Siliguri → Kolkata', days: '2 Days', dist: '560 km', vehicle: 'Sedan / SUV' },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSpeakableSchema('/services/round-trip/', 'Round Trip Cab Service Kolkata')) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFaqSchema(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateServiceTypeSchema('Round Trip Cab Service Kolkata', 'round-trip', 'Multi-day round trip cab service from Kolkata. Driver stays with you for the full tour. 500+ routes available.')) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema([
        { name: 'Home', url: `${BUSINESS.domain}/` },
        { name: 'Services', url: `${BUSINESS.domain}/services/` },
        { name: 'Round Trip', url: `${BUSINESS.domain}/services/round-trip/` }
      ])) }} />

      <section className="relative text-white py-12 lg:py-16 overflow-hidden">
        <HeroBanner />
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <Breadcrumbs items={[{ name: 'Services', href: '/services' }, { name: 'Round Trip', href: '/services/round-trip' }]} light />
          <span className="nk-eyebrow nk-eyebrow-light mt-4 mb-3">Multi-Day Tours</span>
          <h1 className="nk-display text-3xl sm:text-4xl lg:text-5xl mb-4 max-w-3xl">Round Trip <span className="italic text-gradient-light">Cab Service</span> from Kolkata | Multi-Day Options</h1>
          <p className="text-base sm:text-lg text-white/80 max-w-2xl mb-6">Multi-day round trip cab from Kolkata — the driver stays with you for the whole tour. Darjeeling, Puri, Digha &amp; 500+ routes with personalised quotes.</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center justify-center gap-2 px-6 py-3.5 btn-primary text-xs sm:text-sm uppercase tracking-wider">
              <Phone size={16} /> Book Now: {BUSINESS.phoneDisplay}
            </a>
            <a href={`${BUSINESS.whatsappLink}?text=${encodeURIComponent('Hi! I would like to book a round trip cab.')}`} target="_blank" rel="noopener noreferrer" className="nk-mono inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#1f8a54] hover:bg-[#177045] text-white font-bold rounded-lg text-xs sm:text-sm uppercase tracking-wider transition-colors">
              WhatsApp Quote
            </a>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-10 lg:gap-12">
            <div className="min-w-0 space-y-10">
              <QuickAnswerBox
                voiceQuery='Say: "Book a round trip cab for Darjeeling or Puri"'
                question="What does a multi-day round-trip cab from Kolkata include?"
                answer="A round-trip booking gives your family one dedicated AC cab and vetted chauffeur from Kolkata pickup until return drop-off, covering sightseeing stops, hotel transfers, fuel, and driver stay. Multi-day tours typically follow a 250 km/day minimum distance basis with tolls and parking itemized upfront."
                facts={[
                  { label: 'Driver Stay', value: 'Included in Quote' },
                  { label: 'Daily Minimum', value: '250 km / Day' },
                  { label: 'Top Circuits', value: 'Darjeeling · Puri · Kashi' },
                  { label: 'Chauffeur', value: 'Dedicated Throughout' },
                ]}
              />
              <div>
                <span className="nk-eyebrow mb-2">Overview</span>
                <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-4">Round Trip Cabs from Kolkata — Multi-Day Tours</h2>
                <div className="nk-rule mb-5" />
                <div className="space-y-4 text-[#14202b]/75 text-sm sm:text-base leading-relaxed">
                  <p>
                    Round trip cab service from Kolkata is the go-to pick for multi-day tours, pilgrimages and family trips. With <strong>{BUSINESS.name}</strong>&apos;s round trip booking, a dedicated driver joins you in Kolkata and stays for the full journey — covering every sightseeing leg, hotel-to-hotel transfers, and bringing you back safely to Kolkata.
                  </p>
                  <p>
                    Favourite round trip destinations from Kolkata include Darjeeling (4–5 days), Puri &amp; Konark (3–4 days), Varanasi &amp; Ayodhya (5–6 days), Digha &amp; Mandarmani (2 days), Siliguri &amp; North Bengal (3–4 days) and the Sundarbans National Park (2–3 days).
                  </p>
                  <p>
                    Fares are quoted to your itinerary — share your route, vehicle preference and dates on WhatsApp and we will send a personalised quotation. Tolls, parking and driver stay are all accounted for in your quote.
                  </p>
                </div>
              </div>

              {/* Popular tour packages */}
              <div>
                <span className="nk-eyebrow mb-2">Itineraries</span>
                <h3 className="nk-display text-xl md:text-2xl text-[#101c24] mb-4">Popular Round Trip Packages from Kolkata</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {popularTours.map((tour, i) => (
                    <div key={i} className="nk-ticket p-4" style={{ borderTop: '3px solid #9f1239' }}>
                      <h4 className="nk-display text-base text-[#101c24] mb-2">{tour.name}</h4>
                      <div className="flex flex-wrap gap-2 nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/55">
                        <span>{tour.days}</span>
                        <span>·</span>
                        <span>{tour.dist}</span>
                        <span>·</span>
                        <span>{tour.vehicle}</span>
                      </div>
                      <p className="nk-mono text-[10px] uppercase tracking-wider font-bold text-[#881337] mt-3">Get Quote on WhatsApp →</p>
                    </div>
                  ))}
                </div>
                <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/45 mt-3">* Tolls, parking and driver stay are accounted for in your personalised quotation.</p>
              </div>

              {/* Rates */}
              <div>
                <span className="nk-eyebrow mb-2">Vehicles</span>
                <h3 className="nk-display text-xl md:text-2xl text-[#101c24] mb-4">Round Trip Options from Kolkata</h3>
                <div className="overflow-x-auto rounded-lg border border-[rgba(16,28,36,0.14)] bg-white">
                  <table className="w-full min-w-[420px] border-collapse">
                    <thead>
                      <tr className="bg-[#101c24] text-white">
                        <th className="nk-mono px-4 py-3 text-left text-[10px] uppercase tracking-wider">Vehicle</th>
                        <th className="nk-mono px-4 py-3 text-center text-[10px] uppercase tracking-wider">Capacity</th>
                        <th className="nk-mono px-4 py-3 text-center text-[10px] uppercase tracking-wider">Quote</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { v: 'Sedan (Dzire / Amaze)', cap: '4 pax' },
                        { v: 'SUV (Ertiga / Innova)', cap: '6 pax' },
                        { v: 'Innova Crysta', cap: '7 pax' },
                        { v: 'Tempo Traveller', cap: '12–17 pax' },
                      ].map((row, i) => (
                        <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-[#fbf8f1]'}>
                          <td className="px-4 py-3 font-semibold text-[#101c24] text-sm border-t border-[rgba(16,28,36,0.08)]">{row.v}</td>
                          <td className="px-4 py-3 text-center text-[#14202b]/70 text-sm border-t border-[rgba(16,28,36,0.08)]">{row.cap}</td>
                          <td className="px-4 py-3 text-center nk-mono font-bold text-[#881337] text-xs uppercase tracking-wider border-t border-[rgba(16,28,36,0.08)]">Get Quote</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/45 mt-3">* Tolls, parking &amp; state permits extra as applicable.</p>
              </div>

              {/* why */}
              <div>
                <span className="nk-eyebrow mb-2">Benefits</span>
                <h3 className="nk-display text-xl md:text-2xl text-[#101c24] mb-4">Why Book a Round Trip Cab from Kolkata with Us?</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    'Driver stays with you for the entire journey',
                    'Flexible itinerary — change plans as you go',
                    'Plenty of sightseeing stops built in',
                    'Hotel-to-hotel transfers at each destination',
                    'Driver accommodation covered in the fare',
                    'Innova Crysta for mountain routes (Darjeeling, Gangtok)',
                    'WhatsApp itinerary confirmation before departure',
                    'Round-the-clock support during the trip',
                  ].map((point, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-sm text-[#14202b]/75 p-3 bg-[#fbf8f1] rounded-lg border border-[rgba(16,28,36,0.1)]">
                      <CheckCircle size={16} className="text-[#1f8a54] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Other routes */}
              <div>
                <span className="nk-eyebrow mb-2">Routes</span>
                <h3 className="nk-display text-xl md:text-2xl text-[#101c24] mb-4">More Round Trip Routes from Kolkata</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {routes.map(r => (
                    <Link key={r.slug} href={`/routes/${r.slug}`} className="route-card p-3.5 block">
                      <p className="font-semibold text-[#101c24] text-sm">{r.fromName} → {r.toName}</p>
                      <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/45 mt-1">{r.distance} km · get quote</p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <aside className="min-w-0 lg:sticky lg:top-24 self-start space-y-4">
              <BookingForm defaultFrom="Kolkata" defaultTripType="round-trip" />
              <div className="p-4 bg-[#101c24] rounded-xl text-white text-center border border-white/10">
                <p className="nk-mono text-[10px] uppercase tracking-wider text-white/60 mb-1.5">Reserve a Round Trip Cab</p>
                <a href={`tel:${BUSINESS.phone}`} className="nk-mono text-lg font-bold text-[#fcd34d] hover:text-[#fb7185] transition-colors">{BUSINESS.phoneDisplay}</a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[#f4efe6] border-t border-[rgba(16,28,36,0.1)]"><div className="max-w-7xl mx-auto px-4"><FAQSection faqs={faqs} title="Round Trip Cab from Kolkata — Common Questions" /></div></section>

      {/* Multi-City Coverage */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <span className="nk-eyebrow mb-2">Multi-City</span>
          <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-3">Round Trips from <span className="text-gradient">Other Cities</span></h2>
          <p className="text-[#14202b]/70 text-sm sm:text-base mb-6 max-w-3xl">
            Round trip service is also available from <strong>Ranchi</strong>, <strong>Jamshedpur</strong>, <strong>Bhubaneswar</strong> and 80+ more cities, with the same driver-stays-with-you experience.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { name: 'Ranchi', href: '/jharkhand/ranchi' },
              { name: 'Jamshedpur', href: '/jharkhand/jamshedpur' },
              { name: 'Bhubaneswar', href: '/odisha/bhubaneswar' },
              { name: 'Dhanbad', href: '/jharkhand/dhanbad' },
              { name: 'Siliguri', href: '/west-bengal/siliguri' },
              { name: 'Puri', href: '/odisha/puri' },
            ].map((city) => (
              <Link key={city.name} href={city.href} className="route-card p-3.5 text-center">
                <p className="font-semibold text-[#101c24] text-sm">{city.name}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <GoogleMapEmbed />

      <LlmDecisionBlock
        eyebrow="Multi-Day Circuit Fit"
        heading="Recommended car class by round-trip tour circuit"
        intro="Select the right round-trip vehicle across Darjeeling hills, coastal Puri, or temple circuits with driver stay included."
        bgClass="bg-white"
        rules={[
          {
            scenario: '2-day Digha, Mandarmani or Shantiniketan weekend (2–4 pax)',
            recommendation: 'Swift Dzire / Honda Amaze AC Sedan delivers the best budget value with smooth NH 16 / NH 19 cruising.',
            href: '/tours',
            actionLabel: 'Browse tour itineraries',
            keyFact: 'Sedan · 2–4 Pax',
          },
          {
            scenario: '3–5 day Darjeeling, Gangtok or Puri–Konark family loop',
            recommendation: 'Toyota Innova Crysta or Maruti Ertiga gives family captain-seat comfort, roof/boot space, and strong AC on climbs.',
            href: '/fleet',
            actionLabel: 'View Crysta & Ertiga',
            keyFact: 'SUV / Crysta · 5–7 Pax',
          },
          {
            scenario: '5–6 day Varanasi, Gaya–Bodh Gaya or Deoghar group yatra',
            recommendation: 'Choose a 12-seater or 17-seater Tempo Traveller with push-back seats so elders and families travel together comfortably.',
            href: '/fare-chart',
            actionLabel: 'Get group tour quote',
            keyFact: 'Tempo · 12–17 Pax',
          },
        ]}
      />

      <QuestionAnswersBlock
        items={SERVICE_AEO_QUESTIONS['round-trip']}
        eyebrow="Round-trip Q&A"
        heading="Multi-day driver & tour billing questions"
      />

      <RelatedGuides guides={getGuidesForService('round-trip')} heading="East India tour & multi-day circuit guides" />

      <section className="py-14 lg:py-20 bg-[#0b1216] text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <span className="nk-eyebrow nk-eyebrow-light mb-3">Tour With Us</span>
          <h2 className="nk-display text-2xl sm:text-3xl md:text-4xl mb-3">Reserve a Round Trip — Kolkata, Ranchi &amp; More</h2>
          <p className="text-white/60 mb-7 text-sm sm:text-base max-w-xl mx-auto">Multi-day tours with a dedicated driver. Darjeeling, Puri, Varanasi &amp; beyond.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center justify-center gap-2 px-7 py-4 btn-primary text-sm uppercase tracking-wider">
              <Phone size={18} /> {BUSINESS.phoneDisplay}
            </a>
            <a href={`${BUSINESS.whatsappLink}?text=${encodeURIComponent('Hi! I would like to book a round trip cab.')}`} className="nk-mono inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#1f8a54] hover:bg-[#177045] text-white font-bold rounded-lg text-sm uppercase tracking-wider transition-colors">
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
