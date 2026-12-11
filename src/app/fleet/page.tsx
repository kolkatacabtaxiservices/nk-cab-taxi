import Image from 'next/image';
import Link from 'next/link';
import { Phone, Shield, Star, CheckCircle, Clock, Car, Users, Briefcase, Fuel, Gauge, ArrowRight } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import HeroBanner from '@/components/HeroBanner';
import FAQSection from '@/components/FAQSection';
import QuickAnswerBox from '@/components/QuickAnswerBox';
import QuestionAnswersBlock from '@/components/QuestionAnswersBlock';
import GeoCitationBlock from '@/components/GeoCitationBlock';
import GoogleMapEmbed from '@/components/GoogleMapEmbed';
import LuggageCapacityEstimator from '@/components/LuggageCapacityEstimator';
import BookingForm from '@/components/BookingForm';

import { BUSINESS, getVehicles } from '@/lib/data';
import { generateFleetSchema, generateBreadcrumbSchema, generateFaqSchema, generateSpeakableSchema, generateOperationsDatasetSchema, HERO_BANNER_IMAGES } from '@/lib/seo';
import { FLEET_AEO_QUESTIONS } from '@/lib/aeoQuestions';

export const dynamic = 'force-static';
export const revalidate = false;
export const metadata = {
  title: { absolute: `Car Rental Kolkata With Driver | Innova & SUV | NK Cab` },
  description: `Chauffeur-driven AC car rental in Kolkata — Dzire, Ertiga, Innova Crysta & Tempo Traveller for airport, local & outstation. Call ${BUSINESS.phone}.`,
  openGraph: {
    title: `Car Rental Kolkata With Driver — Innova, Ertiga, Sedan | ${BUSINESS.name}`,
    description: `Chauffeur-driven AC fleet in Kolkata, Ranchi & 80+ cities. No surge pricing, verified drivers. WhatsApp or call ${BUSINESS.phone}.`,
    type: 'website',
    siteName: 'NK Cab & Taxi',
    url: `${BUSINESS.domain}/fleet/`,
    locale: 'en_IN',
    images: [{ url: HERO_BANNER_IMAGES.default.url, width: HERO_BANNER_IMAGES.default.width, height: HERO_BANNER_IMAGES.default.height, alt: 'NK Cab & Taxi Fleet — Innova Crysta, Ertiga, Dzire, Tempo Traveller' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Car Rental Kolkata | NK Cab & Taxi`,
    description: `Driver-included. AC fleet. No surge. Kolkata, Ranchi, 80+ cities. Call ${BUSINESS.phone}`,
    images: [HERO_BANNER_IMAGES.default.url],
  },
  alternates: { canonical: `${BUSINESS.domain}/fleet/` },
  other: { thumbnail: HERO_BANNER_IMAGES.default.url },
};

const ACCENT: Record<string, string> = {
  sedan: '#9f1239',
  suv: '#f59e0b',
  tempo: '#1f8a54',
  luxury: '#14312c',
  wedding: '#b23a6b',
};

export default function FleetPage() {
  const vehicles = getVehicles();

  const faqs = [
    { question: 'How does NK Cab & Taxi differ from self-drive rental platforms like Zoomcar?', answer: `NK Cab & Taxi provides driver-included car rental — you don't drive, you travel. Our drivers know every route across East India, handle tolls and fuel, and you reach your destination without the stress of unfamiliar roads. Unlike self-drive platforms, we operate 24/7, include driver accommodation for outstation trips, and offer no surge pricing. Call ${BUSINESS.phone} for bookings.` },
    { question: 'How many vehicles does NK Cab & Taxi have in its fleet?', answer: `Our active fleet covers: 12+ Sedans (Swift Dzire, Honda Amaze), 8+ SUVs (Ertiga, Innova MUV), 6+ Premium SUVs (Innova Crysta), 4 Tempo Travellers (12-seat and 17-seat), and 2 luxury vehicles (Fortuner, high-end sedans). Fleet size varies seasonally — during Durga Puja and year-end we partner with vetted associate vehicles. All associate vehicles meet the same fitness and documentation standards. Call ${BUSINESS.phone} for current availability.` },
    { question: 'What is the minimum booking period for a Tempo Traveller in Kolkata?', answer: `Tempo Traveller bookings start at 8 hours / 80 km for local Kolkata travel and a 250 km daily minimum for outstation trips. Our 12-seater and 17-seater vehicles handle corporate team outings, group pilgrimages, and wedding guest transfers. Book at least 48 hours ahead on WhatsApp or call ${BUSINESS.phone} for a custom quotation.` },
    { question: 'How often are NK Cab & Taxi vehicles serviced?', answer: `Every vehicle in our fleet undergoes: (1) Pre-trip inspection by driver before each booking, (2) Monthly servicing at authorized service centres (Honda, Maruti, Toyota ASS), (3) Quarterly RTO fitness certificate renewal for commercial vehicles, (4) Annual insurance renewal and PUC testing. Vehicles with any mechanical issue are taken off the road immediately — we do not operate compromised vehicles.` },
    { question: 'Can I hire a Fortuner or luxury car in Kolkata for a day?', answer: `Yes. Fortuner and luxury sedans are available for full-day local hire (8 hours / 80 km), CCU airport transfers, wedding functions, and multi-day outstation trips when booked at least 48 hours ahead. Message us on WhatsApp or call ${BUSINESS.phone} for vehicle availability and a tailored quote.` },
    { question: 'Is Innova Crysta available for Kolkata to Darjeeling / long hill station routes?', answer: `Yes — Innova Crysta is our recommended vehicle for hill station routes. The Crysta's higher ground clearance, stronger AC performance at altitude, and 7-passenger capacity make it ideal for the 74-hairpin section before Darjeeling, and for routes like Kolkata–Gangtok, Kolkata–Kalimpong, and Ranchi–Netarhat. Contact us for pricing. Full Kolkata–Darjeeling approx 596 km. Call ${BUSINESS.phone}.` },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFleetSchema(vehicles)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateOperationsDatasetSchema()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSpeakableSchema('/fleet/', 'Car Rental Fleet Kolkata — Sedan, SUV, Innova & Tempo')) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema([{ name: 'Home', url: `${BUSINESS.domain}/` }, { name: 'Our Fleet', url: `${BUSINESS.domain}/fleet/` }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFaqSchema(faqs)) }} />

      <meta name="geo.region" content="IN-WB" />
      <meta name="geo.placename" content="Kolkata" />
      <meta name="geo.position" content="22.5726;88.3639" />
      <meta name="ICBM" content="22.5726, 88.3639" />

      {/* Hero */}
      <section className="relative text-white py-14 lg:py-20 overflow-hidden">
        <HeroBanner hideDots />
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <Breadcrumbs items={[{ name: 'Car Rental Fleet', href: '/fleet' }]} light />
          <span className="nk-eyebrow nk-eyebrow-light mt-4 mb-3">Our fleet</span>
          <h1 className="nk-display text-4xl md:text-5xl lg:text-6xl mb-4 max-w-3xl">Car rental <span className="italic text-gradient-light">Kolkata</span> — with driver</h1>
          <p className="text-white/70 text-base md:text-lg max-w-2xl mb-7">Innova Crysta, Ertiga SUV, Swift Dzire Sedan &amp; Tempo Traveller. AC, verified drivers, GPS tracked. Available 24/7 in Kolkata, Ranchi, Jamshedpur &amp; 80+ cities.</p>
          <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center gap-2 px-6 py-3.5 btn-primary text-sm uppercase tracking-wider">
            <Phone size={16} /> Book now: {BUSINESS.phoneDisplay}
          </a>
        </div>
      </section>

      {/* Trust strip */}
      <section className="py-4 bg-[#f4efe6] border-b border-[rgba(16,28,36,0.12)]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 nk-mono text-[11px] uppercase tracking-wider text-[#14202b]/60">
            {[
              { icon: <Shield size={13} />, text: 'Verified drivers' },
              { icon: <Clock size={13} />, text: '24/7 available' },
              { icon: <Star size={13} />, text: '4.8 rating' },
              { icon: <CheckCircle size={13} />, text: 'No surge' },
              { icon: <Car size={13} />, text: 'AC fleet' },
            ].map((b, i) => (
              <div key={i} className="flex items-center gap-1.5 text-[#881337]">{b.icon} {b.text}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Fleet cards */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-10">
            <QuickAnswerBox
              voiceQuery='Say: "Book an Innova Crysta or Tempo Traveller in Kolkata"'
              question="Which chauffeur-driven cars are available in NK Cab & Taxi's fleet?"
              answer="Choose from AC Sedans (Swift Dzire / Honda Amaze, 4 seats), Ertiga SUVs (6 seats), Toyota Innova Crysta (7 seats), Tempo Travellers (12–17 seats), and luxury vehicles (Fortuner / executive sedans). Every car is GPS-tracked, serviced monthly, and driven by a police-verified chauffeur."
              facts={[
                { label: 'Vehicle Classes', value: `${vehicles.length} Categories` },
                { label: 'Group Range', value: '1 to 17 Passengers' },
                { label: 'Climate & Safety', value: 'AC + GPS + Sanitized' },
                { label: 'Chauffeur', value: 'Included (5+ Yrs)' },
              ]}
            />
          </div>
          <div className="max-w-2xl mb-10">
            <span className="nk-eyebrow mb-3">The line-up</span>
            <h2 className="nk-display text-2xl md:text-4xl text-[#101c24]">Choose your <span className="text-gradient">vehicle</span></h2>
            <p className="text-[#14202b]/60 text-sm mt-2">Every car is air-conditioned, insured and driven by a police-verified chauffeur.</p>
          </div>

          <div className="space-y-6">
            {vehicles.map((vehicle, idx) => {
              const accent = ACCENT[vehicle.id] || '#9f1239';
              const flip = idx % 2 === 1;
              return (
                <article key={vehicle.id} className="nk-ticket overflow-hidden hover:shadow-[6px_6px_0_rgba(16,28,36,0.1)] transition-shadow">
                  <div className="grid grid-cols-1 lg:grid-cols-2">
                    <div className={`relative h-60 sm:h-72 lg:h-[380px] bg-gradient-to-br from-[#f7f1e6] to-[#ece5d6] ${flip ? 'lg:order-2' : ''}`} style={{ borderTop: `3px solid ${accent}` }}>
                      <Image
                        src={vehicle.image}
                        alt={`${vehicle.name} - ${vehicle.models.join(', ')} for rent at ${BUSINESS.name}`}
                        fill
                        className="object-contain p-6 lg:p-10"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        priority={idx < 2}
                      />
                      <span className="nk-mono absolute top-4 left-4 px-3 py-1 bg-[#101c24] text-white text-[10px] uppercase tracking-wider rounded">{vehicle.capacity} seats</span>
                    </div>

                    <div className="p-6 lg:p-10">
                      <div className="flex items-baseline gap-3 mb-1">
                        <h2 className="nk-display text-3xl lg:text-4xl" style={{ color: accent }}>{vehicle.name}</h2>
                      </div>
                      <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/45 mb-4">{vehicle.models.join(' · ')}</p>
                      <p className="text-[#14202b]/65 text-sm leading-relaxed mb-5">{vehicle.description}</p>

                      <div className="grid grid-cols-2 gap-3 mb-5">
                        {[
                          { icon: <Users size={15} />, v: `${vehicle.capacity} passengers`, l: 'Capacity' },
                          { icon: <Briefcase size={15} />, v: `${vehicle.luggage} bags`, l: 'Luggage' },
                          { icon: <Fuel size={15} />, v: 'AC vehicle', l: 'Climate' },
                          { icon: <Gauge size={15} />, v: 'GPS tracked', l: 'Live location' },
                        ].map((s, i) => (
                          <div key={i} className="flex items-center gap-2.5 p-3 bg-[#f4efe6] rounded border border-[rgba(16,28,36,0.1)]">
                            <span style={{ color: accent }}>{s.icon}</span>
                            <div>
                              <p className="text-[#101c24] text-sm font-semibold leading-tight">{s.v}</p>
                              <p className="nk-mono text-[9px] uppercase tracking-wider text-[#14202b]/40">{s.l}</p>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {vehicle.features.map((f) => (
                          <span key={f} className="nk-mono inline-flex items-center gap-1 text-[10px] uppercase tracking-wider text-[#14202b]/55">
                            <CheckCircle size={11} className="text-[#1f8a54]" /> {f}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3">
                        <a href={`tel:${BUSINESS.phone}`} className="nk-mono flex-1 flex items-center justify-center gap-2 px-6 py-3.5 btn-primary text-sm uppercase tracking-wider">
                          <Phone size={15} /> Book {vehicle.name}
                        </a>
                        <a href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(`Hi! I want to book a ${vehicle.name}. Please share availability and rates.`)}`} className="nk-mono flex-1 flex items-center justify-center gap-2 px-6 py-3.5 bg-[#14312c] text-white rounded-lg text-sm font-bold uppercase tracking-wider hover:bg-[#0b1216] transition-colors">
                          WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Long-form + matrix */}
      <section className="py-16 lg:py-20 bg-[#f4efe6]">
        <div className="max-w-4xl mx-auto px-4">
          <span className="nk-eyebrow mb-3">Compare</span>
          <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-6">Vehicle recommendation matrix</h2>

          <div className="border border-[rgba(16,28,36,0.14)] rounded-lg overflow-x-auto bg-white mb-8">
            <table className="w-full min-w-[540px] border-collapse">
              <thead>
                <tr className="bg-[#101c24] text-white">
                  <th className="nk-mono px-4 py-3 text-left text-[10px] uppercase tracking-wider">Vehicle</th>
                  <th className="nk-mono px-4 py-3 text-center text-[10px] uppercase tracking-wider">Capacity</th>
                  <th className="nk-mono px-4 py-3 text-center text-[10px] uppercase tracking-wider">Luggage</th>
                  <th className="nk-mono px-4 py-3 text-left text-[10px] uppercase tracking-wider">Ideal for</th>
                </tr>
              </thead>
              <tbody>
                {vehicles.map((v) => (
                  <tr key={v.id} className="border-t border-[rgba(16,28,36,0.08)]">
                    <td className="px-4 py-3 font-semibold text-[#101c24] text-sm">{v.name}</td>
                    <td className="px-4 py-3 text-center text-[#14202b]/70 text-sm">{v.capacity} pax</td>
                    <td className="px-4 py-3 text-center text-[#14202b]/70 text-sm">{v.luggage} bags</td>
                    <td className="px-4 py-3 text-[#14202b]/70 text-sm">
                      {v.id === 'sedan' ? 'Couples, solo, budget' : v.id === 'suv' ? 'Families, medium groups' : v.id === 'tempo' ? 'Large groups, pilgrimages' : v.id === 'luxury' ? 'VIPs, executives' : 'Special occasions'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="space-y-4 text-[#14202b]/70 leading-relaxed text-sm md:text-base">
            <p><strong>{BUSINESS.name}</strong> maintains a fleet of 200+ well-maintained, AC, GPS-tracked vehicles across Kolkata, Ranchi, Jamshedpur, Dhanbad, Bhubaneswar, and 80+ cities in West Bengal, Jharkhand, and Odisha. Whether you need a compact sedan for a business trip, a spacious SUV for a family vacation, or a Tempo Traveller for a group pilgrimage — we have the right vehicle at the right price.</p>
            <p>Every vehicle in our fleet is <strong>fully insured, regularly serviced, and sanitized</strong> before each trip. Drivers are police-verified with 5+ years of experience and knowledge of local roads.</p>
          </div>

          <GeoCitationBlock
            title="Fleet specification & maintenance record"
            sourcePath="/fleet/"
            stats={[
              { label: 'Categories', value: `${vehicles.length} Vehicle Classes` },
              { label: 'Seating Range', value: '4 to 17 Seats' },
              { label: 'Safety Standard', value: 'GPS + Police Check' },
              { label: 'Servicing Cycle', value: 'Monthly ASS + RTO' },
            ]}
            methodology="Passenger seating and luggage bag capacities above represent standard commercial configurations across our active Swift Dzire, Honda Amaze, Maruti Ertiga, Toyota Innova Crysta, Tempo Traveller, and Fortuner fleet."
          />
        </div>
      </section>

      {/* Book by city */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-2xl mb-8">
            <span className="nk-eyebrow mb-3">Book by city</span>
            <h2 className="nk-display text-2xl md:text-3xl text-[#101c24]">Car rental — <span className="text-gradient">city &amp; type</span></h2>
            <p className="text-[#14202b]/60 text-sm mt-2">Select a city and vehicle type for booking information and pricing.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
            {[
              { name: 'Dhanbad', href: '/jharkhand/dhanbad' },
              { name: 'Bokaro', href: '/jharkhand/bokaro' },
              { name: 'Puri', href: '/odisha/puri' },
              { name: 'Siliguri', href: '/west-bengal/siliguri' },
              { name: 'Darjeeling', href: '/west-bengal/darjeeling' },
              { name: 'Durgapur', href: '/west-bengal/durgapur' },
              { name: 'Asansol', href: '/west-bengal/asansol' },
              { name: 'Howrah', href: '/west-bengal/howrah' },
            ].map((city) => (
              <Link key={city.name} href={city.href} className="route-card group p-4 flex items-center justify-between">
                <span className="nk-mono text-sm text-[#101c24] uppercase tracking-wider font-semibold group-hover:text-[#881337] transition-colors">{city.name}</span>
                <ArrowRight size={14} className="text-[#9f1239] group-hover:translate-x-1 transition-transform" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Luggage & Passenger Boot Match + Fleet Booking */}
      <section className="py-12 lg:py-16 bg-white border-t border-[rgba(16,28,36,0.08)]">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-[1fr_420px] gap-10 items-start">
          <div className="min-w-0">
            <LuggageCapacityEstimator defaultTripType="outstation" defaultFrom="Kolkata" />
          </div>
          <aside className="min-w-0 lg:sticky lg:top-24">
            <BookingForm defaultFrom="Kolkata" compact />
          </aside>
        </div>
      </section>

      {/* Fleet Selection Questions (AEO) */}
      <QuestionAnswersBlock
        items={FLEET_AEO_QUESTIONS}
        eyebrow="Choosing your car"
        heading="Which cab fits your passengers, luggage, and route?"
      />

      {/* FAQ */}
      <section className="py-16 lg:py-20 bg-[#f4efe6]">
        <div className="max-w-7xl mx-auto px-4">
          <FAQSection faqs={faqs} title="Car rental fleet — FAQs" />
        </div>
      </section>

      <GoogleMapEmbed />

      {/* CTA */}
      <section className="py-16 lg:py-24 bg-[#0b1216]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="nk-eyebrow nk-eyebrow-light mb-4">No surge, best rates</span>
          <h2 className="nk-display text-3xl md:text-5xl text-white mb-4">Rent a car <span className="italic text-gradient-light">today</span></h2>
          <p className="text-white/50 mb-8 max-w-lg mx-auto">AC vehicles, verified drivers, no surge pricing. Available in Kolkata, Ranchi, Jamshedpur &amp; 80+ cities.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center justify-center gap-2 px-7 py-4 btn-primary text-sm uppercase tracking-wider">
              <Phone size={18} /> {BUSINESS.phoneDisplay}
            </a>
            <a href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent('Hi! I need a car rental quote.')}`} className="nk-mono inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#1f8a54] hover:bg-[#177045] text-white font-bold rounded-lg text-sm uppercase tracking-wider transition-colors">
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* SEO keywords */}
      <section className="py-10 bg-[#f4efe6]">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/45 mb-3">People also search for</h3>
          <div className="flex flex-wrap gap-2">
            {[
              { label: 'car rental kolkata', href: '/west-bengal/kolkata' },
              { label: 'sedan rental kolkata', href: '/fleet' },
              { label: 'suv hire kolkata', href: '/fleet' },
              { label: 'innova crysta kolkata', href: '/west-bengal/kolkata' },
              { label: 'tempo traveller kolkata', href: '/west-bengal/kolkata' },
              { label: 'car rental ranchi', href: '/jharkhand/ranchi' },
              { label: 'car hire jamshedpur', href: '/jharkhand/jamshedpur' },
              { label: 'wedding car kolkata', href: '/west-bengal/kolkata/wedding-car' },
              { label: 'corporate car fleet', href: '/services/corporate-car-rental' },
              { label: 'car rental per km rate', href: '/fare-chart' },
            ].map((kw, i) => (
              <Link key={i} href={kw.href} className="nk-mono px-3 py-1.5 bg-white border border-[rgba(16,28,36,0.16)] rounded text-[10px] uppercase tracking-wider text-[#14202b]/55 hover:border-[#9f1239]/50 hover:text-[#881337] transition-colors">
                {kw.label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}