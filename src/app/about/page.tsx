import { Shield, Users, Phone, Heart, Building, CheckCircle, TrendingUp, MapPin, Globe, Rss, Star } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import HeroBanner from '@/components/HeroBanner';
import { BUSINESS } from '@/lib/data';
import { generateAboutMetadata, generateAboutPageSchema, generateBreadcrumbSchema, generateFaqSchema, generateWebPageSchema, generateAboutPersonSchema, generateSpeakableSchema, generateOperationsDatasetSchema } from '@/lib/seo';
import FAQSection from '@/components/FAQSection';
import QuickAnswerBox from '@/components/QuickAnswerBox';
import GeoCitationBlock from '@/components/GeoCitationBlock';
import BrandMentionProfile from '@/components/BrandMentionProfile';
import GoogleMapEmbed from '@/components/GoogleMapEmbed';

export const dynamic = 'force-static';
export const revalidate = false;
export const metadata = generateAboutMetadata();

const faqItems = [
  { question: 'Why does NK Cab & Taxi not use surge pricing?', answer: `Surge pricing was rejected as a business model when ${BUSINESS.name} was founded. The founding logic was simple: a passenger booking an airport cab at 5 AM during a storm needs reliable transport the most — penalizing them with 2.5x fares is the opposite of good service. Our no-surge commitment means your quotation is not inflated by demand, whether it's Durga Puja night, a monsoon afternoon, or a regular Tuesday.` },
  { question: 'How are NK Cab & Taxi drivers selected?', answer: `Every ${BUSINESS.name} driver goes through: (1) Police verification and background check, (2) Valid commercial driving licence with minimum 5 years experience, (3) Vehicle inspection for roadworthiness, insurance, and documentation compliance, (4) Personal interview with our operations team. We do not onboard drivers anonymously through an app — we know every driver in our network personally.` },
  { question: 'Can NK Cab & Taxi handle group bookings for 15–20 passengers?', answer: `Yes. Our Tempo Traveller fleet (12-seat and 17-seat vehicles) handles group bookings for corporate events, wedding guest transport, school/college trips, and pilgrimages. For groups above 20, we provide multiple coordinated vehicles. Call ${BUSINESS.phone} for a group quotation — we offer group discounts.` },
  { question: 'Does NK Cab & Taxi operate on public holidays and festival days?', answer: `Yes — 24/7, 365 days. We operate on all public holidays including Durga Puja (all 5 days), Diwali, Eid, Christmas, and all state-specific holidays in West Bengal, Jharkhand, and Odisha. Importantly, our quotes do NOT increase on holidays — the same approach applies on Mahalaya morning as on any regular day.` },
  { question: 'What is NK Cab & Taxi\'s service area?', answer: `Our primary coverage: Kolkata (all 141 wards + Howrah, Bidhannagar, Rajarhat), Ranchi, Jamshedpur, Dhanbad, Bhubaneswar, Puri, and 80+ cities across West Bengal, Jharkhand, Odisha, Bihar, and Uttar Pradesh. For outstation routes, we connect 500+ city pairs. Airport transfer at CCU (Kolkata), IXR (Ranchi), BBI (Bhubaneswar).` },
];

