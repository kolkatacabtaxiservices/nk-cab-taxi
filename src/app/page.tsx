import type { Metadata } from 'next';
import nextDynamic from 'next/dynamic';
import Link from 'next/link';
import {
  MapPin, Shield, Clock, CreditCard, Car, Phone, Star,
  ArrowRight, Route, Plane, Heart, Building,
  CheckCircle, Zap, Headphones,
} from 'lucide-react';
import BookingForm from '@/components/BookingForm';
import HeroBanner from '@/components/HeroBanner';
import QuickAnswerBox from '@/components/QuickAnswerBox';
import LlmDecisionBlock from '@/components/LlmDecisionBlock';
import FAQSection from '@/components/FAQSection';
import FleetSection from '@/components/FleetSection';
import IntentCabMatcher from '@/components/IntentCabMatcher';
import RecentTripResume from '@/components/RecentTripResume';
import { BUSINESS, getServices } from '@/lib/data';
import { getPopularRoutes } from '@/lib/routeData';
import {
  generateFaqSchema,
  generatePopularRoutesItemListSchema, generateHomePageMetadata, generateSpeakableSchema,
  generateOfferCatalogSchema, generateOperationsDatasetSchema, HERO_BANNER_IMAGES,
} from '@/lib/seo';

const GoogleMapEmbed = nextDynamic(() => import('@/components/GoogleMapEmbed'), {
  loading: () => (
    <div className="py-16 text-center">
      <div className="inline-flex items-center gap-3 px-6 py-3 bg-[#101c24]/5 rounded-full nk-mono text-[#14202b]/75 text-xs border border-[rgba(16,28,36,0.1)] uppercase tracking-wider">
        <div className="w-4 h-4 border-2 border-[#9f1239]/30 border-t-[#9f1239] rounded-full animate-spin" />
        Pulling up the map…
      </div>
    </div>
  ),
});

export const dynamic = 'force-static';
export const revalidate = false;

export const metadata: Metadata = {
  ...generateHomePageMetadata(),
  other: {
    'format-detection': 'telephone=yes',
    'thumbnail': HERO_BANNER_IMAGES.default.url,
    'geo.region': 'IN-WB',
    'geo.placename': 'Kolkata, West Bengal, India',
    'geo.position': '22.5726;88.3639',
    'ICBM': '22.5726, 88.3639',
  },
};

