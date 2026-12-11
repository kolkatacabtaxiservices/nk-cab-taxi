import { Metadata } from 'next';
import Link from 'next/link';
import { Phone, MapPin, Clock, Car, ArrowRight, Route, Shield, CreditCard, Star } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import HeroBanner from '@/components/HeroBanner';
import QuickAnswerBox from '@/components/QuickAnswerBox';
import AioKeyTakeaways from '@/components/AioKeyTakeaways';
import GeoCitationBlock from '@/components/GeoCitationBlock';
import BookingForm from '@/components/BookingForm';
import FAQSection from '@/components/FAQSection';
import GoogleMapEmbed from '@/components/GoogleMapEmbed';
import RelatedGuides from '@/components/RelatedGuides';
import { BUSINESS, getVehicles } from '@/lib/data';
import { generateFaqSchema, generateBreadcrumbSchema, generateEnhancedRouteSchema, generateSpeakableSchema, HERO_BANNER_IMAGES } from '@/lib/seo';
import { getGuidesForRoute } from '@/lib/topicalClusters';

const DISTANCE = 270;
const DURATION = '4-5';
const VIA = ['Baharagora', 'Kharagpur', 'Kolaghat', 'NH 16'];

export const dynamic = 'force-static';
export const revalidate = false;

export const metadata: Metadata = {
  title: { absolute: `Jamshedpur to Kolkata Cab | One-Way & Round Trip | NK Cab` },
  description: `Book a 24/7 Jamshedpur to Kolkata AC cab via NH 16 (${DISTANCE} km, ${DURATION} hrs). One-way drops, round trips & CCU airport transfers. Call ${BUSINESS.phone}.`,
  openGraph: {
    title: `Jamshedpur to Kolkata Taxi | ${BUSINESS.name}`,
    description: `Reserve your Jamshedpur to Kolkata ride. ${DISTANCE} km, AC vehicles. One-way and round trip. Call ${BUSINESS.phone}`,
    type: 'website',
    siteName: BUSINESS.name,
    url: `${BUSINESS.domain}/jamshedpur-to-kolkata-cab/`,
    locale: 'en_IN',
    images: [{ url: HERO_BANNER_IMAGES.default.url, width: HERO_BANNER_IMAGES.default.width, height: HERO_BANNER_IMAGES.default.height, alt: 'Jamshedpur to Kolkata cab booking with NK Cab & Taxi' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Jamshedpur to Kolkata Taxi`,
    description: `Jamshedpur to Kolkata taxi reserved in minutes. ${DISTANCE} km, AC vehicles. Call ${BUSINESS.phone}`,
    images: [HERO_BANNER_IMAGES.default.url],
  },
  alternates: {
    canonical: `${BUSINESS.domain}/jamshedpur-to-kolkata-cab/`,
  },
  other: {
    thumbnail: HERO_BANNER_IMAGES.default.url,
  },
};

const faqs = [
  { question: 'How much does a Jamshedpur to Kolkata cab cost?', answer: `Jamshedpur to Kolkata cab fares depend on your vehicle category — Sedan (Swift Dzire or Honda Amaze), SUV (Ertiga or Innova Crysta), or Tempo Traveller — and whether you choose one-way drop or return billing. Call or message ${BUSINESS.phone} on WhatsApp for an exact upfront quote; tolls and parking are billed separately at actuals.` },
  { question: 'What is the road distance between Jamshedpur and Kolkata?', answer: `Driving over NH 16, the gap between Jamshedpur and Kolkata is ${DISTANCE} km. The ride normally takes around ${DURATION} hours, passing Baharagora, Kharagpur, and Kolaghat en route.` },
  { question: 'Can I take a one-way cab from Jamshedpur to Kolkata?', answer: `Certainly. On a one-way sedan from Jamshedpur to Kolkata you pay for a single leg only, with no return fare. WhatsApp us for a quote, or dial ${BUSINESS.phone} to reserve it.` },
  { question: 'Which is the most budget-friendly cab option on this route?', answer: `Our Sedan (Swift Dzire) is the lowest-cost option, covering fuel and driver charges with nothing hidden. WhatsApp ${BUSINESS.phone} for the exact fare and to book.` },
  { question: 'Do you run cabs from Tatanagar to Kolkata?', answer: `Absolutely — Tatanagar (Jamshedpur) to Kolkata rides run round the clock. We collect you from Tatanagar Junction, Jubilee Park, Bistupur, Sakchi, or wherever you are in Jamshedpur. Message us on WhatsApp for a fare quote.` },
  { question: 'Can you drop me at Kolkata Airport from Jamshedpur?', answer: 'Yes — we serve Kolkata Airport (CCU) from Jamshedpur over 285 km. You are dropped straight at the departure gate, perfect for flight connections. WhatsApp us for the exact fare.' },
  { question: 'Do you offer a Jamshedpur to Howrah ride?', answer: 'Yes — Howrah-bound cabs from Jamshedpur deliver you at Howrah Station or anywhere in Howrah. The NH 16 route takes roughly 4 hours. Get a quote on WhatsApp for the best fare.' },
  { question: 'Do you accommodate group travel on this route?', answer: `For larger parties we provide Tempo Travellers (12-17 seats). Extra sedans and SUVs can be lined up for weddings, office teams, and family outings. WhatsApp ${BUSINESS.phone} for a group quote.` },
  { question: 'Can I travel overnight from Jamshedpur to Kolkata?', answer: 'Our fleet never stops — late-night and pre-dawn departures run without any extra fee, and every chauffeur knows NH 16 thoroughly.' },
  { question: 'Which payment options do you accept?', answer: `We take cash, UPI (Google Pay, Paytm, PhonePe), debit/credit cards, and online bank transfers. GST invoices are issued for business bookings.` },
];

const relatedRoutes = [
  { name: 'Kolkata to Jamshedpur', slug: 'kolkata-to-jamshedpur', distance: 270 },
  { name: 'Jamshedpur to Ranchi', slug: 'jamshedpur-to-ranchi', distance: 140 },
  { name: 'Jamshedpur to Dhanbad', slug: 'jamshedpur-to-dhanbad', distance: 170 },
  { name: 'Jamshedpur to Bokaro', slug: 'jamshedpur-to-bokaro', distance: 130 },
  { name: 'Jamshedpur to Patna', slug: 'jamshedpur-to-patna', distance: 427 },
  { name: 'Jamshedpur to Howrah', slug: 'jamshedpur-to-howrah', distance: 260 },
  { name: 'Ranchi to Kolkata', slug: 'ranchi-to-kolkata', distance: 410 },
  { name: 'Jamshedpur to Kolkata Airport', slug: 'jamshedpur-to-kolkata-airport', distance: 285 },
];

const advantages = [
  { icon: <CreditCard size={20} />, title: 'Lowest fare', desc: 'Get a quote on WhatsApp. Nothing to pay on return.' },
  { icon: <Shield size={20} />, title: 'Safe and dependable', desc: 'Screened chauffeurs. GPS-monitored cars.' },
  { icon: <Clock size={20} />, title: 'Round-the-clock', desc: 'Mornings, evenings, late nights — we are always on.' },
  { icon: <Star size={20} />, title: 'Many pickup spots', desc: 'Tatanagar, Bistupur, Sakchi, Telco, Sonari, Kadma and more.' },
];

export default function JamshedpurToKolkataCabPage() {
  const vehicles = getVehicles();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateEnhancedRouteSchema('Jamshedpur', 'Kolkata', DISTANCE, DURATION, 'jamshedpur-to-kolkata', `${BUSINESS.domain}/jamshedpur-to-kolkata-cab/`, VIA)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSpeakableSchema('/jamshedpur-to-kolkata-cab/', 'Jamshedpur to Kolkata Cab Service')) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFaqSchema(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(generateBreadcrumbSchema([
          { name: 'Home', url: `${BUSINESS.domain}/` },
          { name: 'Jamshedpur to Kolkata Cab', url: `${BUSINESS.domain}/jamshedpur-to-kolkata-cab/` },
        ]))
      }} />

      {/* Hero */}
      <section className="relative text-white py-12 lg:py-16 overflow-hidden">
        <HeroBanner hideDots />
        <div className="relative z-10 max-w-5xl mx-auto px-4">
          <Breadcrumbs items={[{ name: 'Jamshedpur to Kolkata Cab', href: '/jamshedpur-to-kolkata-cab' }]} light />
          <span className="nk-eyebrow nk-eyebrow-light mt-4 mb-3">Flagship route</span>
          <h1 className="nk-display text-4xl md:text-5xl lg:text-6xl mb-4 max-w-3xl">
            Jamshedpur to Kolkata <span className="italic text-gradient-light">cab &amp; taxi hire</span>
          </h1>
          <p className="text-white/70 max-w-2xl mb-6">
            Reserve an economical one-way or round-trip cab from Jamshedpur to Kolkata. {DISTANCE} km, roughly {DURATION}
            hours, at competitive rates. Available around the clock.
          </p>
          <div className="flex flex-wrap gap-3 nk-mono text-[10px] uppercase tracking-wider">
            <span className="flex items-center gap-1.5 border border-white/20 bg-white/5 px-3 py-1.5 rounded"><MapPin size={13} /> {DISTANCE} km</span>
            <span className="flex items-center gap-1.5 border border-white/20 bg-white/5 px-3 py-1.5 rounded"><Clock size={13} /> {DURATION} hours</span>
            <span className="flex items-center gap-1.5 border border-white/20 bg-white/5 px-3 py-1.5 rounded"><Route size={13} /> Route: {VIA.join(', ')}</span>
            <span className="flex items-center gap-1.5 border border-[#f59e0b]/40 bg-[#f59e0b]/15 px-3 py-1.5 rounded text-[#fcd34d]"><Car size={13} /> Quote on WhatsApp</span>
          </div>
          <div className="flex flex-wrap gap-3 mt-6">
            <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center gap-2 px-6 py-3.5 btn-primary text-sm uppercase tracking-wider">
              <Phone size={16} /> {BUSINESS.phoneDisplay}
            </a>
            <a href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent('Hello! I need a cab from Jamshedpur to Kolkata. Please send me the fare details.')}`} target="_blank" rel="noopener noreferrer" className="nk-mono inline-flex items-center gap-2 px-6 py-3.5 bg-[#1f8a54] hover:bg-[#177045] text-white font-bold rounded-lg text-sm uppercase tracking-wider">
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Vehicle options */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <span className="nk-eyebrow mb-3">Options</span>
          <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-6">Jamshedpur to Kolkata cab options</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {vehicles.slice(0, 4).map((v) => (
              <div key={v.id} className="nk-ticket p-5 text-center">
                <h3 className="nk-display text-lg text-[#101c24] mb-1">{v.name}</h3>
                <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/40 mb-3">{v.models.slice(0, 2).join(', ')}</p>
                <p className="nk-mono text-xs font-bold text-[#881337] uppercase tracking-wider mb-1">Quote on WhatsApp</p>
                <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/45">One-way · {DISTANCE} km</p>
              </div>
            ))}
          </div>
          <div className="nk-ticket p-5 mt-4 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ borderTop: '3px solid #1f8a54' }}>
            <div>
              <h3 className="nk-display text-lg text-[#101c24]">Lowest fare promise</h3>
              <p className="text-[#14202b]/60 text-sm">Upfront rates with no surprise costs. Toll and parking billed separately.</p>
            </div>
            <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center gap-2 px-6 py-3 btn-primary text-xs uppercase tracking-wider whitespace-nowrap">
              <Phone size={15} /> Book on {BUSINESS.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 lg:py-16 bg-[#f4efe6]">
        <div className="max-w-4xl mx-auto px-4">
          <div className="mb-8">
            <QuickAnswerBox
              voiceQuery='Say: "Book a taxi from Jamshedpur to Kolkata"'
              question="What is the distance and travel time from Jamshedpur to Kolkata by taxi?"
              answer={`Jamshedpur (Tatanagar) to Kolkata is ${DISTANCE} km via NH 18 and NH 16 through Baharagora, Kharagpur, and Kolaghat, taking ${DURATION} hours by AC cab. Direct drops to Howrah Station and Kolkata Airport (CCU, ~285 km) run 24/7 with zero night surcharge.`}
              facts={[
                { label: 'City Distance', value: `${DISTANCE} km` },
                { label: 'CCU Airport', value: '285 km' },
                { label: 'Drive Time', value: `${DURATION} hours` },
                { label: 'Pickups', value: 'Bistupur · Sakchi · Telco' },
              ]}
            />
          </div>

          <span className="nk-eyebrow mb-3">Travel guide</span>
          <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-5">Jamshedpur to Kolkata cab — the complete guide</h2>

          <div className="nk-ticket p-5 mb-6">
            <h3 className="nk-mono text-[11px] uppercase tracking-wider text-[#881337] mb-4">Quick facts — route</h3>
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { dt: 'Distance', dd: `${DISTANCE} km` },
                { dt: 'Travel time', dd: `${DURATION} hrs` },
                { dt: 'Sedan', dd: 'Get quote' },
                { dt: 'SUV', dd: 'Get quote' },
              ].map((f) => (
                <div key={f.dt} className="bg-[#f4efe6] rounded-lg p-3">
                  <dt className="nk-mono text-[9px] uppercase tracking-wider text-[#14202b]/40 mb-1">{f.dt}</dt>
                  <dd className="nk-display text-base text-[#101c24]">{f.dd}</dd>
                </div>
              ))}
            </dl>
            <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/50 mt-4">
              Suggested route: Jamshedpur → Baharagora → Kharagpur → Kolaghat → Kolkata (NH 18 and NH 16)
            </p>
            <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/50 mt-1">
              Always-on help: <a href={`tel:${BUSINESS.phone}`} className="text-[#881337] font-bold">{BUSINESS.phone}</a> — fixed fares, no surge pricing, ever.
            </p>
          </div>

          <p className="text-[#14202b]/75 leading-relaxed mb-4">
            Searching for the <strong className="text-[#101c24]">best cab from Jamshedpur to Kolkata</strong>? {BUSINESS.name} is a dependable, budget-friendly option connecting Jamshedpur (Tatanagar) with Kolkata. Be it a <strong className="text-[#101c24]">one-way taxi from Jamshedpur to Kolkata</strong>, a round trip, or a direct ride to Kolkata Airport or Howrah Station — you get a <strong className="text-[#101c24]">value-for-money cab</strong> with air-conditioned cars and veteran highway drivers.
          </p>
          <p className="text-[#14202b]/75 leading-relaxed mb-6">
            The <strong className="text-[#101c24]">Jamshedpur to Kolkata distance is {DISTANCE} km</strong> along NH 16. Cabs roll through Baharagora, Kharagpur, and Kolaghat on the approach to Kolkata. Expect about {DURATION} hours inside spotless, well-kept AC vehicles steered by drivers familiar with every mile of this corridor.
          </p>

          <h3 className="nk-display text-xl text-[#101c24] mb-3">Jamshedpur to Kolkata one-way taxi</h3>
          <p className="text-[#14202b]/75 leading-relaxed mb-4">
            Our <strong className="text-[#101c24]">Jamshedpur to Kolkata one-way cab</strong> is the thriftiest way to move between these cities. You pay for the single leg only — no return charges, nothing concealed. WhatsApp us for the exact fare. Pickups happen anywhere in Jamshedpur: Tatanagar Junction, Bistupur, Sakchi, Telco, Sonari, Kadma, Adityapur, or Gamharia.
          </p>

          <h3 className="nk-display text-xl text-[#101c24] mt-6 mb-3">Direct cabs to Kolkata airport or Howrah</h3>
          <p className="text-[#14202b]/75 leading-relaxed mb-4">
            Have a flight or train to board? Book a direct <strong className="text-[#101c24]">Jamshedpur to Kolkata Airport (CCU)</strong> cab or a <strong className="text-[#101c24]">Jamshedpur to Howrah Station</strong> ride — WhatsApp us for the fare and we will confirm your booking. Dawn departures are available so you never miss an early connection.
          </p>

          <h3 className="nk-display text-xl text-[#101c24] mt-6 mb-3">Route stops — NH 16</h3>
          <div className="flex flex-wrap items-center gap-2 mb-6">
            {['Jamshedpur (Tatanagar)', 'Baharagora', 'Kharagpur', 'Kolaghat', 'Kolkata'].map((stop, i, arr) => (
              <span key={stop} className="flex items-center gap-1">
                <span className="px-3 py-1.5 bg-white border border-[rgba(16,28,36,0.12)] rounded-full nk-mono text-[10px] uppercase tracking-wider text-[#101c24]">{stop}</span>
                {i < arr.length - 1 && <ArrowRight size={14} className="text-[#9f1239]" />}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
            {advantages.map((a, i) => (
              <div key={i} className="nk-ticket p-4 flex gap-3">
                <span className="inline-flex w-9 h-9 bg-[#101c24] text-[#f59e0b] rounded items-center justify-center shrink-0">{a.icon}</span>
                <div>
                  <h4 className="nk-display text-base text-[#101c24] mb-1">{a.title}</h4>
                  <p className="text-[#14202b]/60 text-sm">{a.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <AioKeyTakeaways
            title="Jamshedpur to Kolkata key cab facts"
            items={[
              { label: 'Road corridor', value: `${DISTANCE} km (285 km to CCU Airport) via NH 18 & NH 16 through Baharagora, Kharagpur & Kolaghat.` },
              { label: 'Jamshedpur hubs', value: 'Doorstep pickups from Tatanagar Junction, Bistupur, Sakchi, Telco, Sonari, Kadma & Adityapur.' },
              { label: 'Billing model', value: 'Single-direction one-way fare with zero night surcharge and corporate GST invoice option.' },
            ]}
          />
          <GeoCitationBlock
            title="Jamshedpur–Kolkata corridor citation"
            sourcePath="/jamshedpur-to-kolkata-cab/"
            stats={[
              { label: 'Distance', value: `${DISTANCE} km` },
              { label: 'CCU Drop', value: '285 km' },
              { label: 'Travel Time', value: `${DURATION} hrs` },
              { label: 'Night Surcharge', value: 'Zero' },
            ]}
            methodology="Distance and 4–5 hour NH 18/NH 16 drive time between Tatanagar/Jamshedpur zones and Kolkata/Howrah/CCU Airport are compiled from active two-way East India chauffeur logs."
          />
        </div>
      </section>

      {/* Related routes */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <span className="nk-eyebrow mb-3">Related routes</span>
          <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-4">Other routes from Jamshedpur &amp; Kolkata</h2>
          <Link href="/kolkata-to-jamshedpur-cab" className="nk-ticket group flex items-center gap-2.5 p-4 mb-6 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_rgba(16,28,36,0.12)] transition-all">
            <span className="nk-mono shrink-0 w-8 h-8 bg-[#101c24] text-white rounded grid place-items-center group-hover:bg-[#9f1239] transition-colors"><ArrowRight size={14} /></span>
            <div>
              <p className="nk-mono font-semibold text-[#101c24] text-sm">Reverse route: Kolkata → Jamshedpur cab</p>
              <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/45">CCU Airport, Salt Lake &amp; Howrah pickups to Jamshedpur</p>
            </div>
          </Link>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {relatedRoutes.map((route) => {
              const href = route.slug === 'kolkata-to-jamshedpur' ? '/kolkata-to-jamshedpur-cab' : `/routes/${route.slug}`;
              return (
                <Link key={route.slug} href={href} className="route-card group p-4">
                  <p className="nk-mono font-semibold text-[#101c24] text-sm group-hover:text-[#881337] transition-colors">{route.name}</p>
                  <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/45 mt-1">{route.distance} km</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Booking */}
      <section className="py-12 bg-[#f4efe6]">
        <div className="max-w-2xl mx-auto px-4">
          <BookingForm defaultFrom="Jamshedpur" defaultTo="Kolkata" />
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <FAQSection faqs={faqs} title="Jamshedpur to Kolkata cab — frequently asked questions" />
        </div>
      </section>

      {/* CTA */}
      <GoogleMapEmbed
        fromCity="Jamshedpur"
        toCity="Kolkata"
        fromLat={22.8046}
        fromLng={86.2029}
        toLat={22.5726}
        toLng={88.3639}
        title="Jamshedpur to Kolkata driving route map"
        subtitle="NH 16 highway return corridor via Baharagora, Kharagpur & Kolaghat (~280 km, 5–6 hours)."
      />

      <RelatedGuides guides={getGuidesForRoute('jamshedpur', 'kolkata')} heading="Jamshedpur – Kolkata highway & airport guides" />

      <section className="py-14 lg:py-20 bg-[#0b1216]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="nk-eyebrow nk-eyebrow-light mb-4">Reserve today</span>
          <h2 className="nk-display text-3xl md:text-4xl text-white mb-3">Jamshedpur to Kolkata cab</h2>
          <p className="text-white/50 mb-8">Lowest fares. AC vehicles. Instant booking at any hour.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center justify-center gap-2 px-7 py-4 btn-primary text-sm uppercase tracking-wider">
              <Phone size={18} /> {BUSINESS.phoneDisplay}
            </a>
            <a href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent('Hello! I need a cab from Jamshedpur to Kolkata. Please send me the fare details.')}`} target="_blank" rel="noopener noreferrer" className="nk-mono inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#1f8a54] hover:bg-[#177045] text-white font-bold rounded-lg text-sm uppercase tracking-wider transition-colors">
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}