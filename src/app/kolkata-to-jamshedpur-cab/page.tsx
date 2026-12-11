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
const VIA = ['NH 16', 'Kolaghat', 'Kharagpur', 'Baharagora'];

export const dynamic = 'force-static';
export const revalidate = false;

export const metadata: Metadata = {
  title: { absolute: `Kolkata to Jamshedpur Cab | One-Way & Round Trip | NK Cab` },
  description: `Book a 24/7 Kolkata to Jamshedpur AC taxi via NH 16 (${DISTANCE} km, ${DURATION} hrs). One-way drops, round trips & CCU pickups with verified drivers. Call ${BUSINESS.phone}.`,
  openGraph: {
    title: `Kolkata to Jamshedpur Cab | ${BUSINESS.name}`,
    description: `Door-to-door Kolkata to Jamshedpur taxi covering ${DISTANCE} km. One-way drops and round trips with AC cars. Call ${BUSINESS.phone}`,
    type: 'website',
    siteName: BUSINESS.name,
    url: `${BUSINESS.domain}/kolkata-to-jamshedpur-cab/`,
    locale: 'en_IN',
    images: [{ url: HERO_BANNER_IMAGES.default.url, width: HERO_BANNER_IMAGES.default.width, height: HERO_BANNER_IMAGES.default.height, alt: 'Kolkata to Jamshedpur Cab Service' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Kolkata to Jamshedpur Cab`,
    description: `Kolkata to Jamshedpur cab, ${DISTANCE} km highway run in an AC car. Call ${BUSINESS.phone}`,
    images: [HERO_BANNER_IMAGES.default.url],
  },
  alternates: {
    canonical: `${BUSINESS.domain}/kolkata-to-jamshedpur-cab/`,
  },
  other: {
    thumbnail: HERO_BANNER_IMAGES.default.url,
  },
};

const faqs = [
  { question: 'How much does a cab from Kolkata to Jamshedpur cost?', answer: `Kolkata to Jamshedpur cab quotes vary by vehicle type — Sedan, SUV, Innova Crysta, or Tempo Traveller — and trip format (one-way or round trip). Call or WhatsApp ${BUSINESS.phone} for a fixed upfront quotation; NH 16 tolls and parking are billed separately at actuals.` },
  { question: 'What is the road distance and travel time from Kolkata to Jamshedpur?', answer: `Jamshedpur lies ${DISTANCE} km from Kolkata by road. Driving along NH 16 through Kolaghat, Kharagpur and Baharagora, the trip takes about ${DURATION} hours in normal traffic, with rest stops along the way as needed.` },
  { question: 'Do you run a one-way cab from Kolkata to Jamshedpur?', answer: `Yes — one-way is our most economical option for this route. You are billed only for the forward journey and the cab's return leg is not charged to you. A one-way sedan is available — WhatsApp us for the current fare. Call ${BUSINESS.phone} to confirm your booking.` },
  { question: 'Which is the cheapest cab option from Kolkata to Jamshedpur?', answer: `The lowest-priced option on this route is our Sedan (Swift Dzire). To lock in the best available rate, book directly with us on ${BUSINESS.phone} rather than through aggregators.` },
  { question: 'Is a round trip cab available from Kolkata to Jamshedpur?', answer: `Yes. A round trip gives you the same car and driver for both legs. Billing is on total distance covered both ways, with a minimum 250 km per day for overnight stays, and the driver's halt is arranged. Ask ${BUSINESS.phone} for a round trip quote.` },
  { question: 'Which highway is used for the Kolkata to Jamshedpur drive?', answer: `Our cabs follow NH 16 — Kolkata to Kolaghat to Kharagpur to Baharagora and into Jamshedpur. It is the fastest and smoothest corridor on this route, with good road quality for the entire drive.` },
  { question: 'Can you pick us up from Kolkata Airport for Jamshedpur?', answer: `Yes. For airport pickups we meet you at the CCU arrival gate holding a name board and track your flight's live status so a delay does not mean a missed ride. Airport to Jamshedpur is 285 km — WhatsApp us at ${BUSINESS.phone} for the current fare.` },
  { question: 'Do you provide wedding cars from Kolkata to Jamshedpur?', answer: `We do. Decorated Innova Crysta, Fortuner and luxury sedans are available for baraat processions, vidaai and reception functions travelling from Kolkata to Jamshedpur. Call ${BUSINESS.phone} to plan decorations and timings.` },
  { question: 'Is there a cab service from Howrah to Jamshedpur?', answer: `Yes, we pick up anywhere in Howrah — including Howrah Junction and Howrah Maidan — for Jamshedpur. WhatsApp us for the fare quote. Call ${BUSINESS.phone} to schedule the pickup.` },
  { question: 'Can we travel at night from Kolkata to Jamshedpur?', answer: 'Yes, the service runs 24/7 with the same flat fare at any hour — there is no night surcharge. Our drivers are used to night driving on NH 16 and take required rest breaks on longer runs.' },
];

const relatedRoutes = [
  { name: 'Jamshedpur to Kolkata', slug: 'jamshedpur-to-kolkata', distance: 270 },
  { name: 'Kolkata to Ranchi', slug: 'kolkata-to-ranchi', distance: 410 },
  { name: 'Jamshedpur to Ranchi', slug: 'jamshedpur-to-ranchi', distance: 140 },
  { name: 'Howrah to Jamshedpur', slug: 'howrah-to-jamshedpur', distance: 260 },
  { name: 'Kolkata Airport to Jamshedpur', slug: 'kolkata-airport-to-jamshedpur', distance: 285 },
  { name: 'Jamshedpur to Dhanbad', slug: 'jamshedpur-to-dhanbad', distance: 170 },
  { name: 'Jamshedpur to Bokaro', slug: 'jamshedpur-to-bokaro', distance: 130 },
  { name: 'Jamshedpur to Patna', slug: 'jamshedpur-to-patna', distance: 427 },
];

const advantages = [
  { icon: <CreditCard size={20} />, title: 'Flat, upfront fares', desc: 'Get a quote on WhatsApp with no hidden add-ons — you pay for the kilometres you actually cover.' },
  { icon: <Shield size={20} />, title: 'Vetted highway drivers', desc: 'Background-checked professionals who drive the Kolkata–NH 16–Jamshedpur stretch regularly.' },
  { icon: <Clock size={20} />, title: 'Round-the-clock dispatch', desc: 'Early departures and late-night arrivals handled at the same flat rate, any day.' },
  { icon: <Star size={20} />, title: 'Fresh, AC fleet', desc: 'Serviced cars — Swift Dzire, Ertiga, Innova Crysta and Tempo Traveller — cleaned before every trip.' },
];

export default function KolkataToJamshedpurCabPage() {
  const vehicles = getVehicles();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateEnhancedRouteSchema('Kolkata', 'Jamshedpur', DISTANCE, DURATION, 'kolkata-to-jamshedpur', `${BUSINESS.domain}/kolkata-to-jamshedpur-cab/`, VIA)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSpeakableSchema('/kolkata-to-jamshedpur-cab/', 'Kolkata to Jamshedpur Cab Service')) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFaqSchema(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema([
        { name: 'Home', url: `${BUSINESS.domain}/` },
        { name: 'Kolkata to Jamshedpur Cab', url: `${BUSINESS.domain}/kolkata-to-jamshedpur-cab/` },
      ])) }} />

      {/* Hero */}
      <section className="relative text-white py-12 lg:py-16 overflow-hidden">
        <HeroBanner hideDots />
        <div className="relative z-10 max-w-5xl mx-auto px-4">
          <Breadcrumbs items={[{ name: 'Kolkata to Jamshedpur Cab', href: '/kolkata-to-jamshedpur-cab' }]} light />
          <span className="nk-eyebrow nk-eyebrow-light mt-4 mb-3">Flagship route</span>
          <h1 className="nk-display text-4xl md:text-5xl lg:text-6xl mb-4 max-w-3xl">
            Kolkata to Jamshedpur <span className="italic text-gradient-light">cab service</span>
          </h1>
          <p className="text-white/70 max-w-2xl mb-6">
            The Kolkata–Jamshedpur run in an AC cab — one-way drops or round trips over {DISTANCE} km, roughly {DURATION}
            hours of highway driving. Sedan, SUV and Tempo Traveller options at competitive rates.
          </p>
          <div className="flex flex-wrap gap-3 nk-mono text-[10px] uppercase tracking-wider">
            <span className="flex items-center gap-1.5 border border-white/20 bg-white/5 px-3 py-1.5 rounded"><MapPin size={13} /> {DISTANCE} km</span>
            <span className="flex items-center gap-1.5 border border-white/20 bg-white/5 px-3 py-1.5 rounded"><Clock size={13} /> {DURATION} hours</span>
            <span className="flex items-center gap-1.5 border border-white/20 bg-white/5 px-3 py-1.5 rounded"><Route size={13} /> Via {VIA.join(', ')}</span>
            <span className="flex items-center gap-1.5 border border-[#f59e0b]/40 bg-[#f59e0b]/15 px-3 py-1.5 rounded text-[#fcd34d]"><Car size={13} /> Quote on WhatsApp</span>
          </div>
          <div className="flex flex-wrap gap-3 mt-6">
            <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center gap-2 px-6 py-3.5 btn-primary text-sm uppercase tracking-wider">
              <Phone size={16} /> {BUSINESS.phoneDisplay}
            </a>
            <a href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent('Hi, I need a cab from Kolkata to Jamshedpur. Please send me the fare details.')}`} target="_blank" rel="noopener noreferrer" className="nk-mono inline-flex items-center gap-2 px-6 py-3.5 bg-[#1f8a54] hover:bg-[#177045] text-white font-bold rounded-lg text-sm uppercase tracking-wider">
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Vehicle options */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <span className="nk-eyebrow mb-3">Options</span>
          <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-6">Kolkata to Jamshedpur cab options</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {vehicles.slice(0, 4).map((v) => (
              <div key={v.id} className="nk-ticket p-5 text-center">
                <h3 className="nk-display text-lg text-[#101c24] mb-1">{v.name}</h3>
                <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/40 mb-3">{v.models.slice(0, 2).join(', ')}</p>
                <p className="nk-mono text-xs font-bold text-[#881337] uppercase tracking-wider mb-1">Quote on WhatsApp</p>
                <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/45">One-way · {DISTANCE} km</p>
                <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/45 mt-1">{v.capacity} pax · {v.luggage} bags</p>
              </div>
            ))}
          </div>
          <div className="nk-ticket p-5 mt-4 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ borderTop: '3px solid #1f8a54' }}>
            <div>
              <h3 className="nk-display text-lg text-[#101c24]">Best price guarantee</h3>
              <p className="text-[#14202b]/60 text-sm">Transparent pricing. No hidden charges. Toll &amp; parking extra.</p>
            </div>
            <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center gap-2 px-6 py-3 btn-primary text-xs uppercase tracking-wider whitespace-nowrap">
              <Phone size={15} /> Call {BUSINESS.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      {/* Detailed content */}
      <section className="py-12 lg:py-16 bg-[#f4efe6]">
        <div className="max-w-4xl mx-auto px-4">
          <div className="mb-8">
            <QuickAnswerBox
              voiceQuery='Say: "Book a cab from Kolkata to Jamshedpur"'
              question="How far is Jamshedpur from Kolkata by cab and which highway is used?"
              answer={`Kolkata to Jamshedpur is ${DISTANCE} km by road (about 285 km from Kolkata Airport CCU) via NH 16 and NH 18 through Kolaghat, Kharagpur, and Baharagora. An AC Sedan, Ertiga, or Innova Crysta completes the journey in ${DURATION} hours with 24/7 one-way and round-trip options.`}
              facts={[
                { label: 'City Distance', value: `${DISTANCE} km` },
                { label: 'Airport Distance', value: '285 km (CCU)' },
                { label: 'Drive Time', value: `${DURATION} hours` },
                { label: 'Primary Corridor', value: 'NH 16 & NH 18' },
              ]}
            />
          </div>

          <span className="nk-eyebrow mb-3">Travel guide</span>
          <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-5">Kolkata to Jamshedpur cab — complete guide</h2>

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
              Highway route: Kolkata → Kolaghat → Kharagpur → Baharagora → Jamshedpur (NH 16 and NH 18)
            </p>
            <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/50 mt-1">
              24/7 helpline: <a href={`tel:${BUSINESS.phone}`} className="text-[#881337] font-bold">{BUSINESS.phone}</a> — no surge pricing, flat fares guaranteed.
            </p>
          </div>

          <p className="text-[#14202b]/75 leading-relaxed mb-4">
            Planning the drive from Kolkata to Jamshedpur? {BUSINESS.name} runs one of the most dependable <strong className="text-[#101c24]">Kolkata to Jamshedpur cab services</strong> on this corridor — a private, air-conditioned car and a driver who knows NH 16 well, at competitive rates. Whether you need a <strong className="text-[#101c24]">one-way cab from Kolkata to Jamshedpur</strong>, a return booking, or an airport pickup at CCU, the arrangement stays the same: a fare quoted on WhatsApp, a confirmed vehicle, and a professional at the wheel.
          </p>
          <p className="text-[#14202b]/75 leading-relaxed mb-6">
            The <strong className="text-[#101c24]">Kolkata to Jamshedpur distance is {DISTANCE} km</strong>, covered along NH 16 past Kolaghat, Kharagpur and Baharagora before you reach Tatanagar. On a clear run the journey takes about {DURATION} hours. With a well-maintained car and a driver comfortable with highway driving, you arrive rested — whether you are travelling for business, a family visit, or a wedding function.
          </p>

          <h3 className="nk-display text-xl text-[#101c24] mb-4">Why choose our Kolkata to Jamshedpur cab</h3>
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

          <h3 className="nk-display text-xl text-[#101c24] mt-8 mb-3">One-way cab</h3>
          <p className="text-[#14202b]/75 leading-relaxed mb-4">
            Our <strong className="text-[#101c24]">Kolkata to Jamshedpur one-way cab</strong> is the straightforward choice for a single-direction journey — you pay only for the way you travel, with no return-leg charge. A one-way Sedan is the <strong className="text-[#101c24]">most affordable cab from Kolkata to Jamshedpur</strong>. It suits business trips, relocations, family visits, or simply anyone not coming back the same way. WhatsApp us for the exact fare.
          </p>

          <h3 className="nk-display text-xl text-[#101c24] mt-6 mb-3">Round trip cab</h3>
          <p className="text-[#14202b]/75 leading-relaxed mb-4">
            Coming back the same way? Our <strong className="text-[#101c24]">Kolkata to Jamshedpur round trip cab</strong> keeps the same vehicle and driver with you for the whole journey. Fares are computed on total kilometres covered both ways, with a minimum 250 km per day on overnight stays; driver halt charges are covered as well. It works well for weekend trips, same-day meetings, and family functions that need transport at both ends.
          </p>

          <h3 className="nk-display text-xl text-[#101c24] mt-6 mb-3">Airport to Jamshedpur cab</h3>
          <p className="text-[#14202b]/75 leading-relaxed mb-4">
            Flying into Kolkata? We run a <strong className="text-[#101c24]">Kolkata Airport (CCU) to Jamshedpur cab</strong> service with live flight tracking, meeting you at the arrival gate with a name board. The airport to Jamshedpur run is 285 km, and a <strong className="text-[#101c24]">Howrah to Jamshedpur</strong> pickup is available as well. WhatsApp us for the fare on either.
          </p>

            <h3 className="nk-display text-xl text-[#101c24] mt-6 mb-3">Route details — NH 16 highway</h3>
            <div className="flex flex-wrap items-center gap-2 mb-6">
              {['Kolkata', 'Kolaghat', 'Kharagpur', 'Baharagora', 'Jamshedpur (Tatanagar)'].map((stop, i, arr) => (
                <span key={stop} className="flex items-center gap-1">
                  <span className="px-3 py-1.5 bg-white border border-[rgba(16,28,36,0.12)] rounded-full nk-mono text-[10px] uppercase tracking-wider text-[#101c24]">{stop}</span>
                  {i < arr.length - 1 && <ArrowRight size={14} className="text-[#9f1239]" />}
                </span>
              ))}
            </div>
            <AioKeyTakeaways
              title="Kolkata to Jamshedpur key cab facts"
              items={[
                { label: 'Road corridor', value: `${DISTANCE} km city-to-city (285 km from CCU Airport) via NH 16 & NH 18.` },
                { label: 'Billing model', value: 'One-way single-leg fare with zero return fee; round-trip minimum 250 km/day.' },
                { label: 'Pickups covered', value: 'Salt Lake, New Town, CCU Airport, Howrah Station & Park Street 24/7.' },
              ]}
            />
            <GeoCitationBlock
              title="Kolkata–Jamshedpur corridor citation"
              sourcePath="/kolkata-to-jamshedpur-cab/"
              stats={[
                { label: 'Distance', value: `${DISTANCE} km` },
                { label: 'CCU Airport', value: '285 km' },
                { label: 'Travel Time', value: `${DURATION} hrs` },
                { label: 'Surge Pricing', value: 'Zero' },
              ]}
              methodology="Highway distance (270 km city center, 285 km from Netaji Subhas Chandra Bose International Airport) and 4–5 hour duration along NH 16/NH 18 via Kolaghat, Kharagpur, and Baharagora reflect continuous NK Cab & Taxi operations."
            />
        </div>
      </section>

      {/* Related routes */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <span className="nk-eyebrow mb-3">Related routes</span>
          <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-4">More cab routes from Jamshedpur &amp; Kolkata</h2>
          <Link href="/jamshedpur-to-kolkata-cab" className="nk-ticket group flex items-center gap-2.5 p-4 mb-6 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_rgba(16,28,36,0.12)] transition-all">
            <span className="nk-mono shrink-0 w-8 h-8 bg-[#101c24] text-white rounded grid place-items-center group-hover:bg-[#9f1239] transition-colors"><ArrowRight size={14} /></span>
            <div>
              <p className="nk-mono font-semibold text-[#101c24] text-sm">Return route: Jamshedpur → Kolkata cab</p>
              <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/45">Tatanagar, Bistupur, Sakchi pickups to Kolkata &amp; CCU Airport</p>
            </div>
          </Link>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {relatedRoutes.map((route) => {
              const href = route.slug === 'jamshedpur-to-kolkata' ? '/jamshedpur-to-kolkata-cab' : `/routes/${route.slug}`;
              return (
                <Link key={route.slug} href={href} className="route-card group p-4">
                  <p className="nk-mono font-semibold text-[#101c24] text-sm group-hover:text-[#881337] transition-colors">{route.name}</p>
                  <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/45 mt-1">{route.distance} km · One way</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Booking form */}
      <section className="py-12 bg-[#f4efe6]">
        <div className="max-w-2xl mx-auto px-4">
          <BookingForm defaultFrom="Kolkata" defaultTo="Jamshedpur" />
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <FAQSection faqs={faqs} title="Kolkata to Jamshedpur cab — your questions answered" />
        </div>
      </section>

      {/* CTA */}
      <GoogleMapEmbed
        fromCity="Kolkata"
        toCity="Jamshedpur"
        fromLat={22.5726}
        fromLng={88.3639}
        toLat={22.8046}
        toLng={86.2029}
        title="Kolkata to Jamshedpur driving route map"
        subtitle="NH 16 highway corridor via Kolaghat, Kharagpur & Baharagora (~280 km, 5–6 hours)."
      />

      <RelatedGuides guides={getGuidesForRoute('kolkata', 'jamshedpur')} heading="Kolkata – Jamshedpur NH 16 travel guides" />

      <section className="py-14 lg:py-20 bg-[#0b1216]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="nk-eyebrow nk-eyebrow-light mb-4">Reserve today</span>
          <h2 className="nk-display text-3xl md:text-4xl text-white mb-3">Kolkata to Jamshedpur cab</h2>
          <p className="text-white/50 mb-8">Flat fares. AC cars. All-hours availability. Confirmation in minutes.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center justify-center gap-2 px-7 py-4 btn-primary text-sm uppercase tracking-wider">
              <Phone size={18} /> {BUSINESS.phoneDisplay}
            </a>
            <a href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent('Hi, I need a cab from Kolkata to Jamshedpur. Please send me the fare details.')}`} target="_blank" rel="noopener noreferrer" className="nk-mono inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#1f8a54] hover:bg-[#177045] text-white font-bold rounded-lg text-sm uppercase tracking-wider transition-colors">
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}