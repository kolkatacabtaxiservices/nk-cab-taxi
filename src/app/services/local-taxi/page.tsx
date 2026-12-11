import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import HeroBanner from '@/components/HeroBanner';
import QuickAnswerBox from '@/components/QuickAnswerBox';
import BookingForm from '@/components/BookingForm';
import FAQSection from '@/components/FAQSection';
import GoogleMapEmbed from '@/components/GoogleMapEmbed';
import RelatedGuides from '@/components/RelatedGuides';
import LlmDecisionBlock from '@/components/LlmDecisionBlock';
import { BUSINESS } from '@/lib/data';
import { getGuidesForService } from '@/lib/topicalClusters';
import { generateFaqSchema, generateBreadcrumbSchema, generateServiceTypeSchema, generateSpeakableSchema, formatMetaDescription, HERO_BANNER_IMAGES } from '@/lib/seo';
import { MapPin, Phone, CheckCircle } from 'lucide-react';
import type { Metadata } from 'next';

export const dynamic = 'force-static';
export const revalidate = false;

export const metadata: Metadata = {
  title: { absolute: `Kolkata Local Taxi | 4hr, 8hr & 10hr Cabs | NK Cab` },
  description: formatMetaDescription(`Hourly local cab rental in Kolkata (4hr/40km, 8hr/80km, 10hr/100km) across Salt Lake, New Town, Howrah & Behala 24/7. Call ${BUSINESS.phone}.`),
  alternates: { canonical: `${BUSINESS.domain}/services/local-taxi/` },
  openGraph: {
    title: `Local Taxi Kolkata | Hourly Cab Rental | ${BUSINESS.name}`,
    description: `Hourly local cab rental in Kolkata for hospital visits, airport runs, shopping & meetings across all zones. Call ${BUSINESS.phone}.`,
    type: 'website',
    siteName: BUSINESS.name,
    url: `${BUSINESS.domain}/services/local-taxi/`,
    locale: 'en_IN',
    images: [{ url: HERO_BANNER_IMAGES.default.url, width: HERO_BANNER_IMAGES.default.width, height: HERO_BANNER_IMAGES.default.height, alt: `Hourly Local Taxi Service Kolkata — ${BUSINESS.name}` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Local Taxi Kolkata | Hourly Cab | ${BUSINESS.name}`,
    description: `Hourly local cab in Kolkata. All areas covered. Round the clock. Get a quote: ${BUSINESS.phone}`,
    images: [HERO_BANNER_IMAGES.default.url],
  },
  other: { thumbnail: HERO_BANNER_IMAGES.default.url },
  // Yield Kolkata local taxi SERP targeting to kolkatacabservice.com
  robots: { index: false, follow: true },
};

export default function LocalTaxiPage() {
  const faqs = [
    { question: 'Which Kolkata package fits me — shorter or full-day?', answer: `Choose the 4 Hours / 40 Km package for quick hospital visits, airport runs, or 2–3 nearby errands. Pick the 8 Hours / 80 Km, 10 Hours / 100 Km, or 12 Hours / 120 Km package for multi-stop office meetings, shopping, or full-day Kolkata sightseeing. Call or WhatsApp ${BUSINESS.phone} for an upfront quote.` },
    { question: 'Will the taxi wait while I visit a hospital or office?', answer: `Yes — our drivers wait through your appointment. From a quick check-up at AMRI Salt Lake to a longer procedure at SSKM Kolkata, the driver parks close by and stays on call within the booked time. Call ${BUSINESS.phone} to reserve.` },
    { question: 'Do Kolkata cabs route around traffic smartly?', answer: 'Yes. Our drivers know the city well — EM Bypass versus Ultadanga, Gariahat rerouting during Pujas, and the VIP Road versus New Town Expressway call. They combine live maps with experience to dodge jams, which cuts real travel time versus app-based cabs.' },
    { question: 'Can I hire a local taxi for Durga Puja pandal hopping?', answer: `Definitely. Our hourly packages are made for pandal hopping on Puja nights. Unlike app cabs, our rates stay competitive with no surge during the festival. Reserve on WhatsApp early to lock in a car.` },
    { question: 'Do you cover suburbs like Barasat, Barrackpore or Howrah?', answer: `Yes — beyond central Kolkata we serve extended areas including Barasat, Barrackpore, Kamarhati, Belghoria, Sodepur, Howrah, Shibpur, Belur, Bally, Uttarpara and Serampore. Share your itinerary on WhatsApp for a clear quote.` },
    { question: 'Which vehicles do you run for local taxi in Kolkata?', answer: 'We offer Sedan (Swift Dzire, Honda Amaze — 4 pax), SUV (Ertiga, Innova — 6 pax), Innova Crysta (7 pax) and Tempo Traveller (12 pax) for group outings. All are AC, clean and sanitized before each trip.' },
  ];

  const localAreas = [
    'Salt Lake & Sector V', 'New Town & Rajarhat', 'Howrah', 'Dum Dum & Airport',
    'Park Street & BBD Bagh', 'Ballygunge', 'Gariahat', 'Behala',
    'Tollygunge', 'Jadavpur', 'Barasat', 'Dum Dum Cantonment',
    'Esplanade', 'Sealdah', 'Shyambazar', 'Ultadanga',
  ];

  const useCases = [
    { icon: '🏥', title: 'Hospital Runs', desc: 'Appointments, discharges & emergencies — every hospital covered.' },
    { icon: '✈️', title: 'Airport Transfer', desc: 'Pickup & drop at CCU (Netaji Subhash Airport), Dum Dum.' },
    { icon: '🎭', title: 'City Sightseeing', desc: 'Victoria Memorial, Dakshineswar, Belur Math & more.' },
    { icon: '🛍️', title: 'Shopping Trips', desc: 'New Market, South City Mall, Golpark & all major markets.' },
    { icon: '🏢', title: 'Office Travel', desc: 'Daily commutes, client meetings, IT park transport.' },
    { icon: '🎓', title: 'School & College', desc: 'Admissions, exam centres & institution visits.' },
    { icon: '🚂', title: 'Railway Stations', desc: 'Howrah & Sealdah station pickup and drop.' },
    { icon: '🎊', title: 'Events & Functions', desc: 'Weddings, parties, pujas and family get-togethers.' },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSpeakableSchema('/services/local-taxi/', 'Local Taxi Service Kolkata')) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFaqSchema(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateServiceTypeSchema('Local Taxi Service Kolkata', 'local-taxi', 'Hourly local cab rental in Kolkata for city runs, hospital visits, sightseeing, and events. Sedan, SUV, Innova available.')) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema([
        { name: 'Home', url: `${BUSINESS.domain}/` },
        { name: 'Services', url: `${BUSINESS.domain}/services/` },
        { name: 'Local Taxi', url: `${BUSINESS.domain}/services/local-taxi/` }
      ])) }} />

      <section className="relative text-white py-12 lg:py-16 overflow-hidden">
        <HeroBanner />
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <Breadcrumbs items={[{ name: 'Services', href: '/services' }, { name: 'Local Taxi', href: '/services/local-taxi' }]} light />
          <span className="nk-eyebrow nk-eyebrow-light mt-4 mb-3">Hourly City Hire · 24/7</span>
          <h1 className="nk-display text-3xl sm:text-4xl lg:text-5xl mb-4 max-w-3xl">Local <span className="italic text-gradient-light">Taxi Service</span> in Kolkata | Reserve Online 24/7</h1>
          <p className="text-base sm:text-lg text-white/80 max-w-2xl mb-6">Hourly cab rental in Kolkata for hospital visits, airport runs, sightseeing, shopping and events. Round-the-clock availability with AC fleet.</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center justify-center gap-2 px-6 py-3.5 btn-primary text-xs sm:text-sm uppercase tracking-wider">
              <Phone size={16} /> Get Quote: {BUSINESS.phoneDisplay}
            </a>
            <a href={`${BUSINESS.whatsappLink}?text=${encodeURIComponent('Hi! I would like a local taxi quote.')}`} target="_blank" rel="noopener noreferrer" className="nk-mono inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#1f8a54] hover:bg-[#177045] text-white font-bold rounded-lg text-xs sm:text-sm uppercase tracking-wider transition-colors">
              WhatsApp Quote
            </a>
          </div>
        </div>
      </section>

      {/* Trust row */}
      <section className="py-4 bg-[#101c24] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2.5 nk-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-[#fcd34d]">
            {[
              { icon: '⏰', text: 'Hourly Rental' },
              { icon: '🌙', text: '24/7 Available' },
              { icon: '❄️', text: 'All AC Fleet' },
              { icon: '✅', text: 'Token Advance Confirms Cab' },
              { icon: '📍', text: 'All Kolkata Areas' },
            ].map((b, i) => (
              <div key={i} className="flex items-center gap-1.5 font-semibold">
                <span>{b.icon}</span> {b.text}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-10 lg:gap-12">
            <div className="min-w-0 space-y-10">
              <QuickAnswerBox
                voiceQuery='Say: "Local cab near me in Kolkata"'
                question="What local hourly cab packages are available in Kolkata?"
                answer="NK Cab & Taxi offers flexible single-city hourly packages in Kolkata: 4 Hrs / 40 Km for quick hospital or airport runs, 8 Hrs / 80 Km and 10 Hrs / 100 Km for office meetings or shopping, and 12 Hrs / 120 Km for full-day travel across Salt Lake, New Town, Howrah, and South Kolkata."
                facts={[
                  { label: 'Standard Plans', value: '4hr / 8hr / 10hr / 12hr' },
                  { label: 'Coverage', value: 'All Kolkata Zones' },
                  { label: 'Surge Policy', value: 'Zero Peak Surge' },
                  { label: 'Dispatch Time', value: '15–20 Min Average' },
                ]}
              />

              <div>
                <span className="nk-eyebrow mb-2">Overview</span>
                <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-4">Local Taxi &amp; Cab Service in Kolkata</h2>
                <div className="nk-rule mb-5" />
                <div className="space-y-4 text-[#14202b]/75 text-sm sm:text-base leading-relaxed">
                  <p>
                    <strong>{BUSINESS.name}</strong> runs dependable local taxi service in Kolkata for every kind of city travel. Whether you need a cab for a hospital visit, a daily office commute, a school run, a shopping trip or city sightseeing — our local taxis reach every corner of Kolkata, from Salt Lake and New Town to Howrah, Park Street, Dum Dum, Ballygunge and beyond.
                  </p>
                  <p>
                    Our local taxi plans work on time-plus-distance packages, so your travel stays convenient and predictable. Short outings and full-day plans are available to suit hospital appointments, shopping, several stops, city sightseeing or cross-town office hops.
                  </p>
                  <p>
                    Every local taxi is AC, well serviced and driven by Kolkata-based chauffeurs who know the city&apos;s traffic patterns and shortcuts. We collect you from home, office, hotel or a station (Howrah/Sealdah) and drop you anywhere, including Kolkata airport (CCU).
                  </p>
                </div>
              </div>

              {/* Packages table */}
              <div>
                <span className="nk-eyebrow mb-2">Packages</span>
                <h3 className="nk-display text-xl md:text-2xl text-[#101c24] mb-3">Local Taxi Packages in Kolkata</h3>
                <p className="text-[#14202b]/65 text-sm mb-4">
                  Short outings and full-day plans are available — hourly, half-day and full-day options to suit hospital appointments, shopping, several stops, city sightseeing or cross-town office hops.
                </p>
                <div className="overflow-x-auto rounded-lg border border-[rgba(16,28,36,0.14)] bg-white">
                  <table className="w-full min-w-[440px] border-collapse">
                    <thead>
                      <tr className="bg-[#101c24] text-white">
                        <th className="nk-mono px-4 py-3 text-left text-[10px] uppercase tracking-wider">Package</th>
                        <th className="nk-mono px-4 py-3 text-center text-[10px] uppercase tracking-wider">Sedan</th>
                        <th className="nk-mono px-4 py-3 text-center text-[10px] uppercase tracking-wider">SUV</th>
                        <th className="nk-mono px-4 py-3 text-center text-[10px] uppercase tracking-wider">Tempo</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { p: '4 Hrs / 40 Km (Quick Run)' },
                        { p: '8 Hrs / 80 Km (Popular)' },
                        { p: '10 Hrs / 100 Km (Full Day)' },
                        { p: '12 Hrs / 120 Km (Extended)' },
                      ].map((row, i) => (
                        <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-[#fbf8f1]'}>
                          <td className="px-4 py-3 font-semibold text-[#101c24] text-sm border-t border-[rgba(16,28,36,0.08)]">{row.p}</td>
                          <td className="px-4 py-3 text-center nk-mono font-bold text-[#881337] text-xs uppercase tracking-wider border-t border-[rgba(16,28,36,0.08)]">Get Quote</td>
                          <td className="px-4 py-3 text-center nk-mono font-bold text-[#881337] text-xs uppercase tracking-wider border-t border-[rgba(16,28,36,0.08)]">Get Quote</td>
                          <td className="px-4 py-3 text-center nk-mono font-bold text-[#881337] text-xs uppercase tracking-wider border-t border-[rgba(16,28,36,0.08)]">Get Quote</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/45 mt-3">* Toll and parking billed as applicable.</p>
              </div>

              {/* Use cases */}
              <div>
                <span className="nk-eyebrow mb-2">Use Cases</span>
                <h3 className="nk-display text-xl md:text-2xl text-[#101c24] mb-4">When to Use a Local Taxi in Kolkata</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {useCases.map((uc, i) => (
                    <div key={i} className="nk-ticket p-3.5 sm:p-4 bg-[#fbf8f1] text-center">
                      <div className="text-2xl mb-2">{uc.icon}</div>
                      <h4 className="nk-display text-sm text-[#101c24] mb-1">{uc.title}</h4>
                      <p className="text-[#14202b]/60 text-xs leading-relaxed">{uc.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Areas */}
              <div>
                <span className="nk-eyebrow mb-2">Kolkata Zones</span>
                <h3 className="nk-display text-xl md:text-2xl text-[#101c24] mb-4">Local Taxi Coverage in Kolkata</h3>
                <div className="flex flex-wrap gap-2">
                  {localAreas.map((area) => (
                    <span key={area} className="hex-item">
                      <MapPin size={12} className="text-[#9f1239] mr-1.5 shrink-0" />{area}
                    </span>
                  ))}
                </div>
              </div>

              {/* Why choose */}
              <div>
                <span className="nk-eyebrow mb-2">Benefits</span>
                <h3 className="nk-display text-xl md:text-2xl text-[#101c24] mb-4">Why Use Our Local Taxi in Kolkata?</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    'Hourly plans — pay for the time you actually use',
                    'AC cars — comfortable even in the Kolkata summer',
                    'Round-the-clock service, early morning to late night',
                    'Kolkata-based drivers familiar with every city route',
                    'Token advance confirms pickup; balance settled by Cash/UPI at trip end',
                    'WhatsApp confirmation in about 2 minutes',
                    'Pickup from all Kolkata areas, suburbs included',
                    'Same-day and last-minute bookings confirmed',
                  ].map((point, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-sm text-[#14202b]/75 p-3 bg-[#fbf8f1] rounded-lg border border-[rgba(16,28,36,0.1)]">
                      <CheckCircle size={16} className="text-[#1f8a54] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <aside className="min-w-0 lg:sticky lg:top-24 self-start space-y-4">
              <BookingForm defaultFrom="Kolkata" defaultTripType="local" />
              <div className="p-4 bg-[#101c24] rounded-xl text-white text-center border border-white/10">
                <p className="nk-mono text-[10px] uppercase tracking-wider text-white/60 mb-1.5">Reserve a Local Taxi</p>
                <a href={`tel:${BUSINESS.phone}`} className="nk-mono text-lg font-bold text-[#fcd34d] hover:text-[#fb7185] transition-colors">{BUSINESS.phoneDisplay}</a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[#f4efe6] border-t border-[rgba(16,28,36,0.1)]"><div className="max-w-7xl mx-auto px-4"><FAQSection faqs={faqs} title="Local Taxi Kolkata — Common Questions" /></div></section>

      {/* Multi-City Coverage */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <span className="nk-eyebrow mb-2">Multi-City</span>
          <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-3">Local Taxi in <span className="text-gradient">Other Cities</span></h2>
          <p className="text-[#14202b]/70 text-sm sm:text-base mb-6 max-w-3xl">
            {BUSINESS.name} also runs local taxi service in <strong>Ranchi</strong>, <strong>Jamshedpur</strong>, <strong>Bhubaneswar</strong>, <strong>Dhanbad</strong>, <strong>Siliguri</strong> and 80+ other cities — same hourly plans, same AC fleet.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { name: 'Ranchi', href: '/jharkhand/ranchi' },
              { name: 'Jamshedpur', href: '/jharkhand/jamshedpur' },
              { name: 'Bhubaneswar', href: '/odisha/bhubaneswar' },
              { name: 'Dhanbad', href: '/jharkhand/dhanbad' },
              { name: 'Siliguri', href: '/west-bengal/siliguri' },
              { name: 'Durgapur', href: '/west-bengal/durgapur' },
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
        eyebrow="Hourly Package Fit"
        heading="Which Kolkata local package fits your schedule?"
        intro="All local city packages include vehicle, fuel, AC, and chauffeur waiting across Salt Lake, New Town, Howrah & South Kolkata."
        bgClass="bg-[#fbf8f1]"
        rules={[
          {
            scenario: 'Quick hospital consultation, airport errand or 2 nearby stops',
            recommendation: 'Book the 4 Hours / 40 Km package — fits SSKM, AMRI, Apollo Gleneagles, or Salt Lake errands with zero idle re-booking.',
            href: '/fare-chart',
            actionLabel: 'Quote 4hr / 40km cab',
            keyFact: '4 Hrs / 40 Km',
          },
          {
            scenario: 'Business meetings across Sector V, New Town & Park Street',
            recommendation: 'Select 8 Hours / 80 Km or 10 Hours / 100 Km for full-day office coverage, client lunches, and mall stops.',
            href: '/kolkata',
            actionLabel: 'See 12 Kolkata zones',
            keyFact: '8h/80km · 10h/100km',
          },
          {
            scenario: 'Full-day Puja pandal hopping or extended North/South suburbs',
            recommendation: 'Pick the 12 Hours / 120 Km package covering Barasat, Barrackpore, Howrah, and Garia with flat surge-free rates.',
            href: '/kolkata-cab-vs-ola-uber',
            actionLabel: 'Compare no-surge rates',
            keyFact: '12 Hrs / 120 Km',
          },
        ]}
      />

      <RelatedGuides guides={getGuidesForService('local-taxi')} heading="Kolkata local cab & fare guides" />

      <section className="py-14 lg:py-20 bg-[#0b1216] text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <span className="nk-eyebrow nk-eyebrow-light mb-3">15–20 Min Pickup</span>
          <h2 className="nk-display text-2xl sm:text-3xl md:text-4xl mb-3">Stuck Somewhere in Kolkata? Reserve an Instant Cab!</h2>
          <p className="text-white/60 mb-7 text-sm sm:text-base max-w-xl mx-auto">Local taxi at your doorstep across Kolkata — hospital, airport, shopping, office. No surge, no waiting.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center justify-center gap-2 px-7 py-4 btn-primary text-sm uppercase tracking-wider">
              <Phone size={18} /> {BUSINESS.phoneDisplay}
            </a>
            <a href={`${BUSINESS.whatsappLink}?text=${encodeURIComponent('Hi! I would like a local taxi quote.')}`} className="nk-mono inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#1f8a54] hover:bg-[#177045] text-white font-bold rounded-lg text-sm uppercase tracking-wider transition-colors">
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
