import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import HeroBanner from '@/components/HeroBanner';
import QuickAnswerBox from '@/components/QuickAnswerBox';
import AioKeyTakeaways from '@/components/AioKeyTakeaways';
import BookingForm from '@/components/BookingForm';
import FAQSection from '@/components/FAQSection';
import GoogleMapEmbed from '@/components/GoogleMapEmbed';
import RelatedGuides from '@/components/RelatedGuides';
import TransparentFareBreakdown from '@/components/TransparentFareBreakdown';
import { BUSINESS } from '@/lib/data';
import { getGuidesForService } from '@/lib/topicalClusters';
import { getPopularRoutes } from '@/lib/routeData';
import { generateFaqSchema, generateBreadcrumbSchema, generateServiceTypeSchema, generateSpeakableSchema, formatMetaDescription, HERO_BANNER_IMAGES } from '@/lib/seo';
import { ArrowRight, Phone, CheckCircle } from 'lucide-react';
import type { Metadata } from 'next';

export const dynamic = 'force-static';
export const revalidate = false;

export const metadata: Metadata = {
  title: { absolute: `One-Way Cab Kolkata | Zero Return Fare | NK Cab` },
  description: formatMetaDescription(`Book a one-way taxi from Kolkata and pay only for your drop direction across 500+ East India routes — zero return charges. Call ${BUSINESS.phone}.`),
  alternates: { canonical: `${BUSINESS.domain}/services/one-way/` },
  openGraph: {
    title: `One-Way Cab Kolkata | Zero Return Fare | ${BUSINESS.name}`,
    description: `One-way cab from Kolkata to 500+ cities including Digha, Puri, Ranchi & Darjeeling. Pay one side only. Call ${BUSINESS.phone}.`,
    type: 'website',
    siteName: BUSINESS.name,
    url: `${BUSINESS.domain}/services/one-way/`,
    locale: 'en_IN',
    images: [{ url: HERO_BANNER_IMAGES.default.url, width: HERO_BANNER_IMAGES.default.width, height: HERO_BANNER_IMAGES.default.height, alt: `One Way Taxi Service Kolkata — ${BUSINESS.name}` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `One Way Cab Kolkata | No Return Fare`,
    description: `One-way taxi from Kolkata. 500+ routes. Pay only for the distance you travel. Get a quote: ${BUSINESS.phone}`,
    images: [HERO_BANNER_IMAGES.default.url],
  },
  other: { thumbnail: HERO_BANNER_IMAGES.default.url },
};

export default async function OneWayPage() {
  const routes = await getPopularRoutes(12);

  const faqs = [
    { question: 'What does one-way taxi service from Kolkata mean?', answer: `One-way taxi from Kolkata means you pay only for your journey from Kolkata to your destination — there is no return charge. It is ideal when you do not need the cab to travel back. ${BUSINESS.name} runs one-way cabs from Kolkata to 500+ destinations across West Bengal, Jharkhand, Odisha, Bihar & Uttar Pradesh. Call ${BUSINESS.phone}.` },
    { question: 'How affordable is a one-way cab from Kolkata?', answer: `A one-way drop cab from Kolkata typically saves 40–50% compared with booking a round-trip vehicle because empty return mileage is not added to your fare. Quotes vary by destination and car class (Sedan, SUV, or Innova). Call or WhatsApp ${BUSINESS.phone} for your route quotation.` },
    { question: 'How is one-way different from a round trip?', answer: 'One-way: you pay for the single journey only, and the driver does not wait for a return. Round trip: the driver stays with you for the whole itinerary including the return leg, which suits day trips where you want the driver on standby.' },
    { question: 'Can I take a one-way cab from Kolkata airport?', answer: `Yes! We offer one-way cabs from Kolkata airport (CCU) to any destination. This is ideal for travellers landing in Kolkata and moving on to another city without needing a return cab. Call ${BUSINESS.phone}.` },
    { question: 'Do you do one-way rides under 100 km?', answer: 'Yes, one-way service is available for shorter routes too. Share your pickup and drop on WhatsApp for a quick quote; for very short hops, local taxi packages often make more sense.' },
    { question: 'What payment options are there for one-way cabs from Kolkata?', answer: 'We accept Cash, UPI (Google Pay, PhonePe, Paytm), Credit Card, Debit Card and Bank Transfer. Settle at the end of the trip or pay in advance at booking.' },
  ];

  const popularOneWay = [
    { from: 'Kolkata', to: 'Digha', dist: '190 km', href: '/routes/kolkata-to-digha' },
    { from: 'Kolkata', to: 'Durgapur', dist: '165 km', href: '/routes/kolkata-to-durgapur' },
    { from: 'Kolkata', to: 'Asansol', dist: '200 km', href: '/routes/kolkata-to-asansol' },
    { from: 'Kolkata', to: 'Ranchi', dist: '400 km', href: '/routes/kolkata-to-ranchi' },
    { from: 'Kolkata', to: 'Jamshedpur', dist: '270 km', href: '/kolkata-to-jamshedpur-cab' },
    { from: 'Kolkata', to: 'Bhubaneswar', dist: '450 km', href: '/routes/kolkata-to-bhubaneswar' },
    { from: 'Kolkata', to: 'Puri', dist: '490 km', href: '/routes/kolkata-to-puri' },
    { from: 'Kolkata', to: 'Darjeeling', dist: '600 km', href: '/routes/kolkata-to-darjeeling' },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSpeakableSchema('/services/one-way/', 'One Way Cab Service Kolkata')) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFaqSchema(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateServiceTypeSchema('One Way Taxi Service Kolkata', 'one-way', 'One-way cab service from Kolkata. Pay for a single-direction journey. 500+ routes covered.')) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema([
        { name: 'Home', url: `${BUSINESS.domain}/` },
        { name: 'Services', url: `${BUSINESS.domain}/services/` },
        { name: 'One Way Taxi', url: `${BUSINESS.domain}/services/one-way/` }
      ])) }} />

      <section className="relative text-white py-12 lg:py-16 overflow-hidden">
        <HeroBanner />
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <Breadcrumbs items={[{ name: 'Services', href: '/services' }, { name: 'One Way Taxi', href: '/services/one-way' }]} light />
          <span className="nk-eyebrow nk-eyebrow-light mt-4 mb-3">Pay One Side Only</span>
          <h1 className="nk-display text-3xl sm:text-4xl lg:text-5xl mb-4 max-w-3xl">One Way <span className="italic text-gradient-light">Taxi Service</span> from Kolkata | Pay One Side Only</h1>
          <p className="text-base sm:text-lg text-white/80 max-w-2xl mb-6">Pay only for one direction — no return charges. A convenient cab service from Kolkata to all major cities with round-the-clock reservations and AC fleet.</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center justify-center gap-2 px-6 py-3.5 btn-primary text-xs sm:text-sm uppercase tracking-wider">
              <Phone size={16} /> Get Quote: {BUSINESS.phoneDisplay}
            </a>
            <a href={`${BUSINESS.whatsappLink}?text=${encodeURIComponent('Hi! I would like to book a one-way cab. Please share a quote.')}`} target="_blank" rel="noopener noreferrer" className="nk-mono inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#1f8a54] hover:bg-[#177045] text-white font-bold rounded-lg text-xs sm:text-sm uppercase tracking-wider transition-colors">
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
                voiceQuery='Say: "Book a one-way taxi from Kolkata"'
                question="How does a one-way drop taxi work from Kolkata?"
                answer="With a one-way drop cab, you pay strictly for the single directional distance from your pickup city to your destination without paying for the cab's return trip. Your chauffeur picks you up at home, hotel, or airport and drops you directly at your destination across 500+ East India routes."
                facts={[
                  { label: 'Billing Basis', value: 'One Direction Only' },
                  { label: 'Return Charge', value: 'Zero' },
                  { label: 'Routes', value: '500+ Across 5 States' },
                  { label: 'Confirmation', value: 'Under 2 Minutes' },
                ]}
              />

              <AioKeyTakeaways
                title="One-way cab key facts"
                items={[
                  { label: 'Single-leg pricing', value: 'Pay only for your travel direction — typically 40–50% less than round trips when staying 3+ days.' },
                  { label: 'Primary departure hubs', value: 'Kolkata (CCU Airport & Howrah), Ranchi, Jamshedpur, Bhubaneswar, and Patna.' },
                  { label: 'Vehicle options', value: 'AC Swift Dzire, Honda Amaze, Maruti Ertiga, Innova Crysta, and Tempo Traveller.' },
                ]}
              />

              <div>
                <span className="nk-eyebrow mb-2">Overview</span>
                <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-4">One-Way Cabs from Kolkata — Pay Only One Direction</h2>
                <div className="nk-rule mb-5" />
                <div className="space-y-4 text-[#14202b]/75 text-sm sm:text-base leading-relaxed">
                  <p>
                    One-way taxi service from Kolkata is a great choice for point-to-point intercity travel. With {BUSINESS.name}&apos;s one-way cabs, you are billed only for the stretch from your pickup to your drop — no return charges, no waiting charges, and no surprises.
                  </p>
                  <p>
                    Whether you are heading to Digha for a beach break, Durgapur for a work meeting, Ranchi for a family visit, or Bhubaneswar to continue onward — our one-way cabs are the smart pick. Choose from Sedans (Swift Dzire, Honda Amaze), SUVs and larger vehicles to match your trip.
                  </p>
                  <p>
                    One-way service covers 500+ routes across West Bengal, Jharkhand, Odisha, Bihar and Uttar Pradesh. One-way cabs are also available from <strong>Ranchi</strong>, <strong>Jamshedpur</strong> and <strong>Bhubaneswar</strong>. Every vehicle is AC, serviced, and handled by police-verified chauffeurs.
                  </p>
                </div>
              </div>

              {/* Why one-way */}
              <div>
                <span className="nk-eyebrow mb-2">Benefits</span>
                <h3 className="nk-display text-xl md:text-2xl text-[#101c24] mb-4">Why Pick a One-Way Cab from Kolkata?</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    'Pay for one direction only — no return-leg charge',
                    'No waiting charges or surprise return fares',
                    'Perfect when your return leg is by train or flight',
                    'Competitive rates with clear quotes on WhatsApp',
                    'Available round the clock — even for early flights',
                    'Doorstep pickup at home, station, or airport',
                    'WhatsApp confirmation in about 2 minutes',
                    'Full fleet — Sedan, SUV, Innova, Tempo Traveller',
                  ].map((point, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-sm text-[#14202b]/75 p-3 bg-[#fbf8f1] rounded-lg border border-[rgba(16,28,36,0.1)]">
                      <CheckCircle size={16} className="text-[#1f8a54] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* One-Way vs Round-Trip Comparison Table (Featured Snippet) */}
              <div>
                <span className="nk-eyebrow mb-2">Comparison</span>
                <h3 className="nk-display text-xl md:text-2xl text-[#101c24] mb-3">One-Way Drop vs Round-Trip Cab — Which Should You Book?</h3>
                <div className="overflow-x-auto nk-ticket">
                  <table className="w-full min-w-[440px] border-collapse text-sm">
                    <thead>
                      <tr className="bg-[#101c24] text-white">
                        <th className="px-4 py-3 text-left nk-mono text-[10px] uppercase tracking-wider font-semibold">Factor</th>
                        <th className="px-4 py-3 text-left nk-mono text-[10px] uppercase tracking-wider font-semibold bg-[#9f1239]">One-Way Drop Cab</th>
                        <th className="px-4 py-3 text-left nk-mono text-[10px] uppercase tracking-wider font-semibold">Round-Trip Cab</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ['Return trip billing', 'Not charged (one direction only)', 'Charged for both outbound & return'],
                        ['Best for', 'Relocations, airport drops, stays of 3+ days', 'Same-day returns & multi-day family tours'],
                        ['Driver stay / batta', 'No overnight stay needed', 'Driver stays with you across trip days'],
                        ['Flexibility', 'Drop at station, airport, or home', 'Keep same cab for local sightseeing'],
                      ].map(([factor, oneWay, roundTrip], idx) => (
                        <tr key={factor} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#fbf8f1]'}>
                          <td className="px-4 py-3 font-semibold text-[#101c24] border-t border-[rgba(16,28,36,0.08)]">{factor}</td>
                          <td className="px-4 py-3 text-[#14202b]/80 border-t border-[rgba(16,28,36,0.08)]">{oneWay}</td>
                          <td className="px-4 py-3 text-[#14202b]/65 border-t border-[rgba(16,28,36,0.08)]">{roundTrip}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Itemized Billing Transparency (Competitor SXO) */}
              <TransparentFareBreakdown fromName="Kolkata" defaultMode="one-way" />

              {/* Fare examples */}
              <div>
                <span className="nk-eyebrow mb-2">Popular Drops</span>
                <h3 className="nk-display text-xl md:text-2xl text-[#101c24] mb-4">Popular One-Way Routes from Kolkata</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {popularOneWay.map((route, i) => (
                    <Link key={i} href={route.href} className="nk-ticket group p-4 flex items-center justify-between gap-3 hover:-translate-y-0.5 hover:border-[#9f1239] transition-all" style={{ borderTop: '3px solid #9f1239' }}>
                      <div className="flex items-center gap-2.5 min-w-0">
                        <ArrowRight size={15} className="text-[#9f1239] shrink-0 group-hover:translate-x-0.5 transition-transform" />
                        <div className="min-w-0">
                          <p className="font-semibold text-[#101c24] group-hover:text-[#881337] text-sm truncate">{route.from} → {route.to}</p>
                          <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/45">{route.dist}</p>
                        </div>
                      </div>
                      <span className="nk-mono text-[10px] uppercase tracking-wider font-bold text-[#881337] shrink-0">View &amp; Quote →</span>
                    </Link>
                  ))}
                </div>
                <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/45 mt-3">* Toll &amp; parking extra as applicable.</p>
              </div>

              {/* Popular routes */}
              <div>
                <span className="nk-eyebrow mb-2">Routes</span>
                <h3 className="nk-display text-xl md:text-2xl text-[#101c24] mb-4">One-Way Cab Routes</h3>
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
              <BookingForm />
              <div className="p-4 bg-[#101c24] rounded-xl text-white text-center border border-white/10">
                <p className="nk-mono text-[10px] uppercase tracking-wider text-white/60 mb-1.5">Reserve a One-Way Cab</p>
                <a href={`tel:${BUSINESS.phone}`} className="nk-mono text-lg font-bold text-[#fcd34d] hover:text-[#fb7185] transition-colors">{BUSINESS.phoneDisplay}</a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[#f4efe6] border-t border-[rgba(16,28,36,0.1)]"><div className="max-w-7xl mx-auto px-4"><FAQSection faqs={faqs} title="One-Way Cab from Kolkata — Common Questions" /></div></section>

      {/* Multi-City Coverage */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <span className="nk-eyebrow mb-2">Multi-City</span>
          <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-3">One-Way Cabs from <span className="text-gradient">Other Cities</span></h2>
          <p className="text-[#14202b]/70 text-sm sm:text-base mb-6 max-w-3xl">
            One-way travel is not just for Kolkata. {BUSINESS.name} runs one-way cabs from <strong>Ranchi, Jamshedpur, Bhubaneswar, Dhanbad, Siliguri, Durgapur</strong> and 80+ other cities, with clear quotes — pay only for one direction.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {[
              { name: 'Ranchi', href: '/jharkhand/ranchi' },
              { name: 'Jamshedpur', href: '/jharkhand/jamshedpur' },
              { name: 'Bhubaneswar', href: '/odisha/bhubaneswar' },
              { name: 'Dhanbad', href: '/jharkhand/dhanbad' },
              { name: 'Siliguri', href: '/west-bengal/siliguri' },
              { name: 'Durgapur', href: '/west-bengal/durgapur' },
              { name: 'Bokaro', href: '/jharkhand/bokaro' },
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

      <RelatedGuides guides={getGuidesForService('one-way')} heading="One-way drop & highway corridor guides" />

      <section className="py-14 lg:py-20 bg-[#0b1216] text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <span className="nk-eyebrow nk-eyebrow-light mb-3">Single-Direction Fare</span>
          <h2 className="nk-display text-2xl sm:text-3xl md:text-4xl mb-3">Reserve a One-Way Cab — Kolkata, Ranchi, Jamshedpur</h2>
          <p className="text-white/60 mb-7 text-sm sm:text-base max-w-xl mx-auto">Pay one direction only. Competitive rates. Round-the-clock reservations with instant confirmation.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center justify-center gap-2 px-7 py-4 btn-primary text-sm uppercase tracking-wider">
              <Phone size={18} /> {BUSINESS.phoneDisplay}
            </a>
            <a href={`${BUSINESS.whatsappLink}?text=${encodeURIComponent('Hi! I would like to book a one-way cab. Please share a quote.')}`} className="nk-mono inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#1f8a54] hover:bg-[#177045] text-white font-bold rounded-lg text-sm uppercase tracking-wider transition-colors">
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
