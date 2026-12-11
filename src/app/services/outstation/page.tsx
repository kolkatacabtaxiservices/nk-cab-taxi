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
import AggregatorBenchmark from '@/components/AggregatorBenchmark';
import { BUSINESS, getAllStates } from '@/lib/data';
import { DELEGATED_CITY_PAGE_SLUGS, isCityServiceIndexable } from '@/lib/seoIndexation';
import { getGuidesForService } from '@/lib/topicalClusters';
import { SERVICE_AEO_QUESTIONS } from '@/lib/aeoQuestions';
import { getPopularRoutes } from '@/lib/routeData';
import { generateFaqSchema, generateBreadcrumbSchema, generateServiceTypeSchema, generateSpeakableSchema, formatMetaDescription, HERO_BANNER_IMAGES } from '@/lib/seo';
import { Phone, CheckCircle } from 'lucide-react';
import type { Metadata } from 'next';

export const dynamic = 'force-static';
export const revalidate = false;

export const metadata: Metadata = {
  title: { absolute: `Outstation Cab Service in Kolkata 24/7 | NK Cab` },
  description: formatMetaDescription(`Book AC outstation cabs from Kolkata on 500+ routes including Darjeeling, Puri, Digha, Ranchi, Jamshedpur & Bhubaneswar 24/7. Call ${BUSINESS.phone}.`),
  alternates: { canonical: `${BUSINESS.domain}/services/outstation/` },
  openGraph: {
    title: `Outstation Taxi Kolkata | 500+ Routes | ${BUSINESS.name}`,
    description: `Outstation cabs from Kolkata across 500+ East India routes for one-way drops and multi-day returns. Call ${BUSINESS.phone}.`,
    type: 'website',
    siteName: BUSINESS.name,
    url: `${BUSINESS.domain}/services/outstation/`,
    locale: 'en_IN',
    images: [{ url: HERO_BANNER_IMAGES.default.url, width: HERO_BANNER_IMAGES.default.width, height: HERO_BANNER_IMAGES.default.height, alt: `Outstation Taxi Service Kolkata — ${BUSINESS.name}` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Outstation Taxi Kolkata | 500+ Routes | ${BUSINESS.name}`,
    description: `Intercity taxi from Kolkata. Darjeeling, Puri, Ranchi, Bhubaneswar & more. Get a quote: ${BUSINESS.phone}`,
    images: [HERO_BANNER_IMAGES.default.url],
  },
  other: { thumbnail: HERO_BANNER_IMAGES.default.url },
};

export default async function OutstationPage() {
  const states = getAllStates();
  const routes = await getPopularRoutes(12);

  const faqs = [
    { question: 'What does outstation cab service from Kolkata mean?', answer: `An outstation cab from Kolkata is an intercity taxi that carries you between Kolkata and other towns. ${BUSINESS.name} serves 500+ routes from Kolkata, including Darjeeling, Puri, Ranchi, Bhubaneswar, Digha, Siliguri and Jamshedpur, as one-way or round trips. Call ${BUSINESS.phone}.` },
    { question: 'How is outstation cab fare from Kolkata charged?', answer: `Outstation fares from Kolkata are calculated upfront based on route distance, trip type (one-way drop or multi-day return), and vehicle category (Sedan, SUV, Innova Crysta, or Tempo Traveller), with tolls and parking itemized clearly. Call or WhatsApp ${BUSINESS.phone} for a fixed quote.` },
    { question: 'Is there a minimum distance for outstation bookings?', answer: `Minimum billing and trip terms depend on the route and booking type. Share your travel plan on WhatsApp or call ${BUSINESS.phone} for exact details and a quote.` },
    { question: 'On multi-day outstation trips, is driver accommodation covered?', answer: 'Yes — on multi-day round trips from Kolkata the driver stay is arranged as part of the trip plan. Share your itinerary and we will confirm the details in your quote.' },
    { question: 'Are stops allowed during an outstation trip from Kolkata?', answer: 'Certainly — multiple stops and sightseeing detours are welcome. Share your full itinerary while booking for the smoothest experience and the right quote.' },
    { question: 'Which cab suits a Kolkata to Darjeeling journey best?', answer: `For the Kolkata–Darjeeling run, Innova Crysta or Ertiga are our picks — both manage hill roads comfortably. Reserve by call or WhatsApp and we’ll share the best vehicle options and quote.` },
  ];

  const vehicleOptions = [
    { vehicle: 'Sedan (Swift Dzire / Amaze)', note: 'Comfortable for up to 4 passengers' },
    { vehicle: 'SUV (Ertiga / Innova)', note: 'Spacious for families and luggage' },
    { vehicle: 'Innova Crysta', note: 'Premium comfort for long journeys' },
    { vehicle: 'Tempo Traveller', note: 'Ideal for groups and tours' },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSpeakableSchema('/services/outstation/', 'Outstation Cab Service Kolkata')) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFaqSchema(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateServiceTypeSchema('Outstation Cab Service Kolkata', 'outstation', 'Intercity taxi service from Kolkata spanning 500+ routes, available as one-way or round trips.')) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(generateBreadcrumbSchema([
          { name: 'Home', url: `${BUSINESS.domain}/` },
          { name: 'Services', url: `${BUSINESS.domain}/services/` },
          { name: 'Outstation Cab', url: `${BUSINESS.domain}/services/outstation/` }
        ]))
      }} />

      <section className="relative text-white py-12 lg:py-16 overflow-hidden">
        <HeroBanner />
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <Breadcrumbs items={[{ name: 'Services', href: '/services' }, { name: 'Outstation Cab', href: '/services/outstation' }]} light />
          <span className="nk-eyebrow nk-eyebrow-light mt-4 mb-3">500+ Intercity Routes</span>
          <h1 className="nk-display text-3xl sm:text-4xl lg:text-5xl mb-4 max-w-3xl">Outstation <span className="italic text-gradient-light">Cab Service</span> from Kolkata | Reserve Online</h1>
          <p className="text-base sm:text-lg text-white/80 max-w-2xl mb-6">Outstation cabs from Kolkata to 500+ destinations. AC Sedan, SUV and Innova Crysta. One-way &amp; round trips with police-verified drivers, day and night.</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center justify-center gap-2 px-6 py-3.5 btn-primary text-xs sm:text-sm uppercase tracking-wider">
              <Phone size={16} /> Get Quote: {BUSINESS.phoneDisplay}
            </a>
            <a href={`${BUSINESS.whatsappLink}?text=${encodeURIComponent('Hi! I would like to book an outstation cab from Kolkata. Please share a quote.')}`} target="_blank" rel="noopener noreferrer" className="nk-mono inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#1f8a54] hover:bg-[#177045] text-white font-bold rounded-lg text-xs sm:text-sm uppercase tracking-wider transition-colors">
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
                voiceQuery='Say: "Book an outstation cab from Kolkata"'
                question="How do outstation cab bookings from Kolkata work at NK Cab & Taxi?"
                answer={`Book one-way or multi-day round-trip AC cabs across 500+ routes connecting Kolkata to West Bengal, Jharkhand, Odisha, Bihar, and UP. Call or WhatsApp ${BUSINESS.phone} for an upfront surge-free quotation in Sedan, Ertiga SUV, Innova Crysta, or Tempo Traveller with zero cancellation fees up to 4 hours ahead.`}
                facts={[
                  { label: 'Network', value: '500+ Routes' },
                  { label: 'Billing Modes', value: 'One-Way & Return' },
                  { label: 'Free Cancel', value: 'Up to 4 Hrs Prior' },
                  { label: 'Night Surcharge', value: 'Zero' },
                ]}
              />
              <div>
                <span className="nk-eyebrow mb-2">Overview</span>
                <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-4">Outstation Cabs from Kolkata — Intercity Travel Across East India</h2>
                <div className="nk-rule mb-5" />
                <div className="space-y-4 text-[#14202b]/75 text-sm sm:text-base leading-relaxed">
                  <p>
                    <strong>{BUSINESS.name}</strong> runs outstation taxi service from Kolkata across 500+ intercity routes that connect West Bengal, Jharkhand and Odisha. Whether it is a business visit, a family holiday, a pilgrimage or a wedding — our outstation cabs from Kolkata come with AC vehicles, courteous chauffeurs and straightforward quotes.
                  </p>
                  <p>
                    Favourite outstation destinations from Kolkata include Darjeeling, Digha, Puri, Siliguri, Ranchi, Jamshedpur, Bhubaneswar, Durgapur and Dhanbad. One-way and round-trip options are both available on every route.
                  </p>
                  <p>
                    Our outstation fares from Kolkata are shared clearly before you confirm. Tolls, parking and state permit fees are billed as incurred where applicable. Share your route on WhatsApp for a personalised quotation.
                  </p>
                </div>
              </div>

              {/* Features */}
              <div>
                <span className="nk-eyebrow mb-2">Benefits</span>
                <h3 className="nk-display text-xl md:text-2xl text-[#101c24] mb-4">Reasons to Book an Outstation Cab from Kolkata with Us</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    'One-way outstation — no return-leg charge',
                    'Round trip outstation — driver stays for multi-day trips',
                    'Flexible trip plans for short and long runs',
                    'AC fleet — Swift Dzire, Ertiga, Innova Crysta, Tempo Traveller',
                    'Police-verified chauffeurs with outstation experience',
                    'Live WhatsApp updates at every stage of the trip',
                    'Multiple stops and sightseeing detours are allowed',
                    'Clear quotes with no hidden surprises',
                  ].map((point, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-sm text-[#14202b]/75 p-3 bg-[#fbf8f1] rounded-lg border border-[rgba(16,28,36,0.1)]">
                      <CheckCircle size={16} className="text-[#1f8a54] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Direct Operator vs National Brokers */}
              <AggregatorBenchmark
                heading="Why book outstation direct vs broker marketplaces?"
                subheading="Side-by-side safeguard comparison against common complaints on Savaari, GozoCabs, CabBazar, Ola & Uber."
              />

              {/* Vehicle Options */}
              <div>
                <span className="nk-eyebrow mb-2">Fleet</span>
                <h3 className="nk-display text-xl md:text-2xl text-[#101c24] mb-3">Outstation Cab Options from Kolkata</h3>
                <p className="text-[#14202b]/65 text-sm mb-4">
                  We run four vehicle types for outstation travel from Kolkata — Sedan, SUV, Innova Crysta and Tempo Traveller. Share your trip details on WhatsApp and we will send a personalised quotation.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {vehicleOptions.map((row, i) => (
                    <div key={i} className="nk-ticket p-4" style={{ borderTop: '3px solid #9f1239' }}>
                      <p className="font-semibold text-[#101c24] text-sm">{row.vehicle}</p>
                      <p className="text-xs text-[#14202b]/60 mt-1">{row.note}</p>
                      <p className="nk-mono text-[10px] uppercase tracking-wider font-bold text-[#881337] mt-2.5">Get Quote on WhatsApp →</p>
                    </div>
                  ))}
                </div>
                <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/45 mt-3">* Toll, parking &amp; state permits extra as applicable.</p>
              </div>

              {/* Popular Routes */}
              <div>
                <span className="nk-eyebrow mb-2">Routes</span>
                <h3 className="nk-display text-xl md:text-2xl text-[#101c24] mb-4">Top Outstation Routes from Kolkata</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {routes.map(r => (
                    <Link key={r.slug} href={`/routes/${r.slug}`} className="route-card p-3.5 block">
                      <p className="font-semibold text-[#101c24] text-sm">{r.fromName} → {r.toName}</p>
                      <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/45 mt-1">{r.distance} km · get quote</p>
                    </Link>
                  ))}
                </div>
              </div>

              {/* All cities */}
              <div>
                <span className="nk-eyebrow mb-2">Coverage</span>
                <h3 className="nk-display text-xl md:text-2xl text-[#101c24] mb-4">Outstation Cabs across All Cities</h3>
                {states.map(state => (
                  <div key={state.slug} className="mb-4">
                    <h4 className="nk-mono text-xs uppercase tracking-wider font-bold text-[#101c24] mb-2">{state.name}</h4>
                    <div className="flex flex-wrap gap-2">
                      {state.cities.filter(city => !DELEGATED_CITY_PAGE_SLUGS.has(city.slug)).map(city => (
                        <Link
                          key={city.slug}
                          href={isCityServiceIndexable(city, 'outstation') ? `/${state.slug}/${city.slug}/outstation/` : `/${state.slug}/${city.slug}/`}
                          className="hex-item"
                        >
                          {city.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <aside className="min-w-0 lg:sticky lg:top-24 self-start space-y-4">
              <BookingForm defaultFrom="Kolkata" defaultTripType="outstation" />
              <div className="p-4 bg-[#101c24] rounded-xl text-white text-center border border-white/10">
                <p className="nk-mono text-[10px] uppercase tracking-wider text-white/60 mb-1.5">Reserve an Outstation Cab</p>
                <a href={`tel:${BUSINESS.phone}`} className="nk-mono text-lg font-bold text-[#fcd34d] hover:text-[#fb7185] transition-colors">{BUSINESS.phoneDisplay}</a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[#f4efe6] border-t border-[rgba(16,28,36,0.1)]"><div className="max-w-7xl mx-auto px-4"><FAQSection faqs={faqs} title="Outstation Cab from Kolkata — Common Questions" /></div></section>

      {/* Multi-City Coverage */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <span className="nk-eyebrow mb-2">Multi-City</span>
          <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-3">Outstation Cabs in <span className="text-gradient">Other Cities</span></h2>
          <p className="text-[#14202b]/70 text-sm sm:text-base mb-6 max-w-3xl">
            Outstation travel is not limited to Kolkata. {BUSINESS.name} also runs outstation taxi services from <strong>Ranchi</strong>, <strong>Jamshedpur</strong>, <strong>Bhubaneswar</strong> and 80+ other cities across West Bengal, Jharkhand, Odisha, Bihar and Uttar Pradesh.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { name: 'Ranchi', href: '/jharkhand/ranchi', desc: 'Outstation to Kolkata, Deoghar & more' },
              { name: 'Jamshedpur', href: '/jharkhand/jamshedpur', desc: 'Outstation to Kolkata, Ranchi & more' },
              { name: 'Bhubaneswar', href: '/odisha/bhubaneswar', desc: 'Outstation to Puri, Kolkata & more' },
              { name: 'Dhanbad', href: '/jharkhand/dhanbad', desc: 'Outstation to Ranchi, Kolkata & more' },
              { name: 'Siliguri', href: '/west-bengal/siliguri', desc: 'Outstation to Darjeeling, Kolkata' },
              { name: 'Durgapur', href: '/west-bengal/durgapur', desc: 'Outstation to Kolkata, Asansol' },
              { name: 'Bokaro', href: '/jharkhand/bokaro', desc: 'Outstation to Ranchi, Jamshedpur' },
              { name: 'Puri', href: '/odisha/puri', desc: 'Outstation to Bhubaneswar, Konark' },
            ].map((city) => (
              <Link key={city.name} href={city.href} className="nk-ticket group p-4 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_rgba(16,28,36,0.1)] transition-all">
                <p className="nk-display text-base text-[#101c24] group-hover:text-[#881337] transition-colors">{city.name}</p>
                <p className="text-xs text-[#14202b]/55 mt-1">{city.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <GoogleMapEmbed />

      <LlmDecisionBlock
        eyebrow="Outstation Recommendation Guide"
        heading="One-way drop vs round trip & vehicle fit"
        intro="Pick the most cost-effective booking format and car class for East India highway travel from Kolkata."
        bgClass="bg-white"
        rules={[
          {
            scenario: 'Single-direction move or open-ended stay (>3 days)',
            recommendation: 'Choose One-Way Drop billing — you pay solely for the forward highway leg with zero return fare charge.',
            href: '/services/one-way',
            actionLabel: 'Book one-way cab',
            keyFact: 'Zero Return Charge',
          },
          {
            scenario: 'Darjeeling, Gangtok & long >400 km highway legs',
            recommendation: 'Pick Toyota Innova Crysta (7-seater) or Ertiga SUV for captain seats, stronger hill AC, and spacious luggage capacity.',
            href: '/fleet',
            actionLabel: 'Inspect SUV & Crysta',
            keyFact: 'Hill & Highway Fit',
          },
          {
            scenario: 'Same-day return or multi-stop sightseeing loop',
            recommendation: 'Book an Outstation Round Trip so one vetted chauffeur stays with you across every stop and hotel transfer.',
            href: '/services/round-trip',
            actionLabel: 'View round-trip plans',
            keyFact: 'Dedicated Chauffeur',
          },
        ]}
      />

      <QuestionAnswersBlock
        items={SERVICE_AEO_QUESTIONS.outstation}
        eyebrow="Outstation Q&A"
        heading="Outstation advance booking & highway questions"
      />

      <RelatedGuides guides={getGuidesForService('outstation')} heading="Outstation route & seasonal travel guides" />

      <section className="py-14 lg:py-20 bg-[#0b1216] text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <span className="nk-eyebrow nk-eyebrow-light mb-3">Ready to Ride</span>
          <h2 className="nk-display text-2xl sm:text-3xl md:text-4xl mb-3">Reserve an Outstation Cab from Kolkata</h2>
          <p className="text-white/60 mb-7 text-sm sm:text-base max-w-xl mx-auto">500+ routes from Kolkata, Ranchi &amp; Bhubaneswar. One-way and round trips. AC fleet, verified chauffeurs.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center justify-center gap-2 px-7 py-4 btn-primary text-sm uppercase tracking-wider">
              <Phone size={18} /> {BUSINESS.phoneDisplay}
            </a>
            <a href={`${BUSINESS.whatsappLink}?text=${encodeURIComponent('Hi! I would like to book an outstation cab from Kolkata. Please share a quote.')}`} className="nk-mono inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#1f8a54] hover:bg-[#177045] text-white font-bold rounded-lg text-sm uppercase tracking-wider transition-colors">
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
