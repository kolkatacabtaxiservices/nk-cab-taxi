import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, MapPin, Phone, Plane } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import BookingForm from '@/components/BookingForm';
import HeroBanner from '@/components/HeroBanner';
import QuickAnswerBox from '@/components/QuickAnswerBox';
import QuestionAnswersBlock from '@/components/QuestionAnswersBlock';
import GeoCitationBlock from '@/components/GeoCitationBlock';
import areas from '@/data/kolkata-areas.json';
import { BUSINESS } from '@/lib/data';
import { generateBreadcrumbSchema, generateFaqSchema, generateSpeakableSchema, HERO_BANNER_IMAGES } from '@/lib/seo';

export const dynamic = 'force-static';
export const revalidate = false;

export const metadata: Metadata = {
  title: { absolute: `Kolkata Pickup Zones & Area Taxi Service | NK Cab` },
  description: `Book local, CCU airport & outstation cabs in Salt Lake, New Town, Howrah, Dum Dum, Park Street & South Kolkata 24/7. Call ${BUSINESS.phone}.`,
  openGraph: {
    title: `Kolkata Area-Wise Cab Service | ${BUSINESS.name}`,
    description: `24/7 doorstep pickups across every major Kolkata neighbourhood and IT hub. Call ${BUSINESS.phone}.`,
    type: 'website',
    siteName: BUSINESS.name,
    url: `${BUSINESS.domain}/kolkata/`,
    locale: 'en_IN',
    images: [{ url: HERO_BANNER_IMAGES.default.url, width: HERO_BANNER_IMAGES.default.width, height: HERO_BANNER_IMAGES.default.height, alt: 'NK Cab & Taxi Kolkata Pickup Zones' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Kolkata Pickup Zones | ${BUSINESS.name}`,
    description: `Doorstep taxi pickups across Salt Lake, New Town, Dum Dum Airport & South Kolkata. Call ${BUSINESS.phone}.`,
    images: [HERO_BANNER_IMAGES.default.url],
  },
  alternates: {
    canonical: `${BUSINESS.domain}/kolkata/`,
  },
  other: {
    'thumbnail': HERO_BANNER_IMAGES.default.url,
    'geo.region': 'IN-WB',
    'geo.placename': 'Kolkata, West Bengal, India',
    'geo.position': '22.5726;88.3639',
    'ICBM': '22.5726, 88.3639',
  },
  // Yield Kolkata neighbourhood/local pickup zone targeting to kolkatacabservice.com
  robots: { index: false, follow: true },
};

export default function KolkataZonesPage() {
  const kolkataZoneFaqs = [
    {
      question: 'How quickly does an NK Cab driver arrive across Kolkata neighbourhoods?',
      answer: 'Average pickup time is 10–15 minutes in Salt Lake Sector V, New Town, Dum Dum Airport, Howrah, Park Street, Ballygunge, and Gariahat, and 20–25 minutes in Jadavpur, Tollygunge, Behala, and Barasat.',
      href: '/west-bengal/kolkata/local/',
      linkLabel: 'View local hourly packages',
    },
    {
      question: 'Do Kolkata local cab zones connect directly to CCU Airport and Howrah Station?',
      answer: `Yes. Every Kolkata pickup zone connects 24/7 with Netaji Subhas Chandra Bose International Airport (CCU), Howrah Junction, Sealdah, and Santragachi stations at pre-confirmed surge-free quotes. Call ${BUSINESS.phone}.`,
      href: '/west-bengal/kolkata/airport-transfer/',
      linkLabel: 'Book CCU airport pickup',
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFaqSchema(kolkataZoneFaqs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSpeakableSchema('/kolkata/', 'Kolkata Area-Wise Cab Service & Pickup Zones')) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateBreadcrumbSchema([
              { name: 'Home', url: `${BUSINESS.domain}/` },
              { name: 'Kolkata', url: `${BUSINESS.domain}/kolkata/` },
            ])
          ),
        }}
      />

      {/* Hero */}
      <section className="relative text-white py-14 lg:py-20 overflow-hidden">
        <HeroBanner hideDots />
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <Breadcrumbs items={[{ name: 'Kolkata', href: '/kolkata/' }]} light />
          <span className="nk-eyebrow nk-eyebrow-light mt-4 mb-3">Kolkata local hubs</span>
          <h1 className="nk-display text-4xl md:text-5xl lg:text-6xl mb-4 max-w-3xl">
            Kolkata zone-by-zone <span className="italic text-gradient-light">cab coverage</span>
          </h1>
          <p className="text-white/75 max-w-2xl mb-7">
            Rapid pickups across Sector V, New Town, Dum Dum Airport (CCU), Howrah Junction, and South Kolkata residential neighbourhoods — 24/7 with police-verified chauffeurs.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center gap-2 px-6 py-3.5 btn-primary text-sm uppercase tracking-wider">
              <Phone size={16} /> Call {BUSINESS.phoneDisplay}
            </a>
            <Link href="/west-bengal/kolkata" prefetch={false} className="nk-mono inline-flex items-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-lg text-sm uppercase tracking-wider transition-colors">
              Full Kolkata taxi guide <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* Zone directory + booking sidebar */}
      <section className="max-w-7xl mx-auto px-4 py-14 lg:py-20 bg-[#f4efe6]">
        <div className="mb-8">
          <QuickAnswerBox
            question="Which areas of Kolkata get 24/7 local, airport, and outstation cab pickups?"
            answer="NK Cab & Taxi covers all 12 core Kolkata zones — Salt Lake Sector V, New Town, Dum Dum Airport (CCU), Howrah, Park Street, Ballygunge, Esplanade, Gariahat, Tollygunge, Jadavpur, Behala, and Barasat — with 4hr/40km, 8hr/80km, 10hr/100km, and outstation options 24/7."
            facts={[
              { label: 'Core Hubs', value: '12 Priority Zones' },
              { label: 'Typical Pickup', value: '10–25 Min' },
              { label: 'Local Packages', value: '4hr / 8hr / 10hr / 12hr' },
              { label: 'Surge Pricing', value: 'Zero' },
            ]}
          />
          <GeoCitationBlock
            title="Kolkata dispatch & airport distance matrix"
            sourcePath="/kolkata/"
            stats={[
              { label: 'Priority Zones', value: `${areas.length} Hubs` },
              { label: 'Dispatch Lead', value: '10–25 Min' },
              { label: 'Airport Base', value: 'CCU (Dum Dum)' },
              { label: 'Surge Policy', value: 'Zero' },
            ]}
            methodology="Zone pickup estimates and airport road distances from Netaji Subhas Chandra Bose International Airport (CCU) are recorded from daily Kolkata operations across Salt Lake Sector V, New Town, Howrah, Park Street, and South Kolkata."
          />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <span className="nk-eyebrow mb-3">All 12 zones</span>
            <h2 className="nk-display text-2xl md:text-4xl text-[#101c24] mb-6">
              Select your <span className="text-gradient">Kolkata locality</span>
            </h2>

            <div className="grid sm:grid-cols-2 gap-4">
              {areas.map((area) => (
                <article key={area.slug} id={area.slug} className="nk-ticket p-5 flex flex-col justify-between scroll-mt-24" style={{ borderTop: '3px solid #9f1239' }}>
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h3 className="nk-display text-xl text-[#101c24] flex items-center gap-1.5">
                        <MapPin size={16} className="text-[#9f1239]" /> {area.name}
                      </h3>
                      <span className="nk-mono text-[10px] uppercase tracking-wider text-[#881337] bg-[#9f1239]/10 px-2 py-0.5 rounded inline-flex items-center gap-1 shrink-0">
                        <Plane size={10} /> {area.airportDistance}
                      </span>
                    </div>
                    <p className="text-sm text-[#14202b]/65 leading-relaxed line-clamp-3 mb-4">
                      {area.description}
                    </p>
                  </div>
                  <Link
                    href={`/kolkata/${area.slug}`}
                    prefetch={false}
                    className="nk-mono inline-flex items-center justify-between text-[#881337] text-[11px] uppercase tracking-wider font-bold pt-3 border-t border-dashed border-[rgba(16,28,36,0.16)] hover:gap-2 transition-all"
                  >
                    Explore {area.shortName} pickups <ArrowRight size={14} />
                  </Link>
                </article>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-4 lg:sticky lg:top-28 self-start space-y-4">
            <BookingForm defaultFrom="Kolkata" compact />
            <div className="nk-ticket p-5 space-y-2">
              <p className="nk-mono text-[10px] uppercase tracking-wider text-[#881337] font-bold">Kolkata dedicated pages</p>
              <Link href="/west-bengal/kolkata/local" prefetch={false} className="flex items-center justify-between text-sm text-[#101c24] hover:text-[#881337] py-1">
                Local 4hr / 8hr / 10hr packages <ArrowRight size={14} />
              </Link>
              <Link href="/west-bengal/kolkata/airport-transfer" prefetch={false} className="flex items-center justify-between text-sm text-[#101c24] hover:text-[#881337] py-1">
                CCU Airport transfers <ArrowRight size={14} />
              </Link>
              <Link href="/west-bengal/kolkata/one-way" prefetch={false} className="flex items-center justify-between text-sm text-[#101c24] hover:text-[#881337] py-1">
                One-way outstation drops <ArrowRight size={14} />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <QuestionAnswersBlock
        items={kolkataZoneFaqs}
        eyebrow="Kolkata pickup Q&A"
        heading="Questions about local pickups across Kolkata zones"
      />
    </>
  );
}
