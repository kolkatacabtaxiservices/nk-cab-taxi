import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import HeroBanner from '@/components/HeroBanner';
import QuickAnswerBox from '@/components/QuickAnswerBox';
import AioKeyTakeaways from '@/components/AioKeyTakeaways';
import BookingForm from '@/components/BookingForm';
import FAQSection from '@/components/FAQSection';
import GoogleMapEmbed from '@/components/GoogleMapEmbed';
import RelatedGuides from '@/components/RelatedGuides';
import LuggageCapacityEstimator from '@/components/LuggageCapacityEstimator';
import { BUSINESS } from '@/lib/data';
import { getGuidesForService } from '@/lib/topicalClusters';
import { generateFaqSchema, generateBreadcrumbSchema, generateAirportTransferSchema, generateSpeakableSchema, formatMetaDescription, HERO_BANNER_IMAGES } from '@/lib/seo';
import { Plane, Clock, Shield, CheckCircle, Phone, Star } from 'lucide-react';

export const dynamic = 'force-static';
export const revalidate = false;

export const metadata: Metadata = {
  title: { absolute: 'Kolkata Airport Cab & CCU Taxi Transfer 24/7 | NK Cab' },
  description: formatMetaDescription(`24/7 airport taxi in Kolkata (CCU), Ranchi (IXR) & Bhubaneswar (BBI) with live flight tracking and arrivals meet & greet. Call ${BUSINESS.phone}.`),
  alternates: { canonical: `${BUSINESS.domain}/services/airport-transfer/` },
  openGraph: {
    title: 'Kolkata Airport Taxi | CCU Pickup & Drop 24/7',
    description: `Airport taxis in Kolkata with live flight tracking. Sedan, SUV & Innova Crysta fleet. Call ${BUSINESS.phone}.`,
    type: 'website',
    siteName: BUSINESS.name,
    url: `${BUSINESS.domain}/services/airport-transfer/`,
    locale: 'en_IN',
    images: [{ url: HERO_BANNER_IMAGES.airport.url, width: HERO_BANNER_IMAGES.airport.width, height: HERO_BANNER_IMAGES.airport.height, alt: 'Kolkata CCU Airport Transfer Cab Service' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Airport Taxi Kolkata | CCU Cab 24/7',
    description: `Airport cab in Kolkata with competitive rates day and night. Get a quote: ${BUSINESS.phone}`,
    images: [HERO_BANNER_IMAGES.airport.url],
  },
  other: { thumbnail: HERO_BANNER_IMAGES.airport.url },
  robots: { index: true, follow: true },
};

export default function AirportTransferPage() {
  const faqs = [
    { question: 'How does pickup from Kolkata airport work?', answer: `Your driver follows your flight live at Netaji Subhash Chandra Bose International Airport (CCU), Dum Dum. He stands at the arrivals gate holding a name board. If the flight runs late, no added fee applies. Ring ${BUSINESS.phone} to reserve your pickup.` },
    { question: 'At which airports can we get a cab?', answer: 'Our cabs run at airports throughout the three states we operate in: Kolkata (CCU), Ranchi (IXR), Bhubaneswar (BBI) and Bagdogra/Siliguri (IXB). CCU in Kolkata remains our main base.' },
    { question: 'How much does an airport transfer from Kolkata cost?', answer: `Kolkata Airport (CCU) transfer quotes are locked upfront based on your drop locality and vehicle choice — Sedan, SUV, Innova Crysta, or Tempo Traveller — with zero surge for rain or late-night flights. Call or WhatsApp ${BUSINESS.phone} with your terminal and area for an instant quote.` },
    { question: 'Is a night-time airport cab available in Kolkata?', answer: 'Certainly — we run round the clock at Kolkata airport, covering early-morning and very late flights with competitive rates at every hour.' },
    { question: 'Can a group book an airport transfer in Kolkata?', answer: 'Of course — Tempo Travellers and several cars can be arranged for group transfers from CCU, ideal for corporate teams, families and wedding parties.' },
    { question: 'How far in advance should a Kolkata airport cab be booked?', answer: `Book at least 2 hours ahead of your pickup. For outstation journeys starting from Kolkata airport, plan a day earlier. WhatsApp ${BUSINESS.phone} for an immediate confirmation.` },
  ];

  const airports = [
    { code: 'CCU', name: 'Netaji Subhash Chandra Bose Intl. Airport', city: 'Kolkata', note: 'Main base at Dum Dum, Kolkata' },
    { code: 'IXR', name: 'Birsa Munda Airport', city: 'Ranchi', note: 'Serves Jharkhand' },
    { code: 'BBI', name: 'Biju Patnaik Intl. Airport', city: 'Bhubaneswar', note: 'Serves Odisha' },
    { code: 'IXB', name: 'Bagdogra Airport', city: 'Siliguri', note: 'North Bengal entry point to Darjeeling' },
  ];

const fareTable = [
    { vehicle: '🚗 Sedan (Swift Dzire / Amaze)', capacity: '4' },
    { vehicle: '🚙 SUV (Ertiga / Innova)', capacity: '6' },
    { vehicle: '🚐 Innova Crysta', capacity: '7' },
    { vehicle: '🚌 Tempo Traveller', capacity: '12' },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSpeakableSchema('/services/airport-transfer/', 'Kolkata Airport Taxi CCU', 'airport')) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFaqSchema(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateAirportTransferSchema()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema([
        { name: 'Home', url: `${BUSINESS.domain}/` },
        { name: 'Services', url: `${BUSINESS.domain}/services/` },
        { name: 'Airport Transfer', url: `${BUSINESS.domain}/services/airport-transfer/` }
      ])) }} />

      {/* Hero */}
      <section className="relative text-white py-12 lg:py-16 overflow-hidden">
        <HeroBanner variant="airport" />
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <Breadcrumbs items={[{ name: 'Services', href: '/services' }, { name: 'Airport Transfer', href: '/services/airport-transfer' }]} light />
          <span className="nk-eyebrow nk-eyebrow-light mt-4 mb-3">CCU Airport · 24/7</span>
          <h1 className="nk-display text-3xl sm:text-4xl lg:text-5xl mb-4 max-w-3xl">Airport <span className="italic text-gradient-light">Cab Service</span> in Kolkata | 24/7 CCU Taxi</h1>
          <p className="text-base sm:text-lg text-white/80 max-w-2xl mb-6">Dependable airport taxi service at Netaji Subhash Chandra Bose Airport (CCU), Kolkata. Live flight tracking, meet-and-greet at the arrivals gate, service around the clock — zero waiting.</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center justify-center gap-2 px-6 py-3.5 btn-primary text-xs sm:text-sm uppercase tracking-wider">
              <Phone size={16} /> Get Quote: {BUSINESS.phoneDisplay}
            </a>
            <a href={`${BUSINESS.whatsappLink}?text=${encodeURIComponent('Hi! Please share airport transfer cab quote details.')}`} target="_blank" rel="noopener noreferrer" className="nk-mono inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#1f8a54] hover:bg-[#177045] text-white font-bold rounded-lg text-xs sm:text-sm uppercase tracking-wider transition-colors">
              WhatsApp Quote
            </a>
          </div>
        </div>
      </section>

      {/* Trust badges */}
      <section className="py-4 bg-[#101c24] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2.5 nk-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-[#fcd34d]">
            {[
              { icon: <Plane size={14} className="text-[#fb7185]" />, text: 'Live Flight Tracking' },
              { icon: <Clock size={14} className="text-[#fb7185]" />, text: '24/7 Airport Service' },
              { icon: <Shield size={14} className="text-[#fb7185]" />, text: 'Verified Drivers' },
              { icon: <Star size={14} className="text-[#f59e0b]" />, text: 'Rated 4.9★ by Travelers' },
              { icon: <CheckCircle size={14} className="text-[#7fd6a3]" />, text: 'No Surge Pricing' },
            ].map((badge, i) => (
              <div key={i} className="flex items-center gap-1.5 font-semibold">
                {badge.icon} {badge.text}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-10 lg:gap-12">
            <div className="min-w-0 space-y-10">
              <QuickAnswerBox
                voiceQuery='Say: "Book a cab from Kolkata airport"'
                question="How does Kolkata Airport (CCU) cab pickup work without surge charges?"
                answer="Call or WhatsApp your flight number and drop location to NK Cab & Taxi before landing at Netaji Subhas Chandra Bose International Airport (CCU). Your chauffeur tracks live arrival status, meets you at the arrivals gate with a name board at a pre-confirmed fixed quote, and charges zero extra wait fee for flight delays."
                facts={[
                  { label: 'Terminal Covered', value: 'CCU Domestic & Intl' },
                  { label: 'Flight Delay Fee', value: 'Zero Extra Wait' },
                  { label: 'Night / Rain Surge', value: 'None (Flat Quote)' },
                  { label: 'Regional Airports', value: 'IXR · BBI · IXB' },
                ]}
              />

              <AioKeyTakeaways
                title="Kolkata Airport (CCU) transfer takeaways"
                items={[
                  { label: 'Live flight monitoring', value: 'Drivers monitor actual landing times and adjust terminal staging automatically without wait-fee spikes.' },
                  { label: 'Arrivals meet-and-greet', value: 'Chauffeur meets travelers at Domestic or International gates with a passenger name board.' },
                  { label: 'Pre-flight reliability', value: 'Vehicles reach your Kolkata doorstep 15–20 minutes before scheduled departure across Salt Lake, New Town, Howrah, and South Kolkata.' },
                ]}
              />

              <div>
                <span className="nk-eyebrow mb-2">Overview</span>
                <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-4">Airport Pickup &amp; Drop — Kolkata CCU Cab Service</h2>
                <div className="nk-rule mb-5" />
                <div className="space-y-4 text-[#14202b]/75 text-sm sm:text-base leading-relaxed">
                  <p>
                    <strong>{BUSINESS.name}</strong> runs a trusted airport taxi service in Kolkata from Netaji Subhash Chandra Bose International Airport (IATA: CCU), Dum Dum. Need a ride from the terminal to Salt Lake, New Town, Howrah, Park Street, or any other locality — or a pre-flight drop from anywhere in the city to CCU? We handle both, seven days a week, around the clock.
                  </p>
                  <p>
                    Using the airport cab service is straightforward: reserve over a call or WhatsApp on {BUSINESS.phone}. Our driver monitors your flight live, then waits at the arrivals gate holding a board with your name. A delayed flight never attracts a surcharge.
                  </p>
                  <p>
                    For outbound journeys, the driver reaches your address 15–20 minutes ahead of the agreed time so you have ample margin for check-in. Every terminal at Kolkata airport, domestic and international, is covered.
                  </p>
                  <p>
                    Outside Kolkata, airport transfers are available at Birsa Munda (Ranchi), Biju Patnaik (Bhubaneswar), and Bagdogra (Siliguri/Darjeeling).
                  </p>
                </div>
              </div>

              {/* Luggage & Boot Space Estimator (beats MMT / Savaari airport UX) */}
              <LuggageCapacityEstimator
                defaultTripType="airport"
                defaultFrom="Kolkata Airport (CCU)"
                title="Avoid trunk-fit surprises — check suitcase capacity before landing"
              />

              {/* Vehicle Options */}
              <div>
                <span className="nk-eyebrow mb-2">Fleet</span>
                <h3 className="nk-display text-xl md:text-2xl text-[#101c24] mb-3">Kolkata Airport Transfer Options</h3>
                <p className="text-[#14202b]/65 text-sm mb-4">
                  Four vehicle types serve our airport transfers — Sedan, SUV, Innova Crysta and Tempo Traveller. Pick the one that fits your party and luggage, then share your flight details on WhatsApp for a personalised quotation.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {fareTable.map((row, i) => (
                    <a key={i} href="#booking-form" className="nk-ticket group p-4 flex items-center justify-between gap-3 hover:border-[#9f1239] transition-colors" style={{ borderTop: '3px solid #9f1239' }}>
                      <div className="min-w-0">
                        <p className="font-semibold text-[#101c24] group-hover:text-[#881337] text-sm">{row.vehicle}</p>
                        <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/45 mt-0.5">{row.capacity} seats</p>
                      </div>
                      <span className="nk-mono text-[11px] uppercase tracking-wider font-bold text-[#881337] shrink-0">Book Now →</span>
                    </a>
                  ))}
                </div>
                <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/45 mt-3">* Intercity trips may include toll and parking as applicable.</p>
              </div>

              {/* How it works */}
              <div>
                <span className="nk-eyebrow mb-2">Process</span>
                <h3 className="nk-display text-xl md:text-2xl text-[#101c24] mb-4">Booking Your Kolkata Airport Cab in Three Steps</h3>
                <ol className="grid grid-cols-1 sm:grid-cols-3 gap-4 list-none p-0 m-0">
                  {[
                    { step: '01', title: 'Reserve by Call or WhatsApp', desc: `Share your flight number and pickup spot with us on ${BUSINESS.phone} by call or WhatsApp.` },
                    { step: '02', title: 'Driver Confirmed in Minutes', desc: 'A background-checked driver is allotted and his name plus phone number reach you within minutes.' },
                    { step: '03', title: 'Meet, Board & Travel', desc: 'The driver greets you at the arrivals gate with a name board; flight delays are picked up automatically.' },
                  ].map((item, i) => (
                    <li key={i} className="nk-ticket p-5 bg-[#fbf8f1]">
                      <span className="nk-mono w-9 h-9 bg-[#101c24] text-white rounded flex items-center justify-center font-bold text-xs mb-3">{item.step}</span>
                      <h4 className="nk-display text-base text-[#101c24] mb-1.5">{item.title}</h4>
                      <p className="text-[#14202b]/65 text-xs leading-relaxed">{item.desc}</p>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Airports */}
              <div>
                <span className="nk-eyebrow mb-2">Terminals</span>
                <h3 className="nk-display text-xl md:text-2xl text-[#101c24] mb-4">Airports Covered by Our Cabs</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {airports.map((airport) => (
                    <div key={airport.code} className="nk-ticket flex items-center gap-3 p-3.5 bg-[#fbf8f1]">
                      <div className="nk-mono w-12 h-9 bg-[#101c24] text-[#fcd34d] rounded shrink-0 flex items-center justify-center text-xs font-bold">{airport.code}</div>
                      <div className="min-w-0">
                        <p className="font-semibold text-[#101c24] text-sm">{airport.city}</p>
                        <p className="text-xs text-[#14202b]/60 truncate">{airport.name}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="min-w-0 lg:sticky lg:top-24 self-start space-y-4">
              <BookingForm defaultFrom="Kolkata" defaultTripType="airport" />
              <div className="p-4 bg-[#101c24] rounded-xl text-white text-center border border-white/10">
                <p className="nk-mono text-[10px] uppercase tracking-wider text-white/60 mb-1.5">Airport Cab Helpline</p>
                <a href={`tel:${BUSINESS.phone}`} className="nk-mono text-lg font-bold text-[#fcd34d] hover:text-[#fb7185] transition-colors">
                  {BUSINESS.phoneDisplay}
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[#f4efe6] border-t border-[rgba(16,28,36,0.1)]">
        <div className="max-w-7xl mx-auto px-4">
          <FAQSection faqs={faqs} title="Kolkata Airport Transfer — Common Questions" />
        </div>
      </section>

      {/* Multi-Airport Coverage */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <span className="nk-eyebrow mb-2">Regional Airports</span>
          <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-3">Airport Taxi Service at <span className="text-gradient">Other Airports</span></h2>
          <p className="text-[#14202b]/70 text-sm sm:text-base mb-6 max-w-3xl">
            Apart from Kolkata Airport (CCU), {BUSINESS.name} runs airport transfers at <strong>Birsa Munda Airport, Ranchi</strong> and <strong>Biju Patnaik Airport, Bhubaneswar</strong> — the same dependable service with live flight tracking, arrivals meet-and-greet, round-the-clock availability and competitive rates.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { airport: 'Netaji Subhash Airport (CCU)', city: 'Kolkata Airport Hub', href: '/west-bengal/kolkata-airport' },
              { airport: 'CCU Terminal Gate (Dum Dum)', city: 'Dum Dum Airport', href: '/west-bengal/dum-dum/airport-transfer' },
              { airport: 'Birsa Munda Airport (IXR)', city: 'Ranchi Airport', href: '/jharkhand/ranchi/airport-transfer' },
              { airport: 'Biju Patnaik Airport (BBI)', city: 'Bhubaneswar Airport', href: '/odisha/bhubaneswar/airport-transfer' },
              { airport: 'Bagdogra Airport (IXB)', city: 'Siliguri & Hills', href: '/west-bengal/siliguri/airport-transfer' },
              { airport: 'Veer Surendra Sai (JRG)', city: 'Jharsuguda Airport', href: '/odisha/jharsuguda/airport-transfer' },
              { airport: 'Dooars & Hasimara Corridor', city: 'Alipurduar Airport Transfer', href: '/west-bengal/alipurduar/airport-transfer' },
              { airport: 'Salt Lake IT & Hotels', city: 'Salt Lake Pickup', href: '/kolkata/salt-lake' },
              { airport: 'New Town & Rajarhat', city: 'New Town Pickup', href: '/kolkata/new-town' },
            ].map((a) => (
              <Link key={a.href} href={a.href} className="nk-ticket group p-5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_rgba(16,28,36,0.1)] transition-all">
                <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/45 mb-1">{a.airport}</p>
                <p className="nk-display text-lg text-[#101c24] group-hover:text-[#881337] transition-colors">{a.city} Cab</p>
                <p className="nk-mono text-[#881337] font-bold text-xs uppercase tracking-wider mt-3">Get a Quote →</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <GoogleMapEmbed />

      <RelatedGuides guides={getGuidesForService('airport-transfer')} heading="Airport & station transfer guides" />

      <section className="py-14 lg:py-20 bg-[#0b1216] text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <span className="nk-eyebrow nk-eyebrow-light mb-3">24/7 Dispatch</span>
          <h2 className="nk-display text-2xl sm:text-3xl md:text-4xl mb-3">Reserve an Airport Cab — Kolkata, Ranchi, Bhubaneswar</h2>
          <p className="text-white/60 mb-7 text-sm sm:text-base max-w-xl mx-auto">Airport pickups and drops at any hour, from any terminal. Around-the-clock service at competitive rates.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center justify-center gap-2 px-7 py-4 btn-primary text-sm uppercase tracking-wider">
              <Phone size={18} /> {BUSINESS.phoneDisplay}
            </a>
            <a href={`${BUSINESS.whatsappLink}?text=${encodeURIComponent('Hi! Please share airport transfer cab quote details.')}`} className="nk-mono inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#1f8a54] hover:bg-[#177045] text-white font-bold rounded-lg text-sm uppercase tracking-wider transition-colors">
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