export default async function HomePage() {
  const popularRoutes = await getPopularRoutes(12);
  const services = getServices();

  const faqs = [
    { question: 'What makes NK Cab & Taxi different from app cabs?', answer: `NK Cab & Taxi is a direct, operator-run service — you speak to a person on ${BUSINESS.phone}. Your quotation is confirmed before you travel, and the booking message includes the driver and vehicle details. For outstation travel, airport transfers, and weddings, you can discuss the route and vehicle before confirming.` },
    { question: `How quickly can I get a cab confirmed in Kolkata?`, answer: `Call ${BUSINESS.phone} or send a WhatsApp — booking confirmed in under 2 minutes. Driver name, vehicle number, and contact sent to your phone immediately. No app download, no account creation, no waiting queue.` },
    { question: 'Do your fares change during Durga Puja or other festivals?', answer: `Never. Your quotation is confirmed before you travel and does not change on festival days. Durga Puja evening, Diwali night, New Year's Eve, heavy monsoon — the quote you accept is the price you pay. We built this service specifically because festival-season surges from apps were becoming unworkable for Kolkata families.` },
    { question: 'What is the airport transfer fare from Kolkata (CCU)?', answer: `Airport quotations are personalised — no surge in rain, no peak-time multiplier. We track your flight and the driver waits with a name board. Call or WhatsApp ${BUSINESS.phone} with your pickup area for a quote.` },
    { question: 'Which East India cities do you cover for outstation travel?', answer: `80+ cities across 5 states: West Bengal (Kolkata, Siliguri, Darjeeling, Durgapur, Asansol, Haldia, Digha, Shantiniketan, Cooch Behar, Malda, Bardhaman, Kharagpur, Murshidabad, Jalpaiguri and more), Jharkhand (Ranchi, Jamshedpur, Dhanbad, Bokaro, Deoghar, Hazaribagh), Odisha (Bhubaneswar, Puri, Cuttack, Rourkela, Konark, Berhampur), Bihar (Patna, Gaya, Muzaffarpur), and Uttar Pradesh (Varanasi, Prayagraj, Ayodhya, Agra, Mathura).` },
    { question: 'What vehicles are available and how much do they cost?', answer: 'AC Sedan (Swift Dzire, Honda Amaze) — up to 4 passengers. SUV (Maruti Ertiga, Toyota Innova) — up to 6 passengers. Innova Crysta — 7 passengers, captain seats. Tempo Traveller (12-seater) for groups. All include fuel and driver. Share your route and travel date on WhatsApp for a personalised quotation — toll and parking are quoted separately.' },
    { question: 'Do you provide one-way taxi service from Kolkata?', answer: `Yes — one-way outstation cabs are one of our most booked services. You pay only for the trip you take, with no return fare added. Kolkata to Puri, Kolkata to Ranchi, Kolkata to Bhubaneswar, Kolkata to Darjeeling — all available as clean one-way bookings. Call ${BUSINESS.phone} for a one-way quotation.` },
    { question: 'Can I rent a wedding car in Kolkata?', answer: `Yes. NK Cab & Taxi provides decorated wedding cars in Kolkata — flower-trimmed Innova Crysta, Fortuner, and luxury sedans. Formally dressed chauffeur, red-carpet service, punctual and presentable for baraat, vidaai, ring ceremony, and all functions. Call ${BUSINESS.phone} at least 3 days in advance for wedding bookings.` },
    { question: 'Is there a monthly corporate cab plan available?', answer: `Yes. Monthly contracts for IT companies, hospitals, law firms, and other businesses in Salt Lake, New Town, Esplanade, and across Kolkata. Dedicated vehicles, monthly billing, GST-compliant invoices, and a dedicated point of contact. Call ${BUSINESS.phone} for a corporate quote.` },
    { question: 'How do I pay for my NK Cab booking?', answer: 'We accept Cash, UPI (Google Pay, PhonePe, Paytm, BHIM), Credit and Debit Cards, and bank transfers. A small token advance is required at booking to confirm vehicle and driver dispatch (adjusted in your total bill), and the remaining balance is settled at trip end. For multi-day outstation and tour packages, a 20% advance confirms your reservation.' },
  ];

  const bookingScenarios = [
    { name: 'Airport pickup', location: 'Kolkata · CCU', text: 'Share your flight number, arrival time and pickup area. The quotation can include flight monitoring, a meeting point and the vehicle details sent before pickup.' },
    { name: 'Hospital or medical visit', location: 'Kolkata · Local hire', text: 'Tell us whether you need a point-to-point ride or a car waiting during the appointment. An hourly package may suit multiple stops better than separate bookings.' },
    { name: 'One-way outstation', location: 'Kolkata · East India', text: 'Send the exact pickup locality, destination, date and passenger count. We recommend the vehicle based on luggage and road distance, then confirm the route quotation.' },
    { name: 'Corporate travel', location: 'Kolkata · Monthly', text: 'Regular staff movement, client visits and airport transfers can be planned as a monthly requirement with billing and GST invoice details discussed in advance.' },
    { name: 'Wedding transport', location: 'Kolkata · Events', text: 'Share the venue schedule, number of cars and decoration preference early. This helps us plan the wedding fleet, guest transfers and pickup sequence.' },
    { name: 'Family sightseeing', location: 'East India · Tours', text: 'Tell us the places you want to cover, available days and group size. We can suggest a Sedan, SUV, Innova Crysta or Tempo Traveller for the itinerary.' },
  ];

  const wbCities = [
    { name: 'Kolkata', slug: '/west-bengal/kolkata' }, { name: 'Howrah', slug: '/west-bengal/howrah' },
    { name: 'Siliguri', slug: '/west-bengal/siliguri' }, { name: 'Darjeeling', slug: '/west-bengal/darjeeling' },
    { name: 'Durgapur', slug: '/west-bengal/durgapur' }, { name: 'Asansol', slug: '/west-bengal/asansol' },
    { name: 'Kharagpur', slug: '/west-bengal/kharagpur' }, { name: 'Bardhaman', slug: '/west-bengal/bardhaman' },
    { name: 'Haldia', slug: '/west-bengal/haldia' }, { name: 'Malda', slug: '/west-bengal/malda' },
    { name: 'Kalyani', slug: '/west-bengal/kalyani' }, { name: 'Krishnanagar', slug: '/west-bengal/krishnanagar' },
    { name: 'Barasat', slug: '/west-bengal/barasat' }, { name: 'Midnapore', slug: '/west-bengal/midnapore' },
    { name: 'Bankura', slug: '/west-bengal/bankura' }, { name: 'Cooch Behar', slug: '/west-bengal/cooch-behar' },
    { name: 'Shantiniketan', slug: '/west-bengal/bolpur-shantiniketan' }, { name: 'Digha', slug: '/west-bengal/digha' },
    { name: 'Murshidabad', slug: '/west-bengal/murshidabad' }, { name: 'Jalpaiguri', slug: '/west-bengal/jalpaiguri' },
    { name: 'Purulia', slug: '/west-bengal/purulia' }, { name: 'Mayapur', slug: '/west-bengal/mayapur' },
  ];

  const jhCities = [
    { name: 'Ranchi', slug: '/jharkhand/ranchi' }, { name: 'Jamshedpur', slug: '/jharkhand/jamshedpur' },
    { name: 'Dhanbad', slug: '/jharkhand/dhanbad' }, { name: 'Bokaro', slug: '/jharkhand/bokaro' },
    { name: 'Deoghar', slug: '/jharkhand/deoghar' }, { name: 'Hazaribagh', slug: '/jharkhand/hazaribagh' },
    { name: 'Giridih', slug: '/jharkhand/giridih' }, { name: 'Dumka', slug: '/jharkhand/dumka' },
  ];

  const odCities = [
    { name: 'Bhubaneswar', slug: '/odisha/bhubaneswar' }, { name: 'Puri', slug: '/odisha/puri' },
    { name: 'Cuttack', slug: '/odisha/cuttack' }, { name: 'Rourkela', slug: '/odisha/rourkela' },
    { name: 'Berhampur', slug: '/odisha/berhampur' }, { name: 'Sambalpur', slug: '/odisha/sambalpur' },
    { name: 'Konark', slug: '/odisha/konark' }, { name: 'Balasore', slug: '/odisha/balasore' },
  ];

  const iconMap: Record<string, React.ReactNode> = {
    MapPin: <MapPin className="w-5 h-5" />,
    Route: <Route className="w-5 h-5" />,
    ArrowRight: <ArrowRight className="w-5 h-5" />,
    ArrowLeftRight: <ArrowRight className="w-5 h-5" />,
    RotateCcw: <Route className="w-5 h-5" />,
    Plane: <Plane className="w-5 h-5" />,
    Heart: <Heart className="w-5 h-5" />,
    Building: <Building className="w-5 h-5" />,
  };

  const steps = [
    { step: '01', icon: <Phone size={24} />, title: 'Call or WhatsApp', desc: `Dial ${BUSINESS.phone} or message us. Share route, date, time and passenger count.` },
    { step: '02', icon: <Car size={24} />, title: 'Pick your car', desc: 'Choose Sedan, SUV, Innova Crysta or Tempo Traveller for an instant quote.' },
    { step: '03', icon: <MapPin size={24} />, title: 'Get on the road', desc: 'Chauffeur arrives on time, GPS-tracked AC car, verified driver, confirmation shared.' },
  ];

  const states = [
    { no: '01', flag: '01', name: 'West Bengal', slug: 'west-bengal', hubs: 'Kolkata · Siliguri · Durgapur', cities: '25+ cities' },
    { no: '02', flag: '02', name: 'Jharkhand', slug: 'jharkhand', hubs: 'Ranchi · Jamshedpur · Dhanbad', cities: '12+ cities' },
    { no: '03', flag: '03', name: 'Odisha', slug: 'odisha', hubs: 'Bhubaneswar · Puri · Cuttack', cities: '10+ cities' },
    { no: '04', flag: '04', name: 'Bihar', slug: 'bihar', hubs: 'Patna · Gaya · Muzaffarpur', cities: '8+ cities' },
    { no: '05', flag: '05', name: 'Uttar Pradesh', slug: 'uttar-pradesh', hubs: 'Varanasi · Ayodhya · Agra', cities: '6+ cities' },
  ];

  const whyUs = [
    { icon: <Shield className="w-6 h-6" />, title: 'Police-checked chauffeurs', desc: 'Every driver is verified and vetted, with 5+ years of commercial experience.' },
    { icon: <Clock className="w-6 h-6" />, title: 'No surge, ever', desc: 'The same price at 3 AM, on Durga Puja, or on a public holiday. No surge, period.' },
    { icon: <CreditCard className="w-6 h-6" />, title: 'Clear, personalised quotes', desc: 'Your quote is confirmed before you travel. Toll and parking flagged upfront. Zero surprises.' },
    { icon: <Zap className="w-6 h-6" />, title: 'Fast WhatsApp booking', desc: 'Ride confirmed in under 2 minutes with the driver name and number.' },
    { icon: <MapPin className="w-6 h-6" />, title: 'Five states · 500+ routes', desc: 'WB, Jharkhand, Odisha, Bihar, UP — local, outstation, and one-way trips.' },
    { icon: <Headphones className="w-6 h-6" />, title: 'A human answers', desc: '24/7 phone support with no bot and no IVR — a real person, every call.' },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFaqSchema(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generatePopularRoutesItemListSchema(popularRoutes)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSpeakableSchema('/')) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateOfferCatalogSchema()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateOperationsDatasetSchema()) }} />

      {/* ═══ HERO ═══ */}
      <section id="hero" className="relative min-h-screen flex flex-col justify-between overflow-hidden">
        <HeroBanner />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-14 lg:py-20 w-full flex-1 flex items-center">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center w-full">

            {/* Left: editorial content */}
            <div className="text-white animate-slideUp">
              <div className="nk-mono inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#fcd34d] mb-5 border border-[#f59e0b]/40 px-3 py-1.5 rounded">
                <span className="w-1.5 h-1.5 bg-[#f59e0b] animate-pulse" />
                One-way &amp; outstation cab specialist · East India since 2019
              </div>

              <h1 className="nk-display text-4xl sm:text-5xl lg:text-[4.1rem] leading-[1.04] mb-5">
                Kolkata outstation &amp; one-way cab service across <span className="italic text-gradient-light">East India</span>.
              </h1>

              <p className="text-white/75 text-base sm:text-lg leading-relaxed mb-7 max-w-xl">
                Pay only for your direction with zero return fare and zero festival or monsoon surge across West Bengal, Jharkhand, Odisha, Bihar &amp; UP. Police-verified highway chauffeurs and clean AC Sedans, Ertigas &amp; Innovas confirmed in two minutes.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 mb-7">
                <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center justify-center gap-3 px-7 py-4 bg-[#9f1239] hover:bg-[#881337] text-white rounded-lg text-sm font-bold uppercase tracking-wider shadow-[4px_4px_0_#0b1216] hover:shadow-[6px_6px_0_#0b1216] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all animate-nk-pulse">
                  <Phone size={18} />
                  Call {BUSINESS.phoneDisplay}
                </a>
                <a href="#booking-form" className="nk-mono inline-flex items-center justify-center gap-2 px-7 py-4 border border-white/30 text-white rounded-lg text-sm font-bold uppercase tracking-wider hover:bg-white/10 transition-all">
                  Reserve a cab →
                </a>
              </div>

              <div className="flex flex-wrap gap-x-5 gap-y-2 nk-mono text-[11px] uppercase tracking-wider text-white/75">
                <span className="flex items-center gap-1.5"><CheckCircle size={13} className="text-[#7fd6a3]" /> Police-verified drivers</span>
                <span className="flex items-center gap-1.5"><CheckCircle size={13} className="text-[#7fd6a3]" /> No return charges</span>
                <span className="flex items-center gap-1.5"><Star size={13} className="text-[#f59e0b] fill-[#f59e0b]" /> Route-specific quotations</span>
              </div>
            </div>

            {/* Right: booking form */}
            <div className="animate-slideInRight w-full">
              <BookingForm compact={false} />
            </div>
          </div>
        </div>

        {/* Bottom route-line meta strip */}
        <div className="relative z-10 border-t border-white/10 bg-[#0b1216]/40 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
              {[
                ['5 states', 'coverage'],
                ['80+', 'cities'],
                ['500+', 'routes'],
                ['24/7', 'always on'],
              ].map(([v, l]) => (
                <div key={l} className="px-4 py-3.5 first:pl-0">
                  <p className="nk-mono text-white text-lg font-bold leading-none">{v}</p>
                  <p className="nk-mono text-white/75 text-[10px] uppercase tracking-wider mt-1">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ TRUST TICKER ═══ */}
      <div className="bg-[#101c24] py-3 overflow-hidden border-b border-[#9f1239]/20">
        <div className="ticker-wrap">
          <div className="ticker-inner">
            {[...Array(2)].map((_, repeat) => (
              <span key={repeat} className="inline-flex items-center">
                {[
                  'No surge pricing — ever',
                  'Airport transfer with flight tracking',
                  '80+ cities across 5 states',
                  'Quotes confirmed before booking',
                  'WhatsApp booking in 2 minutes',
                  'Police-verified chauffeurs',
                  'AC fleet · Sedan · SUV · Tempo',
                  'Wedding & corporate cars',
                ].map((item, i) => (
                  <span key={`${repeat}-${i}`} className="nk-mono inline-flex items-center text-white/70 font-medium text-xs px-6 uppercase tracking-wider">
                    <span className="mr-6 text-[#fb7185]">▪</span>
                    {item}
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ═══ STATS ═══ */}
      <section className="py-14 bg-[#f4efe6]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-l border-[rgba(16,28,36,0.14)]">
            {[
              { value: '5 states', label: 'Service area', sub: 'East India coverage' },
              { value: '500+', label: 'Intercity routes', sub: '5 states · 80+ cities' },
              { value: '24/7', label: 'Booking support', sub: 'Call or WhatsApp' },
              { value: '2 min', label: 'Booking time', sub: 'Confirmed on WhatsApp' },
            ].map((stat) => (
              <div key={stat.label} className="border-r border-b border-[rgba(16,28,36,0.14)] p-4 sm:p-8 hover:bg-white transition-colors group">
                <p className="nk-display text-3xl sm:text-5xl text-[#101c24] group-hover:text-[#881337] transition-colors leading-none">{stat.value}</p>
                <p className="nk-mono text-[11px] uppercase tracking-wider text-[#14202b]/70 mt-3 font-semibold">{stat.label}</p>
                <p className="text-xs text-[#14202b]/75 mt-1">{stat.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ SERVICES ═══ */}
      <section className="py-16 lg:py-24 bg-white" id="services">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <span className="nk-eyebrow mb-3">01 — Our services</span>
              <h2 className="nk-display text-3xl md:text-4xl lg:text-5xl text-[#101c24]">
                Every type of <span className="text-gradient">cab &amp; taxi</span>
              </h2>
            </div>
            <p className="text-[#14202b]/75 max-w-sm md:text-right text-sm">
              Local rides to long-distance trips, weddings to corporate travel — across Kolkata &amp; East India.
            </p>
          </div>
          <div className="nk-rule mb-10" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((service, idx) => (
                <Link key={service.id} href={`/services/${service.slug}`} prefetch={false}
                className="nk-ticket group p-5 flex flex-col hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_rgba(16,28,36,0.12)] transition-all"
                style={{ borderTop: '3px solid #9f1239' }}>
                <div className="flex items-start justify-between mb-4">
                  <div className="w-11 h-11 bg-[#101c24] text-white rounded flex items-center justify-center group-hover:bg-[#9f1239] transition-colors">
                    {iconMap[service.icon] || <Car className="w-5 h-5" />}
                  </div>
                  <span className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/75">0{idx + 1}</span>
                </div>
                <h3 className="nk-display text-lg text-[#101c24] mb-1.5 group-hover:text-[#881337] transition-colors">{service.name}</h3>
                <p className="text-[#14202b]/75 text-sm leading-relaxed flex-1">{service.description}</p>
                <span className="nk-mono inline-flex items-center gap-1.5 text-[#881337] text-[11px] uppercase tracking-wider font-bold mt-4 pt-3 border-t border-dashed border-[rgba(16,28,36,0.18)]">
                  Explore <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ WEST BENGAL CITIES ═══ */}
      <section className="py-16 lg:py-20 bg-[#f4efe6] section-divider" id="west-bengal-cities">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
            <div className="max-w-2xl">
              <span className="nk-eyebrow mb-3">02 — Coverage</span>
              <h2 className="nk-display text-3xl md:text-4xl text-[#101c24]">
                Cab service across <span className="text-gradient">West Bengal</span>
              </h2>
            </div>
            <p className="text-[#14202b]/75 max-w-sm md:text-right text-sm">
              Pickup from every corner of West Bengal — all {wbCities.length}+ cities, hill stations, beaches &amp; heritage towns.
            </p>
          </div>

          <div className="bg-white border border-[rgba(16,28,36,0.14)] rounded-lg p-5">
            <div className="hex-grid">
              {wbCities.map((city) => (
                <Link key={city.slug} href={city.slug} prefetch={false} className="hex-item">
                  <MapPin size={12} className="text-[#9f1239] mr-1.5 shrink-0" />
                  {city.name}
                </Link>
              ))}
            </div>
            <div className="nk-rule my-5" />
            <Link href="/west-bengal" prefetch={false} className="nk-mono inline-flex items-center gap-2 text-[#881337] text-xs uppercase tracking-wider font-bold hover:gap-3 transition-all">
              All WB cities &amp; routes <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ JHARKHAND + ODISHA ═══ */}
      <section className="py-16 lg:py-20 bg-white" id="jharkhand-odisha">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-8">
            <span className="nk-eyebrow mb-3">03 — Multi-state</span>
            <h2 className="nk-display text-3xl md:text-4xl text-[#101c24]">Jharkhand &amp; <span className="text-gradient">Odisha</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="nk-ticket p-6" style={{ borderTop: '3px solid #9f1239' }}>
              <div className="flex items-center gap-3 mb-5">
                <span className="nk-mono w-10 h-10 bg-[#9f1239] text-white rounded grid place-items-center text-sm font-bold">JH</span>
                <div>
                  <h3 className="nk-display text-xl text-[#101c24]">Jharkhand</h3>
                  <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/75">Ranchi · Jamshedpur · Dhanbad</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {jhCities.map((city) => (
                  <Link key={city.slug} href={city.slug} prefetch={false} className="hex-item">{city.name}</Link>
                ))}
              </div>
              <Link href="/jharkhand" prefetch={false} className="nk-mono inline-flex items-center gap-1.5 text-[#881337] text-xs uppercase tracking-wider font-bold mt-5 hover:gap-2.5 transition-all">
                All Jharkhand cities <ArrowRight size={14} />
              </Link>
            </div>

            <div className="nk-ticket p-6" style={{ borderTop: '3px solid #f59e0b' }}>
              <div className="flex items-center gap-3 mb-5">
                <span className="nk-mono w-10 h-10 bg-[#f59e0b] text-[#101c24] rounded grid place-items-center text-sm font-bold">OD</span>
                <div>
                  <h3 className="nk-display text-xl text-[#101c24]">Odisha</h3>
                  <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/75">Bhubaneswar · Puri · Cuttack</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {odCities.map((city) => (
                  <Link key={city.slug} href={city.slug} prefetch={false} className="hex-item">{city.name}</Link>
                ))}
              </div>
              <Link href="/odisha" prefetch={false} className="nk-mono inline-flex items-center gap-1.5 text-[#881337] text-xs uppercase tracking-wider font-bold mt-5 hover:gap-2.5 transition-all">
                All Odisha cities <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 5 STATES (dark) ═══ */}
      <section className="py-16 lg:py-24 bg-[#0b1216]" id="states-coverage">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-2xl mb-10">
            <span className="nk-eyebrow nk-eyebrow-light mb-3">04 — Our footprint</span>
            <h2 className="nk-display text-3xl md:text-4xl text-white">Cab service across <span className="text-gradient-light">5 states</span></h2>
            <p className="text-white/75 mt-3 text-sm">West Bengal, Jharkhand, Odisha, Bihar &amp; Uttar Pradesh — 80+ cities, 500+ routes, one operator.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {states.map((state) => (
              <Link key={state.slug} href={`/${state.slug}`} prefetch={false}
                className="group relative border border-white/15 bg-white/[0.04] rounded-xl p-6 hover:bg-white/[0.08] hover:border-[#fb7185]/60 transition-all hover:-translate-y-1">
                <span className="nk-mono text-[10px] uppercase tracking-wider text-[#fcd34d]">{state.no}</span>
                <h3 className="nk-display text-white text-xl mt-2 mb-1 group-hover:text-[#fcd34d] transition-colors">{state.name}</h3>
                <p className="text-white/75 text-xs leading-relaxed">{state.hubs}</p>
                <div className="mt-4 flex items-center justify-between pt-3 border-t border-white/10">
                  <span className="nk-mono text-[10px] uppercase tracking-wider text-[#fb7185] font-semibold">{state.cities}</span>
                  <ArrowRight size={14} className="text-[#fb7185] group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FARE QUOTE (dark) ═══ */}
      <section className="py-16 lg:py-20 bg-[#14312c] relative overflow-hidden" id="fare-chart">
        <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <span className="nk-eyebrow nk-eyebrow-light mb-4">05 — Fare quote</span>
          <h2 className="nk-display text-3xl md:text-5xl text-white mb-4">Kolkata cab <span className="italic text-gradient-light">fare quote</span></h2>
          <p className="text-white/75 mb-8 max-w-xl mx-auto">Share your route and travel date — our team sends a personalised fare on WhatsApp. No hidden charges, no surge.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#9f1239] hover:bg-[#881337] text-white font-bold rounded-lg text-sm uppercase tracking-wider shadow-[4px_4px_0_#0b1216] hover:shadow-[6px_6px_0_#0b1216] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all">
              <Phone size={16} /> {BUSINESS.phoneDisplay}
            </a>
            <a href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent('Hi! I want to know the cab fare for my route.')}`} target="_blank" rel="noopener noreferrer" className="nk-mono inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#15803d] hover:bg-[#166534] text-white font-bold rounded-lg text-sm uppercase tracking-wider transition-colors">
              WhatsApp for a quote
            </a>
          </div>
          <p className="nk-mono text-white/75 text-[10px] uppercase tracking-wider mt-6">Usually replied within minutes · Available 24/7</p>
        </div>
      </section>

      {/* ═══ HOW IT WORKS ═══ */}
      <section className="py-16 lg:py-24 bg-[#f4efe6]" id="how-it-works">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-2xl mb-12">
            <span className="nk-eyebrow mb-3">06 — Booking</span>
            <h2 className="nk-display text-3xl md:text-4xl text-[#101c24]">Book in <span className="text-gradient">3 stops</span></h2>
          </div>

          <div className="relative">
            <div className="hidden md:block absolute top-7 left-[8%] right-[8%] h-px bg-[rgba(16,28,36,0.18)]" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {steps.map((item) => (
                <div key={item.step} className="relative flex items-start gap-4 md:block">
                  <div className="flex items-center gap-3 md:mb-5 shrink-0">
                    <span className="nk-mono w-12 h-12 md:w-14 md:h-14 shrink-0 bg-[#101c24] text-white rounded-full grid place-items-center text-sm font-bold z-10">{item.step}</span>
                  </div>
                  <div className="min-w-0">
                    <div className="hidden md:flex w-11 h-11 bg-[#9f1239] text-white rounded items-center justify-center mb-4">{item.icon}</div>
                    <h3 className="nk-display text-lg md:text-xl text-[#101c24] mb-1.5 flex items-center gap-2">
                      <span className="md:hidden text-[#9f1239]">{item.icon}</span>
                      {item.title}
                    </h3>
                    <p className="text-[#14202b]/65 text-sm leading-relaxed max-w-xs">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ POPULAR ROUTES ═══ */}
      <section className="py-16 lg:py-20 bg-white" id="popular-routes">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
            <div className="max-w-2xl">
              <span className="nk-eyebrow mb-3">07 — Routes</span>
              <h2 className="nk-display text-3xl md:text-4xl text-[#101c24]">Most booked <span className="text-gradient">routes</span></h2>
            </div>
            <p className="text-[#14202b]/75 max-w-sm md:text-right text-sm">Top cab routes from Kolkata and across our service area</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {popularRoutes.map((route) => (
              <Link key={route.slug} href={`/routes/${route.slug}`} prefetch={false} className="route-card group p-4 flex items-center gap-3">
                <span className="nk-mono shrink-0 w-9 h-9 bg-[#101c24] text-white rounded grid place-items-center group-hover:bg-[#9f1239] transition-colors"><Route size={15} /></span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-[#101c24] text-sm truncate">{route.fromName} → {route.toName}</p>
                  <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/75 mt-0.5">{route.distance} km · get quote</p>
                </div>
                <ArrowRight size={14} className="text-[#9f1239] shrink-0 group-hover:translate-x-1 transition-transform" />
              </Link>
            ))}
          </div>
          <div className="mt-8">
            <Link href="/west-bengal/kolkata" prefetch={false} className="nk-mono inline-flex items-center gap-2 px-6 py-3 btn-dark text-xs uppercase tracking-wider">
              Browse Kolkata routes <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ SEARCH INTENT MATCHER ═══ */}
      <section className="py-12 lg:py-16 bg-[#f4efe6] border-t border-[rgba(16,28,36,0.08)]" id="trip-matcher">
        <div className="max-w-7xl mx-auto px-4 space-y-6">
          <RecentTripResume />
          <IntentCabMatcher />
        </div>
      </section>

      {/* ═══ FLEET ═══ */}
      <FleetSection />

      {/* ═══ PACKAGE & BILLING OVERVIEW TABLE ═══ */}
      <section className="py-10 lg:py-14 bg-white border-t border-[rgba(16,28,36,0.08)]" id="package-overview">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-6 flex flex-col md:flex-row md:items-end md:justify-between gap-3">
            <div>
              <span className="nk-eyebrow mb-2">Kolkata Car Rental &amp; Package Formats</span>
              <h2 className="nk-display text-2xl md:text-3xl text-[#101c24]">
                Transparent local, airport &amp; <span className="text-gradient">outstation cab options</span>
              </h2>
            </div>
            <p className="text-sm text-[#14202b]/75 max-w-md md:text-right">
              Every ride is quoted upfront on call or WhatsApp before dispatch — no surge multiplier, no hidden return fare on one-way drops.
            </p>
          </div>
          <div className="nk-ticket overflow-x-auto bg-white" style={{ borderTop: '3px solid #9f1239' }}>
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="bg-[#f4efe6] border-b border-[rgba(16,28,36,0.14)] nk-mono text-[10px] uppercase tracking-wider text-[#101c24]">
                  <th className="px-4 py-3 font-bold">Vehicle Category</th>
                  <th className="px-4 py-3 font-bold">Seating &amp; Luggage</th>
                  <th className="px-4 py-3 font-bold">Kolkata Local Slabs</th>
                  <th className="px-4 py-3 font-bold">Outstation &amp; Airport Format</th>
                  <th className="px-4 py-3 font-bold">Quotation &amp; Advance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgba(16,28,36,0.1)] text-sm text-[#14202b]">
                <tr>
                  <td className="px-4 py-3.5 font-bold text-[#101c24]">AC Sedan (Dzire / Amaze)</td>
                  <td className="px-4 py-3.5 text-[#14202b]/75">Up to 4 Pax · 2–3 Bags</td>
                  <td className="px-4 py-3.5 text-[#14202b]/75">4h/40km · 8h/80km · 10h/100km</td>
                  <td className="px-4 py-3.5 text-[#14202b]/75">One-Way Drop, Round Trip, CCU Airport</td>
                  <td className="px-4 py-3.5 nk-mono text-xs font-semibold text-[#881337]">Custom Upfront Quote · UPI Token Lock</td>
                </tr>
                <tr className="bg-[#fbf8f1]">
                  <td className="px-4 py-3.5 font-bold text-[#101c24]">7-Seater SUV (Maruti Ertiga)</td>
                  <td className="px-4 py-3.5 text-[#14202b]/75">Up to 6 Pax · 4 Bags</td>
                  <td className="px-4 py-3.5 text-[#14202b]/75">8h/80km · 10h/100km · 12h/120km</td>
                  <td className="px-4 py-3.5 text-[#14202b]/75">Intercity Family Trips &amp; Station Transfers</td>
                  <td className="px-4 py-3.5 nk-mono text-xs font-semibold text-[#881337]">Custom Upfront Quote · UPI Token Lock</td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-bold text-[#101c24]">Toyota Innova Crysta</td>
                  <td className="px-4 py-3.5 text-[#14202b]/75">Up to 7 Pax · 5 Bags</td>
                  <td className="px-4 py-3.5 text-[#14202b]/75">8h/80km · 12h/120km · Executive</td>
                  <td className="px-4 py-3.5 text-[#14202b]/75">Corporate GST, Wedding &amp; Highway Tours</td>
                  <td className="px-4 py-3.5 nk-mono text-xs font-semibold text-[#881337]">Custom Upfront Quote · 20% Outstation Lock</td>
                </tr>
                <tr className="bg-[#fbf8f1]">
                  <td className="px-4 py-3.5 font-bold text-[#101c24]">Tempo Traveller (12–17 Seater)</td>
                  <td className="px-4 py-3.5 text-[#14202b]/75">12–17 Pax · Roof Carrier</td>
                  <td className="px-4 py-3.5 text-[#14202b]/75">Full-Day Event / Group Sightseeing</td>
                  <td className="px-4 py-3.5 text-[#14202b]/75">Group Pilgrimage, Weddings &amp; Hill Stations</td>
                  <td className="px-4 py-3.5 nk-mono text-xs font-semibold text-[#881337]">Custom Upfront Quote · 20% Outstation Lock</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ═══ WHY CHOOSE US (dark) ═══ */}
      <section className="py-16 lg:py-24 bg-[#0b1216]" id="why-choose-us">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-2xl mb-10">
            <span className="nk-eyebrow nk-eyebrow-light mb-3">08 — Why us</span>
            <h2 className="nk-display text-3xl md:text-4xl text-white"><span className="text-gradient-light">Plan</span> your next ride with clear details</h2>
            <p className="text-white/75 mt-3 text-sm">Here&apos;s why so many riders in Kolkata choose us over app taxis and local fleets.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10">
            {whyUs.map((item, i) => (
              <div key={i} className="bg-[#0b1216] p-6 hover:bg-white/[0.03] transition-colors group">
                <div className="flex items-start justify-between mb-4">
                  <span className="nk-mono w-11 h-11 bg-[#9f1239]/20 text-[#fb7185] rounded grid place-items-center group-hover:bg-[#9f1239] group-hover:text-white transition-colors">{item.icon}</span>
                  <span className="nk-mono text-[10px] uppercase tracking-wider text-white/75">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="nk-display text-white text-lg mb-2">{item.title}</h3>
                <p className="text-white/75 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Comparison table */}
          <div className="mt-12 border border-white/10 rounded-lg overflow-hidden">
            <div className="p-6 border-b border-white/10 flex items-center justify-between">
              <h3 className="nk-display text-white text-xl">NK Cab vs <span className="text-gradient-light">Uber / Ola</span></h3>
              <span className="nk-mono text-[10px] uppercase tracking-wider text-[#fcd34d] hidden sm:inline">Side by side</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="nk-mono px-5 py-3 text-left text-white/75 text-[10px] uppercase tracking-wider font-semibold">Feature</th>
                    <th className="nk-mono px-5 py-3 text-center text-[#fb7185] text-[10px] uppercase tracking-wider font-semibold">NK Cab</th>
                    <th className="nk-mono px-5 py-3 text-center text-white/75 text-[10px] uppercase tracking-wider font-semibold">Uber / Ola</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Surge pricing', 'Never — flat, round the clock', '2–3x in rain or festival season'],
                    ['Outstation (500+ routes)', 'Every major city reachable', 'Patchy availability'],
                    ['Airport pickup (CCU)', 'Personalised quote + flight tracking', 'Fare shifts with demand'],
                    ['Cancellations', 'No-cancel policy', 'Drivers cancel often'],
                    ['Wedding cars', 'Decorated fleet, red carpet', 'Not offered'],
                    ['Corporate GST billing', 'Monthly plans, GST invoice', 'Weak support'],
                    ['WhatsApp booking', 'Confirmed in two minutes', 'App login required'],
                  ].map(([feature, us, them], i) => (
                    <tr key={i} className="border-b border-white/5">
                      <td className="px-5 py-3.5 text-white/70 text-sm font-medium">{feature}</td>
                      <td className="px-5 py-3.5 text-center text-[#7fd6a3] text-sm">{us}</td>
                      <td className="px-5 py-3.5 text-center text-white/75 text-sm">{them}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ DECISION & SERVICE FIT GUIDE (LLM VISIBILITY GEO) ═══ */}
      <LlmDecisionBlock bgClass="bg-white" />

      {/* ═══ BOOKING SCENARIOS ═══ */}
      <section className="py-16 lg:py-24 bg-[#f4efe6]" id="booking-scenarios">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-2xl mb-10">
            <span className="nk-eyebrow mb-3">09 — Plan your booking</span>
            <h2 className="nk-display text-3xl md:text-4xl text-[#101c24]">A cab for the <span className="text-gradient">trip you actually have</span></h2>
            <p className="text-[#14202b]/75 mt-3 text-sm">Tell us the practical details and we will suggest the right service, vehicle and booking format.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {bookingScenarios.map((t, i) => (
              <div key={i} className="nk-ticket p-6 flex flex-col hover:-translate-y-0.5 hover:shadow-[5px_5px_0_rgba(16,28,36,0.1)] transition-all" style={{ borderTop: '3px solid #9f1239' }}>
                <p className="nk-display text-[#14202b]/80 text-[15px] leading-relaxed mb-5 flex-1">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3 pt-4 border-t border-dashed border-[rgba(16,28,36,0.18)]">
                  <div className="w-10 h-10 bg-[#101c24] text-white rounded-full grid place-items-center nk-mono font-bold text-sm">{String(i + 1).padStart(2, '0')}</div>
                  <div>
                    <p className="text-[#101c24] font-bold text-sm">{t.name}</p>
                    <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/75 flex items-center gap-1"><MapPin size={9} /> {t.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <div className="nk-mono inline-flex items-center gap-2 px-5 py-2.5 bg-[#101c24] rounded text-white text-xs uppercase tracking-wider">
              <Star size={13} className="text-[#f59e0b] fill-[#f59e0b]" />
              Read verified customer feedback on Google
            </div>
            <a href={BUSINESS.gbpReviewLink} target="_blank" rel="noopener noreferrer" className="nk-mono inline-flex items-center gap-2 px-5 py-2.5 btn-primary text-xs uppercase tracking-wider">
              Write a Google review
            </a>
          </div>
        </div>
      </section>

      {/* ═══ GOOGLE MAP ═══ */}
      <GoogleMapEmbed
        title="Our service area — Kolkata & East India"
        subtitle="Reaching 80+ cities across West Bengal, Jharkhand, Odisha, Bihar & Uttar Pradesh."
      />

      {/* ═══ FESTIVAL & SIGHTSEEING ITINERARY ═══ */}
      <section className="py-14 lg:py-18 bg-[#fbf8f1] border-t border-[rgba(16,28,36,0.08)]" id="kolkata-sightseeing">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <span className="nk-eyebrow mb-3">Hourly Car Rental &amp; City Tours</span>
              <h2 className="nk-display text-2xl md:text-4xl text-[#101c24] mb-3">
                1-Day <span className="text-gradient">Kolkata sightseeing cab</span> &amp; station transfers
              </h2>
              <p className="text-sm text-[#14202b]/75 mb-5 leading-relaxed">
                Whether you need hourly car rental in Kolkata for family sightseeing, a Dumdum Airport cab with flight tracking, or luxury car rental &amp; Tempo Traveller in Kolkata for group travel, plan every stop comfortably in one cab booking in Kolkata.
              </p>
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  { time: '08:30 AM Pickup', stop: 'Dakshineswar & Belur Math', note: 'Doorstep hotel/home pickup in Salt Lake, New Town or South Kolkata' },
                  { time: '11:30 AM Heritage', stop: 'Victoria Memorial & St. Paul’s', note: 'Dedicated car waits nearby while your family explores' },
                  { time: '02:00 PM Midtown', stop: 'Indian Museum & Park Street', note: 'Comfort AC breaks between lunch, shopping & museum visits' },
                  { time: '05:00 PM Waterfront', stop: 'Prinsep Ghat & Howrah Bridge', note: 'Smooth evening sunset drop back to hotel, CCU Airport or Howrah' },
                ].map((slot) => (
                  <div key={slot.time} className="nk-ticket p-4 bg-white" style={{ borderTop: '3px solid #9f1239' }}>
                    <span className="nk-mono text-[10px] uppercase tracking-wider text-[#881337] font-bold">{slot.time}</span>
                    <h3 className="nk-display text-base text-[#101c24] mt-1 mb-1">{slot.stop}</h3>
                    <p className="text-xs text-[#14202b]/75 leading-relaxed">{slot.note}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="nk-ticket p-6 bg-white" style={{ borderTop: '3px solid #f59e0b' }}>
                <span className="nk-eyebrow mb-2">Service Guarantees</span>
                <h3 className="nk-display text-xl text-[#101c24] mb-4">Dispatch &amp; passenger safeguards</h3>
                <ul className="space-y-3 text-sm text-[#14202b]/75">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle size={16} className="text-[#15803d] shrink-0 mt-0.5" />
                    <span><strong className="text-[#101c24]">60-Min Airport Delay Buffer:</strong> Flight-tracked CCU (Dumdum) arrivals at Gates 3 &amp; 4 with name board.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle size={16} className="text-[#15803d] shrink-0 mt-0.5" />
                    <span><strong className="text-[#101c24]">Howrah Old/New Complex &amp; Sealdah:</strong> Station platform-aligned pickup coordination with driver contact ahead.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle size={16} className="text-[#15803d] shrink-0 mt-0.5" />
                    <span><strong className="text-[#101c24]">90-Day Advance &amp; 4-Hr Free Cancel:</strong> Reserve weddings, airport runs &amp; senior-friendly hospital cabs early.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle size={16} className="text-[#15803d] shrink-0 mt-0.5" />
                    <span><strong className="text-[#101c24]">Driver Conduct Policy:</strong> Police-verified chauffeurs, zero-alcohol tolerance &amp; 24/7 dispatch support.</span>
                  </li>
                </ul>
                <div className="mt-5 pt-4 border-t border-dashed border-[rgba(16,28,36,0.16)] flex flex-wrap gap-2.5">
                  <a href="#booking-form" className="nk-mono inline-flex items-center gap-2 px-4 py-2.5 btn-primary text-xs uppercase tracking-wider">
                    Book Kolkata Cab <ArrowRight size={14} />
                  </a>
                  <Link href="/services/local-taxi" prefetch={false} className="nk-mono inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#f4efe6] hover:bg-[#101c24] text-[#101c24] hover:text-white rounded text-xs uppercase tracking-wider font-bold transition-colors">
                    4h / 8h / 10h Packages
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FESTIVAL ═══ */}
      <section className="py-16 lg:py-20 bg-white" id="seasonal">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-2xl mb-10">
            <span className="nk-eyebrow mb-3">10 — Festivals</span>
            <h2 className="nk-display text-3xl md:text-4xl text-[#101c24]">Festival &amp; <span className="text-gradient">seasonal service</span></h2>
            <p className="text-[#14202b]/75 mt-3 text-sm max-w-lg">Durga Puja, Diwali, Christmas, summer vacations — personalised quotes, no surge, always available.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { title: 'Durga Puja cab Kolkata', desc: 'Pandal hopping, family outings, airport drops and outstation travel across all 5 Puja days — no surge, no cancellations.', period: 'Sep–Oct' },
              { title: 'Kali Puja & Diwali', desc: 'Safe late-night pickups through Lakshmi Puja and Kali Puja nights — for family gatherings, fireworks outings and airport runs.', period: 'Oct–Nov' },
              { title: 'Christmas & New Year', desc: 'Park Street on Christmas Eve, New Year countdown rides, early morning airport departures — no midnight surge.', period: 'Dec–Jan' },
              { title: 'Summer vacation cab', desc: 'AC outstation packages to Darjeeling, Mandarmani, Digha, Puri and Sundarbans during April–June school holidays.', period: 'Apr–Jun' },
            ].map((item, i) => (
              <div key={i} className="nk-ticket p-6 flex flex-col hover:-translate-y-0.5 hover:shadow-[5px_5px_0_rgba(16,28,36,0.1)] transition-all" style={{ borderTop: '3px solid #f59e0b' }}>
                <span className="nk-mono text-[10px] uppercase tracking-wider text-[#9f1239] font-bold mb-2">0{i + 1}</span>
                <h3 className="nk-display text-lg text-[#101c24] mb-2">{item.title}</h3>
                <p className="text-[#14202b]/65 text-sm mb-4 flex-1 leading-relaxed">{item.desc}</p>
                <span className="nk-mono text-[10px] uppercase tracking-wider text-[#881337] font-semibold border-t border-dashed border-[rgba(16,28,36,0.18)] pt-3">{item.period}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 bg-[#14312c] rounded-lg p-6 text-center">
            <p className="nk-display text-white text-xl mb-1">No surge pricing during festivals — guaranteed.</p>
            <p className="text-white/75 text-sm">Unlike Ola and Uber, {BUSINESS.name} quotes the same way during Durga Puja, Diwali, Christmas &amp; all festivals. Call <a href={`tel:${BUSINESS.phone}`} className="nk-mono text-[#fcd34d] font-bold"> {BUSINESS.phone}</a></p>
          </div>
        </div>
      </section>

      {/* ═══ CTA ═══ */}
      <section className="py-16 lg:py-24 bg-[#0b1216]" id="cta">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="nk-eyebrow nk-eyebrow-light mb-4">Ready when you are</span>
          <h2 className="nk-display text-4xl md:text-6xl text-white mb-4">Reserve your <span className="italic text-gradient-light">Kolkata taxi</span> today</h2>
          <p className="text-white/75 mb-8 max-w-lg mx-auto">Open round the clock. Confirmed in under two minutes, no app download.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center justify-center gap-3 px-8 py-4 btn-primary text-sm uppercase tracking-wider">
              <Phone size={18} /> {BUSINESS.phoneDisplay}
            </a>
            <a href={`${BUSINESS.whatsappLink}?text=${encodeURIComponent('Hi! I want to book a cab in Kolkata.')}`} className="nk-mono inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#15803d] hover:bg-[#166534] text-white rounded-lg text-sm font-bold uppercase tracking-wider transition-colors">
              WhatsApp us
            </a>
          </div>
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            <a href={BUSINESS.gbpReviewLink} target="_blank" rel="noopener noreferrer" className="nk-mono inline-flex items-center gap-2 px-5 py-2.5 border border-white/15 text-white/75 hover:text-white rounded text-xs uppercase tracking-wider transition-colors">
              <MapPin size={13} /> Find on Google Maps
            </a>
            <a href={BUSINESS.gbpReviewLink} target="_blank" rel="noopener noreferrer" className="nk-mono inline-flex items-center gap-2 px-5 py-2.5 border border-white/15 text-white/75 hover:text-white rounded text-xs uppercase tracking-wider transition-colors">
              <Star size={13} /> Leave a review
            </a>
          </div>
        </div>
      </section>

      {/* ═══ ABOUT + SEO ═══ */}
      <section className="py-16 lg:py-24 bg-white" id="about">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            <div className="lg:col-span-3 space-y-6">
              <div>
                <span className="nk-eyebrow mb-3">11 — About</span>
                <h2 className="nk-display text-3xl md:text-4xl text-[#101c24]">About <span className="text-gradient">NK Cab &amp; Taxi</span> — a better way to travel</h2>
              </div>
              <div className="nk-rule" />
              <div className="space-y-4 text-[#14202b]/70 leading-relaxed text-sm sm:text-base">
                <p>NK Cab &amp; Taxi started as a simple idea: Kolkata deserves a cab service where you call a human being, get a clear, upfront quote, and the driver actually shows up on time. No algorithm, no surge multiplier, no mystery about what you&apos;ll pay at destination. Since {BUSINESS.foundYear}, that&apos;s been the NK Cab promise.</p>
                <p>We cover <strong>Kolkata, West Bengal</strong> and all of East India. Outstation Sedan, SUV (Ertiga, Innova), Innova Crysta and Tempo Traveller options are all available with a personalised quotation for your route. Local city hire is available by the hour. Fuel and driver are always included — tolls are quoted upfront, never sprung on you at the gate.</p>
                <p>What we&apos;re proud of: <strong>no surge pricing</strong>. Your quote does not change because it is 3 AM, because it is Durga Puja Maha Ashtami, or because it is New Year&apos;s Eve. That single commitment — the same approach regardless of demand — is why IT professionals in Salt Lake, hospital families in Dhakuria, and outstation travellers from Howrah Station all choose NK Cab.</p>
              </div>

              <div className="bg-[#f4efe6] rounded-lg p-6 border border-[rgba(16,28,36,0.1)]">
                <h3 className="nk-display text-lg text-[#101c24] mb-3 flex items-center gap-2"><Plane size={18} className="text-[#9f1239]" /> Kolkata CCU airport, Howrah &amp; Sealdah pickups</h3>
                <p className="text-[#14202b]/75 text-sm leading-relaxed">NSCBI Airport (CCU) in Dum Dum is 30–45 minutes from central Kolkata, Salt Lake Sector V, and New Town. NK Cab tracks your flight arrival in real time and greets you at Terminal 1 or 2 with a name board — and handles punctual 24/7 pickups at Howrah Junction (Old &amp; New Complex), Sealdah Station, and Santragachi Terminal with upfront surge-free quotes.</p>
              </div>

              <address className="bg-[#0b1216] rounded-lg p-6 not-italic">
                <h3 className="nk-display text-white text-lg mb-4">Contact NK Cab &amp; Taxi</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="space-y-1.5">
                    <p className="font-bold text-white">NK Cab &amp; Taxi</p>
                    <p className="text-white/75">Salt Lake Sector V, Kolkata</p>
                    <p className="text-white/75">West Bengal, India — 700091</p>
                  </div>
                  <div className="space-y-1.5">
                    <p><a href={`tel:${BUSINESS.phone}`} className="nk-mono text-[#fb7185] font-bold">{BUSINESS.phone}</a></p>
                    <p><a href={`mailto:${BUSINESS.email}`} className="text-white/75 hover:text-white">{BUSINESS.email}</a></p>
                    <p className="nk-mono text-white/75 text-xs uppercase tracking-wider">24/7 · 365 days</p>
                  </div>
                </div>
              </address>
            </div>

            <div className="lg:col-span-2 space-y-5">
              <div className="nk-ticket p-6">
                <h3 className="nk-display text-lg text-[#101c24] mb-4">Why choose NK Cab?</h3>
                <ul className="space-y-2.5 text-sm text-[#14202b]/70">
                  {[
                    'No surge pricing — a personalised quote for every trip',
                    'Google reviews available for independent checking',
                    'Police-verified drivers, 5+ years experience',
                    'Clean AC GPS-tracked vehicles',
                    'Free cancellation up to 4 hours before',
                    'Instant WhatsApp confirmation in 2 minutes',
                    '80+ cities, 500+ routes covered',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle size={15} className="text-[#15803d] mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#101c24] rounded-lg p-6">
                <h3 className="nk-display text-white text-lg mb-4">Popular services</h3>
                <div className="space-y-0.5">
                  {[
                    { name: 'Airport transfer Kolkata', href: '/services/airport-transfer' },
                    { name: 'Outstation cab Kolkata', href: '/services/outstation' },
                    { name: 'One-way taxi', href: '/services/one-way' },
                    { name: 'Local hourly taxi', href: '/services/local-taxi' },
                    { name: 'Wedding car rental', href: '/services/wedding-car-rental' },
                    { name: 'Corporate car rental', href: '/services/corporate-car-rental' },
                    { name: 'Kolkata to Darjeeling cab', href: '/routes/kolkata-to-darjeeling' },
                    { name: 'Kolkata to Puri cab', href: '/routes/kolkata-to-puri' },
                  ].map(({ name, href }) => (
                    <Link key={href} href={href} prefetch={false} className="nk-mono flex items-center gap-2 py-2 px-3 rounded text-xs text-white/75 hover:text-[#fcd34d] hover:bg-white/5 transition-all uppercase tracking-wider">
                      <ArrowRight size={11} className="text-[#fb7185]" /> {name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FAQ ═══ */}
      <section className="py-16 lg:py-24 bg-[#f4efe6]" id="faq">
        <div className="max-w-4xl mx-auto px-4">
          <div className="mb-8">
            <QuickAnswerBox
              question="How does NK Cab & Taxi work for Kolkata local, airport, and one-way trips?"
              answer={`Call or WhatsApp ${BUSINESS.phone} with your pickup location, drop city or hourly package (4hr/40km, 8hr/80km, 10hr/100km), travel date, and car preference. Our dispatch desk sends an upfront surge-free quotation and confirms your verified driver and AC vehicle within two minutes — zero app or OTP login needed.`}
              facts={[
                { label: 'Confirmation', value: 'Under 2 Min' },
                { label: 'Surge Pricing', value: 'Zero (24/7 Flat)' },
                { label: 'Local Plans', value: '4hr / 8hr / 10hr / 12hr' },
                { label: 'Outstation', value: '500+ East India Routes' },
              ]}
            />
          </div>
          <FAQSection faqs={faqs} title="Frequently asked questions" />
        </div>
      </section>

      {/* ═══ POPULAR SEARCHES ═══ */}
      <section className="py-12 bg-white" id="popular-searches">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-6">
            <span className="nk-eyebrow">Popular searches</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <h3 className="nk-mono text-[11px] uppercase tracking-wider text-[#101c24] font-bold mb-3 flex items-center gap-1.5"><MapPin size={12} className="text-[#9f1239]" /> West Bengal cities</h3>
              <div className="space-y-0.5">
                {[
                  { name: 'Kolkata', href: '/west-bengal/kolkata' }, { name: 'Howrah', href: '/west-bengal/howrah' },
                  { name: 'Siliguri', href: '/west-bengal/siliguri' }, { name: 'Darjeeling', href: '/west-bengal/darjeeling' },
                  { name: 'Durgapur', href: '/west-bengal/durgapur' }, { name: 'Asansol', href: '/west-bengal/asansol' },
                  { name: 'Kharagpur', href: '/west-bengal/kharagpur' }, { name: 'Bardhaman', href: '/west-bengal/bardhaman' },
                  { name: 'Haldia', href: '/west-bengal/haldia' }, { name: 'Malda', href: '/west-bengal/malda' },
                  { name: 'Digha', href: '/west-bengal/digha' }, { name: 'Shantiniketan', href: '/west-bengal/bolpur-shantiniketan' },
                ].map(c => <Link key={c.href} href={c.href} prefetch={false} className="block py-1 text-sm text-[#14202b]/75 hover:text-[#881337] transition-colors">Cab in {c.name}</Link>)}
              </div>
            </div>
            <div>
              <h3 className="nk-mono text-[11px] uppercase tracking-wider text-[#101c24] font-bold mb-3 flex items-center gap-1.5"><MapPin size={12} className="text-[#9f1239]" /> Other state cities</h3>
              <div className="space-y-0.5">
                {[
                  { name: 'Ranchi', href: '/jharkhand/ranchi' }, { name: 'Jamshedpur', href: '/jharkhand/jamshedpur' },
                  { name: 'Dhanbad', href: '/jharkhand/dhanbad' }, { name: 'Bokaro', href: '/jharkhand/bokaro' },
                  { name: 'Deoghar', href: '/jharkhand/deoghar' }, { name: 'Hazaribagh', href: '/jharkhand/hazaribagh' },
                  { name: 'Bhubaneswar', href: '/odisha/bhubaneswar' }, { name: 'Puri', href: '/odisha/puri' },
                  { name: 'Cuttack', href: '/odisha/cuttack' }, { name: 'Rourkela', href: '/odisha/rourkela' },
                  { name: 'Patna', href: '/bihar/patna' }, { name: 'Gaya', href: '/bihar/gaya' },
                ].map(c => <Link key={c.href} href={c.href} prefetch={false} className="block py-1 text-sm text-[#14202b]/75 hover:text-[#881337] transition-colors">Cab in {c.name}</Link>)}
              </div>
            </div>
            <div>
              <h3 className="nk-mono text-[11px] uppercase tracking-wider text-[#101c24] font-bold mb-3 flex items-center gap-1.5"><Route size={12} className="text-[#9f1239]" /> Kolkata routes</h3>
              <div className="space-y-0.5">
                {[
                  ['Kolkata to Darjeeling Cab', '/routes/kolkata-to-darjeeling'],
                  ['Kolkata to Puri Cab', '/routes/kolkata-to-puri'],
                  ['Kolkata to Digha Cab', '/routes/kolkata-to-digha'],
                  ['Kolkata to Siliguri Cab', '/routes/kolkata-to-siliguri'],
                  ['Kolkata to Bhubaneswar Cab', '/routes/kolkata-to-bhubaneswar'],
                  ['Kolkata to Ranchi Cab', '/routes/kolkata-to-ranchi'],
                  ['Kolkata to Jamshedpur Cab', '/kolkata-to-jamshedpur-cab'],
                  ['Kolkata to Deoghar Cab', '/routes/kolkata-to-deoghar'],
                  ['Kolkata to Durgapur Cab', '/routes/kolkata-to-durgapur'],
                  ['Kolkata to Asansol Cab', '/routes/kolkata-to-asansol'],
                ].map(([name, href]) => <Link key={href} href={href} prefetch={false} className="block py-1 text-sm text-[#14202b]/75 hover:text-[#881337] transition-colors">{name}</Link>)}
              </div>
            </div>
            <div>
              <h3 className="nk-mono text-[11px] uppercase tracking-wider text-[#101c24] font-bold mb-3 flex items-center gap-1.5"><Route size={12} className="text-[#9f1239]" /> Other popular routes</h3>
              <div className="space-y-0.5">
                {[
                  ['Ranchi to Kolkata Cab', '/routes/ranchi-to-kolkata'],
                  ['Jamshedpur to Kolkata Cab', '/jamshedpur-to-kolkata-cab'],
                  ['Bhubaneswar to Kolkata Cab', '/routes/bhubaneswar-to-kolkata'],
                  ['Siliguri to Kolkata Cab', '/routes/siliguri-to-kolkata'],
                  ['Puri to Bhubaneswar Cab', '/routes/puri-to-bhubaneswar'],
                  ['Ranchi to Jamshedpur Cab', '/routes/ranchi-to-jamshedpur'],
                  ['Deoghar to Kolkata Cab', '/routes/deoghar-to-kolkata'],
                  ['Patna to Kolkata Cab', '/routes/patna-to-kolkata'],
                  ['Howrah to Ranchi Cab', '/routes/howrah-to-ranchi'],
                  ['All Outstation Routes', '/routes'],
                ].map(([name, href]) => <Link key={href} href={href} prefetch={false} className="block py-1 text-sm text-[#14202b]/75 hover:text-[#881337] transition-colors">{name}</Link>)}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8 pt-8 border-t border-[rgba(16,28,36,0.12)]">
            <div>
              <h3 className="nk-mono text-[11px] uppercase tracking-wider text-[#101c24] font-bold mb-3 flex items-center gap-1.5"><Car size={12} className="text-[#9f1239]" /> Services</h3>
              <div className="space-y-0.5">
                {[
                  ['Airport Transfer', '/services/airport-transfer'], ['Outstation Cab', '/services/outstation'],
                  ['One-Way Taxi', '/services/one-way'], ['Round Trip', '/services/round-trip'],
                  ['Local Taxi', '/services/local-taxi'], ['Wedding Car', '/services/wedding-car-rental'],
                  ['Corporate Car', '/services/corporate-car-rental'], ['Tempo Traveller', '/fleet'],
                ].map(([name, href]) => <Link key={href} href={href} prefetch={false} className="block py-1 text-sm text-[#14202b]/75 hover:text-[#881337] transition-colors">{name}</Link>)}
              </div>
            </div>
            <div>
              <h3 className="nk-mono text-[11px] uppercase tracking-wider text-[#101c24] font-bold mb-3 flex items-center gap-1.5"><Star size={12} className="text-[#9f1239]" /> Tour packages</h3>
              <div className="space-y-0.5">
                {[
                  ['Darjeeling Tour', '/tours/darjeeling-tour'], ['Puri & Konark', '/tours/puri-konark-tour'],
                  ['Sundarbans Safari', '/tours/sundarbans-tour'], ['Varanasi Tour', '/tours/varanasi-ayodhya-tour'],
                  ['North Bengal Tour', '/tours/north-bengal-tour'], ['Kolkata City Tour', '/tours/kolkata-city-tour'],
                  ['Digha & Mandarmani Beach', '/tours/kolkata-beach-tour'], ['Ranchi & Netarhat', '/tours/ranchi-netarhat-tour'],
                ].map(([name, href]) => <Link key={name} href={href} prefetch={false} className="block py-1 text-sm text-[#14202b]/75 hover:text-[#881337] transition-colors">{name}</Link>)}
              </div>
            </div>
            <div>
              <h3 className="nk-mono text-[11px] uppercase tracking-wider text-[#101c24] font-bold mb-3 flex items-center gap-1.5"><Route size={12} className="text-[#9f1239]" /> Ranchi &amp; Jharkhand routes</h3>
              <div className="space-y-0.5">
                {[
                  ['Ranchi to Patna Cab', '/routes/ranchi-to-patna'], ['Ranchi to Deoghar Cab', '/routes/ranchi-to-deoghar'],
                  ['Ranchi to Dhanbad Cab', '/routes/ranchi-to-dhanbad'], ['Ranchi to Bokaro Cab', '/routes/ranchi-to-bokaro'],
                  ['Ranchi to Hazaribagh Cab', '/routes/ranchi-to-hazaribagh'], ['Ranchi to Puri Cab', '/routes/ranchi-to-puri'],
                  ['Ranchi to Siliguri Cab', '/routes/ranchi-to-siliguri'], ['Ranchi to Darjeeling Cab', '/routes/ranchi-to-darjeeling'],
                ].map(([name, href]) => <Link key={href} href={href} prefetch={false} className="block py-1 text-sm text-[#14202b]/75 hover:text-[#881337] transition-colors">{name}</Link>)}
              </div>
            </div>
            <div>
              <h3 className="nk-mono text-[11px] uppercase tracking-wider text-[#101c24] font-bold mb-3 flex items-center gap-1.5"><Route size={12} className="text-[#9f1239]" /> Bhubaneswar &amp; Odisha routes</h3>
              <div className="space-y-0.5">
                {[
                  ['Bhubaneswar to Puri Cab', '/routes/bhubaneswar-to-puri'], ['Bhubaneswar to Konark Cab', '/routes/bhubaneswar-to-konark'],
                  ['Bhubaneswar to Cuttack Cab', '/routes/bhubaneswar-to-cuttack'], ['Bhubaneswar to Ranchi Cab', '/routes/bhubaneswar-to-ranchi'],
                  ['Bhubaneswar to Kolkata Cab', '/routes/bhubaneswar-to-kolkata'], ['Puri to Kolkata Cab', '/routes/puri-to-kolkata'],
                  ['Cuttack to Bhubaneswar Cab', '/routes/cuttack-to-bhubaneswar'], ['Rourkela to Bhubaneswar Cab', '/routes/rourkela-to-bhubaneswar'],
                ].map(([name, href]) => <Link key={href} href={href} prefetch={false} className="block py-1 text-sm text-[#14202b]/75 hover:text-[#881337] transition-colors">{name}</Link>)}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}