import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import HeroBanner from '@/components/HeroBanner';
import QuickAnswerBox from '@/components/QuickAnswerBox';
import BookingForm from '@/components/BookingForm';
import FAQSection from '@/components/FAQSection';
import GoogleMapEmbed from '@/components/GoogleMapEmbed';
import RelatedGuides from '@/components/RelatedGuides';
import QuestionAnswersBlock from '@/components/QuestionAnswersBlock';
import AioKeyTakeaways from '@/components/AioKeyTakeaways';
import { BUSINESS } from '@/lib/data';
import { getGuidesForService } from '@/lib/topicalClusters';
import { SERVICE_AEO_QUESTIONS } from '@/lib/aeoQuestions';
import { generateFaqSchema, generateBreadcrumbSchema, generateWeddingCarSchema, generateSpeakableSchema, formatMetaDescription, HERO_BANNER_IMAGES } from '@/lib/seo';
import { Heart, Phone, CheckCircle } from 'lucide-react';
import type { Metadata } from 'next';

export const dynamic = 'force-static';
export const revalidate = false;

export const metadata: Metadata = {
  title: { absolute: `Wedding Car Rental Kolkata | Innova & Luxury | NK Cab` },
  description: formatMetaDescription(`Flower-decorated wedding car rental in Kolkata — Innova Crysta, Fortuner & Sedan for baraat, vidaai & guest shuttles. Book ahead at ${BUSINESS.phone}.`),
  alternates: { canonical: `${BUSINESS.domain}/services/wedding-car-rental/` },
  openGraph: {
    title: `Wedding Car Rental Kolkata | Decorated Innova & Fortuner | ${BUSINESS.name}`,
    description: `Fresh flower-decorated wedding cars in Kolkata for baraat, vidaai & family guest transfers. Call ${BUSINESS.phone}.`,
    type: 'website',
    siteName: BUSINESS.name,
    url: `${BUSINESS.domain}/services/wedding-car-rental/`,
    locale: 'en_IN',
    images: [{ url: HERO_BANNER_IMAGES.wedding.url, width: HERO_BANNER_IMAGES.wedding.width, height: HERO_BANNER_IMAGES.wedding.height, alt: `Marriage Car Hire Service Kolkata — ${BUSINESS.name}` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Wedding Car Rental Kolkata | Decorated Cars`,
    description: `Premium wedding cars in Kolkata. Innova, Fortuner with flower decoration. Baraat & vidaai service. Personalised quotation on WhatsApp. Call ${BUSINESS.phone}`,
    images: [HERO_BANNER_IMAGES.wedding.url],
  },
  other: { thumbnail: HERO_BANNER_IMAGES.wedding.url },
};

export default function WeddingCarPage() {
  const faqs = [
    { question: 'How is the flower decoration done for wedding cars in Kolkata?', answer: `Our team puts together fresh flower garlands, ribbon bows and decorative elements on the morning of your wedding, within 2 hours of your scheduled pickup. We use fresh marigold, rose and seasonal flowers sourced locally, finished professionally for photographs. Call ${BUSINESS.phone} to discuss decoration preferences.` },
    { question: 'How early should I book during Kolkata wedding season?', answer: 'Kolkata has two peak wedding seasons: November–February (winter weddings, the most sought-after) and May–June (pre-monsoon auspicious dates). In these months the decorated fleet books out 2–3 weeks in advance. For Muhurats in November–January we suggest booking 3–4 weeks early. Off-season bookings can be made about a week ahead.' },
    { question: 'Can you provide multiple decorated cars for a large baraat in Kolkata?', answer: 'Yes — we manage full fleet baraat arrangements, from 3 to 20+ decorated vehicles, including the groom’s main car (Innova Crysta or Fortuner), 2–4 supporting sedans for family and 1–2 Tempo Travellers for larger groups. Every vehicle is decorated in a coordinated theme. Call for a complete wedding transport quote.' },
    { question: 'How does a baraat car differ from a vidaai car?', answer: 'The baraat car (groom’s side) carries bold, festive decoration — marigold garlands and ribbons built for procession impact. The vidaai car (bride’s send-off) is softer and more romantic — white/pink rose garlands, subtle ribbon and a calm interior. We customise the decoration for each occasion on request.' },
    { question: 'Do you arrange guest transport to wedding venues in Kolkata?', answer: 'Yes — besides the main bridal and baraat vehicles, we supply Tempo Travellers (12–17 seater) and sedans to bring guests in from hotels, railway stations and Kolkata airport (CCU). Our coordination team manages the schedule so everyone reaches the venue on time — essential for destination weddings across West Bengal.' },
    { question: 'What is the cancellation policy for wedding car bookings?', answer: 'Bookings cancelled more than 7 days before the event get a full refund of any advance. Cancellations 3–7 days out carry a 30% fee, and those within 48 hours are non-refundable given decoration and driver scheduling costs. We strongly suggest confirming once your wedding dates are fixed.' },
  ];

  const packages = [
    { name: 'Sedan Wedding Package', vehicle: 'Decorated Swift Dzire / Amaze', capacity: '4', includes: ['Flower decoration', 'Ribbon & bow', 'Professional driver', 'Fuel included'] },
    { name: 'Innova Crysta Package', vehicle: 'Decorated Innova Crysta 7-Seater', capacity: '7', includes: ['Full flower garland', 'Premium ribbon', 'Professional driver', 'Fuel included'] },
    { name: 'Fortuner Package', vehicle: 'Decorated Toyota Fortuner', capacity: '6', includes: ['Luxury flower decoration', 'Premium ribbon', 'Professional chauffeur', 'Red carpet'] },
    { name: 'Luxury Car Package', vehicle: 'Mercedes / BMW (Luxury)', capacity: '4', includes: ['Exotic flower decoration', 'Champagne interior', 'Uniformed chauffeur', 'Red carpet & roses'] },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSpeakableSchema('/services/wedding-car-rental/', 'Wedding Car Rental Kolkata', 'wedding')) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFaqSchema(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateWeddingCarSchema()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema([
        { name: 'Home', url: `${BUSINESS.domain}/` },
        { name: 'Services', url: `${BUSINESS.domain}/services/` },
        { name: 'Wedding Car Rental', url: `${BUSINESS.domain}/services/wedding-car-rental/` }
      ])) }} />

      <section className="relative text-white py-12 lg:py-16 overflow-hidden">
        <HeroBanner variant="wedding" />
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <Breadcrumbs items={[{ name: 'Services', href: '/services' }, { name: 'Wedding Car Rental', href: '/services/wedding-car-rental' }]} light />
          <span className="nk-eyebrow nk-eyebrow-light mt-4 mb-3">Baraat · Vidaai · Reception</span>
          <h1 className="nk-display text-3xl sm:text-4xl lg:text-5xl mb-4 max-w-3xl">Wedding Car <span className="italic text-gradient-light">Rental in Kolkata</span> | Decorated Cars</h1>
          <p className="text-base sm:text-lg text-white/80 max-w-2xl mb-6">Premium decorated cars for your big day in Kolkata — baraat, vidaai, wedding functions. Flower-decorated Innova Crysta, Fortuner and luxury sedans with professional chauffeurs.</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center justify-center gap-2 px-6 py-3.5 btn-primary text-xs sm:text-sm uppercase tracking-wider">
              <Phone size={16} /> Book Wedding Car: {BUSINESS.phoneDisplay}
            </a>
            <a href={`${BUSINESS.whatsappLink}?text=${encodeURIComponent('Hi! I would like to book a decorated wedding car.')}`} target="_blank" rel="noopener noreferrer" className="nk-mono inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#1f8a54] hover:bg-[#177045] text-white font-bold rounded-lg text-xs sm:text-sm uppercase tracking-wider transition-colors">
              WhatsApp Quote
            </a>
          </div>
        </div>
      </section>

      <section className="py-4 bg-[#101c24] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2.5 nk-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-[#fcd34d]">
            {['Flower Decoration', 'Ribbon & Bow', 'Red Carpet', 'Uniformed Chauffeur', '4.9★ Rating', 'Baraat & Vidaai'].map((badge, i) => (
              <div key={i} className="flex items-center gap-1.5 font-semibold">
                <Heart size={12} className="text-[#fb7185]" /> {badge}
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
                voiceQuery='Say: "Book a decorated wedding car in Kolkata"'
                question="Which wedding cars can I hire in Kolkata and how far ahead should I book?"
                answer={`NK Cab & Taxi supplies flower-decorated Innova Crysta, Toyota Fortuner, and luxury sedans in Kolkata for baraat, vidaai, and family guest shuttles with formally dressed chauffeurs and red-carpet service. Call ${BUSINESS.phone} at least 3 days in advance (or 2+ weeks during Nov–Feb wedding dates).`}
                facts={[
                  { label: 'Models', value: 'Crysta · Fortuner · Sedan' },
                  { label: 'Decor', value: 'Fresh Flowers + Ribbon' },
                  { label: 'Guest Fleet', value: 'Tempo 12S / 17S' },
                  { label: 'Lead Time', value: '3+ Days Prior' },
                ]}
              />
              <div>
                <span className="nk-eyebrow mb-2">Overview</span>
                <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-4">Wedding Car Rental Service in Kolkata</h2>
                <div className="nk-rule mb-5" />
                <AioKeyTakeaways
                  title="Wedding car selection summary"
                  items={[
                    { label: 'Groom baraat & vidaai favorite', value: 'Fresh-flower decorated Toyota Innova Crysta, Fortuner, or luxury sedan with uniformed chauffeur.' },
                    { label: 'Out-of-town guest shuttles', value: 'Coordinated multiple sedans/SUVs and 12–17 seater Tempo Travellers synced with CCU flights & Howrah trains.' },
                    { label: 'Booking window', value: `Reserve at least 3 days ahead (2+ weeks for Nov–Feb peak dates) via ${BUSINESS.phoneDisplay}.` },
                  ]}
                />
                <div className="space-y-4 text-[#14202b]/75 text-sm sm:text-base leading-relaxed">
                  <p>
                    Make your wedding day unforgettable with <strong>{BUSINESS.name}</strong>&apos;s premium wedding car rental service in Kolkata. We supply beautifully decorated vehicles for every wedding occasion — baraat (groom&apos;s procession), vidaai (bride&apos;s send-off), reception and family transport — across Salt Lake, New Town, Howrah, Park Street, Ballygunge, Behala, Dum Dum and all Kolkata suburbs.
                  </p>
                  <p>
                    Our wedding fleet features elegantly decorated Innova Crysta (7-seater), Toyota Fortuner, luxury sedans and Mercedes/BMW for the most premium touch. Every car arrives with fresh flower garlands, ribbon-and-bow decoration, a red carpet and a formally dressed, experienced chauffeur.
                  </p>
                  <p>
                    We also run complete wedding transport — fleets of decorated cars for the baraat procession, Tempo Travellers for guests and airport/railway pickups for out-of-town attendees. Call {BUSINESS.phone} to plan your full wedding transport.
                  </p>
                </div>
              </div>

              {/* Packages */}
              <div>
                <span className="nk-eyebrow mb-2">Wedding Fleet</span>
                <h3 className="nk-display text-xl md:text-2xl text-[#101c24] mb-4">Wedding Car Packages in Kolkata</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {packages.map((pkg, i) => (
                    <div key={i} className="nk-ticket p-5" style={{ borderTop: '3px solid #b23a6b' }}>
                      <h4 className="nk-display text-lg text-[#101c24] mb-1">{pkg.name}</h4>
                      <p className="text-xs text-[#14202b]/60 mb-2">{pkg.vehicle} · {pkg.capacity} seater</p>
                      <p className="nk-mono text-xs uppercase tracking-wider font-bold text-[#881337] mb-3">Request a Quote</p>
                      <div className="space-y-1.5 pt-3 border-t border-dashed border-[rgba(16,28,36,0.16)]">
                        {pkg.includes.map((item, j) => (
                          <div key={j} className="flex items-center gap-2 text-xs text-[#14202b]/75">
                            <CheckCircle size={13} className="text-[#1f8a54] shrink-0" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/45 mt-3">* Prices vary by decoration type, date, and trip distance.</p>
              </div>

              {/* Why choose */}
              <div>
                <span className="nk-eyebrow mb-2">Why Choose Us</span>
                <h3 className="nk-display text-xl md:text-2xl text-[#101c24] mb-4">Why Pick Us for Wedding Cars in Kolkata?</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    'Fresh flower decoration set up on the morning of your wedding',
                    'Professional chauffeurs in formal attire',
                    'Punctual pickup — no delays on your big day',
                    'Red carpet, ribbon and bow included in every package',
                    'Covers all Kolkata areas — Salt Lake, New Town, Howrah & more',
                    'Baraat procession fleets — 5 to 20+ vehicles available',
                    'Innova Crysta, Fortuner, BMW, Mercedes available',
                    '4.9★ rating from 428+ wedding customers in Kolkata',
                  ].map((point, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-sm text-[#14202b]/75 p-3 bg-[#fbf8f1] rounded-lg border border-[rgba(16,28,36,0.1)]">
                      <Heart size={15} className="text-[#9f1239] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <aside className="min-w-0 lg:sticky lg:top-24 self-start space-y-4">
              <BookingForm />
              <div className="p-4 bg-[#101c24] rounded-xl text-white text-center border border-white/10">
                <p className="nk-mono text-[10px] uppercase tracking-wider text-white/60 mb-1.5">Reserve a Wedding Car</p>
                <a href={`tel:${BUSINESS.phone}`} className="nk-mono text-lg font-bold text-[#fcd34d] hover:text-[#fb7185] transition-colors">{BUSINESS.phoneDisplay}</a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[#f4efe6] border-t border-[rgba(16,28,36,0.1)]"><div className="max-w-7xl mx-auto px-4"><FAQSection faqs={faqs} title="Wedding Car Rental Kolkata — Common Questions" /></div></section>

      {/* Multi-City Wedding Coverage */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <span className="nk-eyebrow mb-2">Multi-City</span>
          <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-3">Wedding Cars in <span className="text-gradient">Other Cities</span></h2>
          <p className="text-[#14202b]/70 text-sm sm:text-base mb-6 max-w-3xl">
            Planning a wedding outside Kolkata? {BUSINESS.name} provides decorated wedding cars in <strong>Ranchi</strong>, <strong>Jamshedpur</strong>, <strong>Bhubaneswar</strong>, <strong>Dhanbad</strong> and other cities across East India.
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

      <QuestionAnswersBlock
        items={SERVICE_AEO_QUESTIONS['wedding-car-rental']}
        eyebrow="Wedding car Q&A"
        heading="Wedding decoration timing & fleet questions"
      />

      <RelatedGuides guides={getGuidesForService('wedding-car-rental')} heading="Wedding car & local booking guides" />

      <section className="py-14 lg:py-20 bg-[#0b1216] text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <span className="nk-eyebrow nk-eyebrow-light mb-3">Wedding Season</span>
          <h2 className="nk-display text-2xl sm:text-3xl md:text-4xl mb-3">Your Big Day Deserves a Perfect Car — Reserve Early!</h2>
          <p className="text-white/60 mb-7 text-sm sm:text-base max-w-xl mx-auto">Wedding car bookings fill up fast between November and February. Lock in your decorated Innova Crysta or Fortuner now.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center justify-center gap-2 px-7 py-4 btn-primary text-sm uppercase tracking-wider">
              <Phone size={18} /> {BUSINESS.phoneDisplay}
            </a>
            <a href={`${BUSINESS.whatsappLink}?text=${encodeURIComponent('Hi! I would like to book a decorated wedding car.')}`} className="nk-mono inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#1f8a54] hover:bg-[#177045] text-white font-bold rounded-lg text-sm uppercase tracking-wider transition-colors">
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