const milestones = [
  { year: '2019', title: 'Launched', desc: 'Started operations in Kolkata, West Bengal with a small fleet of 5 vehicles, focused on outstation cab service.' },
  { year: '2020', title: 'Entered Three States', desc: 'Extended service to Jharkhand and Odisha, covering 30+ cities from our Kolkata hub.' },
  { year: '2021', title: '1,000 Riders Reached', desc: 'Crossed 1,000 happy customers milestone with 4.8★ average rating. Launched airport transfer service.' },
  { year: '2022', title: 'Corporate & Wedding Lines', desc: 'Launched dedicated corporate car rental and wedding car rental services with expanded fleet.' },
  { year: '2023', title: 'A Wider Network', desc: 'Expanded to 80+ cities across Jharkhand, West Bengal, Odisha, Bihar, and Uttar Pradesh. Launched Tempo Traveller and luxury segments.' },
  { year: '2024', title: '5,000+ Riders Served', desc: 'Serving 5,000+ customers across 80+ cities. Focused on Kolkata, Ranchi, Jamshedpur & East India.' },
];

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateAboutPageSchema()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema([{ name: 'Home', url: `${BUSINESS.domain}/` }, { name: 'About Us', url: `${BUSINESS.domain}/about/` }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFaqSchema(faqItems)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(generateWebPageSchema(
          'About NK Cab & Taxi',
          'Who we are at NK Cab & Taxi — dependable cab operator across West Bengal, Jharkhand & Odisha, in business since 2019.',
          `${BUSINESS.domain}/about/`,
          'AboutPage'
        ))
      }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateAboutPersonSchema()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSpeakableSchema('/about/', `About ${BUSINESS.name}`)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateOperationsDatasetSchema()) }} />

      {/* Hero */}
      <section className="relative text-white py-14 lg:py-20 overflow-hidden">
        <HeroBanner hideDots />
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <Breadcrumbs items={[{ name: 'About Us', href: '/about' }]} light />
          <span className="nk-eyebrow nk-eyebrow-light mt-4 mb-3">Since {BUSINESS.foundYear}</span>
          <h1 className="nk-display text-4xl md:text-5xl lg:text-6xl mb-4 max-w-2xl">About <span className="italic text-gradient-light">{BUSINESS.name}</span></h1>
          <p className="text-white/70 text-lg max-w-2xl">{BUSINESS.tagline} — a reliable cab &amp; taxi partner for East India. Vetted chauffeurs, air-conditioned cars, transparent pricing.</p>
        </div>
      </section>

      {/* Stats band */}
      <section className="py-12 bg-[#101c24] text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 border-t border-l border-white/10">
            {[
              { value: `${new Date().getFullYear() - BUSINESS.foundYear}+`, label: 'Years on the road' },
              { value: '5,000+', label: 'Riders served' },
              { value: '80+', label: 'Cities on the map' },
              { value: '4.8★', label: 'Customer rating' },
            ].map((stat, i) => (
              <div key={i} className="border-r border-b border-white/10 p-4 sm:p-8">
                <p className="nk-display text-3xl sm:text-5xl text-[#fcd34d] leading-none">{stat.value}</p>
                <p className="nk-mono text-[10px] uppercase tracking-wider text-white/50 mt-3">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who we are */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="mb-10">
            <QuickAnswerBox
              voiceQuery='Say: "Who operates NK Cab and Taxi in Kolkata?"'
              question={`Who operates ${BUSINESS.name} and what guarantees apply to every booking?`}
              answer={`${BUSINESS.name} is a direct-dispatch East India cab operator founded in Kolkata in ${BUSINESS.foundYear}, serving 119 cities across 5 states with police-verified chauffeurs, AC vehicles, upfront surge-free quotations, live airport flight tracking, and 24-hour GST billing.`}
              facts={[
                { label: 'Operating Since', value: `${BUSINESS.foundYear}` },
                { label: 'Network', value: '5 States · 119 Cities' },
                { label: 'Surge Pricing', value: 'Never Used' },
                { label: 'Rating', value: '4.8★ (5,000+ Trips)' },
              ]}
            />
          </div>
          <span className="nk-eyebrow mb-3">Who we are</span>
          <h2 className="nk-display text-2xl md:text-4xl text-[#101c24] mb-6">A better way to travel — since {BUSINESS.foundYear}</h2>
          <div className="nk-rule mb-6" />
          <div className="space-y-4 text-[#14202b]/70 leading-relaxed">
            <p className="voice-summary"><strong>{BUSINESS.name}</strong> started in {BUSINESS.foundYear} from a simple frustration: cab booking in Kolkata was unpredictable. App-based services surged prices during the exact moments people needed reliable transport most — storms, festivals, early morning flights. Yellow taxis negotiated fares at the passenger&apos;s disadvantage. NK Cab &amp; Taxi was built around one founding principle: <strong>no surge, always.</strong></p>
            <p>What started as a Kolkata outstation service with 5 vehicles has grown into a multi-state operation covering 80+ cities across West Bengal, Jharkhand, Odisha, Bihar, and Uttar Pradesh. Our operational hubs in Kolkata, Ranchi, and Jamshedpur allow us to provide both local taxi service and long-distance outstation cabs without compromising on response time or driver quality.</p>
            <p>We operate 7 service categories: local taxi (hourly), outstation one-way, outstation round trip, airport transfer, railway station pickup, wedding car rental, and corporate fleet management. Every service runs on the same no-surge, personalised-quotation promise that defines the brand.</p>
            <p>Our fleet ranges from AC Sedans (Swift Dzire, Honda Amaze) to SUVs (Ertiga, Innova) to Innova Crysta, Tempo Traveller (12–17 seater), and luxury vehicles (Fortuner). All vehicles carry valid fitness certificates, insurance, and commercial registration. Drivers hold valid commercial licences with police verification.</p>
          </div>

          {/* Philosophy */}
          <div className="mt-10 p-6 lg:p-8 bg-[#14312c] rounded-lg text-white relative overflow-hidden">
            <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '18px 18px' }} />
            <div className="relative">
              <span className="nk-eyebrow nk-eyebrow-light mb-3">Our founding philosophy</span>
              <h3 className="nk-display text-xl md:text-2xl text-white mb-4">Why we reject surge pricing</h3>
              <div className="space-y-3 text-white/70 text-sm leading-relaxed">
                <p>When Durga Puja begins and everyone needs a cab simultaneously — that&apos;s when a surge algorithm raises prices 2–3x. But that&apos;s also exactly when Kolkata families need reliable transport the most. We believe charging more when passengers have fewer alternatives is not service; it&apos;s exploitation.</p>
                <p>NK Cab &amp; Taxi has never used surge pricing since {BUSINESS.foundYear} — not during Ashtami night, not during monsoon storms, not during New Year&apos;s Eve. Passengers can <strong className="text-white">predict their travel cost in advance</strong> — which is what genuine planning requires.</p>
              </div>
            </div>
          </div>

          {/* Commitments */}
          <div className="mt-10">
            <h3 className="nk-display text-xl text-[#101c24] mb-4">What we commit to on every booking</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                'Driver dispatched with name & vehicle number within 2 minutes',
                'Quote confirmed upfront — no changes after booking',
                'Driver arrives 10–15 minutes before scheduled time',
                'Token advance confirms vehicle & driver dispatch (adjusted in final bill)',
                'Toll and parking receipts shown — no markup',
                'Flight tracking for all airport pickup bookings',
                'Driver accommodation included in multi-day round trips',
                'GST invoice within 24 hours for corporate bookings',
              ].map((point, i) => (
                <div key={i} className="flex items-center gap-2.5 text-sm text-[#14202b]/70 p-3 border border-[rgba(16,28,36,0.1)] rounded bg-[#fbf8f1]">
                  <CheckCircle size={15} className="text-[#1f8a54] shrink-0" />
                  {point}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 lg:py-20 bg-[#f4efe6]">
        <div className="max-w-4xl mx-auto px-4">
          <span className="nk-eyebrow mb-3">What we offer</span>
          <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-8">Across Kolkata, Ranchi &amp; East India</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: <MapPin size={22} />, title: 'City taxi Kolkata', desc: 'Hourly hire for sightseeing, shopping, hospital visits, and functions in Kolkata.' },
              { icon: <Shield size={22} />, title: 'Outstation rides', desc: 'Intercity travel from Kolkata to 80+ cities, one-way or round trip.' },
              { icon: <TrendingUp size={22} />, title: 'One-way trips', desc: 'Bill only for the outward leg — the most budget-friendly way to travel point to point.' },
              { icon: <Users size={22} />, title: 'Airport pickups', desc: 'Pickups and drops at Netaji Subhash Airport (CCU) with flight tracking and 24/7 availability.' },
              { icon: <Heart size={22} />, title: 'Wedding fleet', desc: 'Decorated Innova Crysta, Fortuner, and luxury cars for baraat, vidaai, and functions.' },
              { icon: <Building size={22} />, title: 'Corporate fleet', desc: 'Staff transport, client meetings, monthly contracts, and GST invoices for businesses.' },
            ].map((item, i) => (
              <div key={i} className="nk-ticket group p-6 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_rgba(16,28,36,0.1)] transition-all" style={{ borderTop: '3px solid #9f1239' }}>
                <span className="w-11 h-11 bg-[#101c24] text-white rounded grid place-items-center mb-4 group-hover:bg-[#9f1239] transition-colors">{item.icon}</span>
                <h3 className="nk-display text-lg text-[#101c24] mb-2">{item.title}</h3>
                <p className="text-[#14202b]/55 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <span className="nk-eyebrow mb-3">The road so far</span>
          <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-8">Milestones since {BUSINESS.foundYear}</h2>
          <div className="relative border-l border-[rgba(16,28,36,0.16)] ml-2">
            {milestones.map((m, i) => (
              <div key={i} className="relative pl-8 pb-8">
                <span className="absolute -left-[7px] top-1 w-3.5 h-3.5 rounded-full bg-[#9f1239] border-2 border-white" />
                <span className="nk-mono text-[11px] uppercase tracking-wider text-[#881337] font-bold">{m.year}</span>
                <h3 className="nk-display text-lg text-[#101c24] mt-1 mb-1">{m.title}</h3>
                <p className="text-[#14202b]/60 text-sm leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial & Verification Standards */}
      <section id="editorial-standards" className="py-12 bg-[#f4efe6] border-t border-[rgba(16,28,36,0.08)]" aria-label="Editorial and data verification standards">
        <div className="max-w-4xl mx-auto px-4">
          <span className="nk-eyebrow mb-2">Verification &amp; transparency policy</span>
          <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-4">How our route, fleet, and fare data is verified</h2>
          <p className="text-sm md:text-base text-[#14202b]/75 leading-relaxed mb-4">
            Every road distance, travel duration, airport zone distance, and fare rule published on {BUSINESS.name} is compiled from direct East India dispatch operations conducted since {BUSINESS.foundYear}, backed by commercial RTO vehicle records, highway toll receipts billed at actuals, and AAI terminal pickup procedures. We do not use automated surge multipliers or estimated third-party aggregator markups.
          </p>
          <GeoCitationBlock
            title="Primary dataset & attribution specification"
            sourcePath="/about/"
            stats={[
              { label: 'Operating States', value: '5 States' },
              { label: 'Cities Covered', value: '119 Cities' },
              { label: 'Flagship Routes', value: '48 Corridors' },
              { label: 'Surge Pricing', value: 'Zero (Since 2019)' },
            ]}
            methodology="Compiled directly from NK Cab & Taxi dispatch logs across Kolkata, Ranchi, Jamshedpur, Bhubaneswar, and Patna covering 4hr/8hr/10hr/12hr local packages, directional one-way highway corridors, and police-verified commercial chauffeur rosters."
            citationLabel={`${BUSINESS.name} (${BUSINESS.domain}/about/#editorial-standards) — Verified East India Cab Operations Record (2019–2026)`}
          />
        </div>
      </section>

      {/* Official NAP & Partner Citation Block */}
      <section className="py-12 bg-white border-t border-[rgba(16,28,36,0.08)]" aria-label="Official business details">
        <div className="max-w-4xl mx-auto px-4">
          <div className="nk-ticket p-6 sm:p-8" style={{ borderTop: '3px solid #9f1239' }}>
            <span className="nk-eyebrow mb-2">Verified business profile</span>
            <h2 className="nk-display text-2xl text-[#101c24] mb-4">Official directory &amp; partner details (NAP)</h2>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="bg-[#f4efe6] rounded-lg p-3.5">
                <dt className="nk-mono text-[10px] uppercase tracking-wider text-[#881337] font-bold mb-1">Registered Name</dt>
                <dd className="font-semibold text-[#101c24]">{BUSINESS.name}</dd>
              </div>
              <div className="bg-[#f4efe6] rounded-lg p-3.5">
                <dt className="nk-mono text-[10px] uppercase tracking-wider text-[#881337] font-bold mb-1">24/7 Dispatch Line</dt>
                <dd><a href={`tel:${BUSINESS.phone}`} className="font-semibold text-[#101c24] hover:text-[#881337]">{BUSINESS.phoneDisplay}</a> · {BUSINESS.email}</dd>
              </div>
              <div className="bg-[#f4efe6] rounded-lg p-3.5">
                <dt className="nk-mono text-[10px] uppercase tracking-wider text-[#881337] font-bold mb-1">Dispatch Base</dt>
                <dd className="text-[#14202b]/80">Salt Lake Sector V Area, Kolkata, West Bengal 700091, India</dd>
              </div>
              <div className="bg-[#f4efe6] rounded-lg p-3.5">
                <dt className="nk-mono text-[10px] uppercase tracking-wider text-[#881337] font-bold mb-1">Public Feeds &amp; Reviews</dt>
                <dd className="flex flex-wrap gap-3 pt-0.5">
                  <a href={BUSINESS.gbpReviewLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold text-[#881337] hover:underline">
                    <Star size={12} /> Google Reviews
                  </a>
                  <a href={`${BUSINESS.domain}/`} className="inline-flex items-center gap-1 text-xs font-semibold text-[#101c24] hover:underline">
                    <Globe size={12} /> Official Website
                  </a>
                  <a href="/feed.xml" className="inline-flex items-center gap-1 text-xs font-semibold text-[#101c24] hover:underline">
                    <Rss size={12} /> RSS Feed
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <BrandMentionProfile bgClass="bg-white" />

      {/* FAQ */}
      <section className="py-16 lg:py-20 bg-[#f4efe6]">
        <div className="max-w-4xl mx-auto px-4">
          <FAQSection faqs={faqItems} title={`About ${BUSINESS.name} — common questions`} />
        </div>
      </section>

      <GoogleMapEmbed />

      {/* CTA */}
      <section className="py-16 lg:py-24 bg-[#0b1216]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="nk-eyebrow nk-eyebrow-light mb-4">Upfront. Verified. Instant.</span>
          <h2 className="nk-display text-3xl md:text-5xl text-white mb-4">No surge. No surprises.</h2>
          <p className="text-white/50 mb-8 max-w-lg mx-auto">Book your cab across East India and know exactly what you&apos;ll pay before you travel.</p>
          <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center gap-2 px-7 py-4 btn-primary text-sm uppercase tracking-wider">
            <Phone size={18} /> Call {BUSINESS.phoneDisplay}
          </a>
        </div>
      </section>
    </>
  );
}