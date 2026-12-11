import { Metadata } from 'next';
import { Phone, Mail, MapPin } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import HeroBanner from '@/components/HeroBanner';
import { BUSINESS } from '@/lib/data';
import { generateBreadcrumbSchema, HERO_BANNER_IMAGES, INDEXABLE_ROBOTS } from '@/lib/seo';

export const dynamic = 'force-static';
export const revalidate = false;
export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: `Booking terms, cancellation policy, toll & parking rules, and outstation fare guidelines for ${BUSINESS.name} across East India. Call ${BUSINESS.phone}.`,
  robots: INDEXABLE_ROBOTS,
  openGraph: {
    title: `Terms & Conditions | ${BUSINESS.name}`,
    description: `Booking, cancellation, and payment guidelines for ${BUSINESS.name} cab services.`,
    type: 'website',
    siteName: BUSINESS.name,
    url: `${BUSINESS.domain}/terms/`,
    locale: 'en_IN',
    images: [{ url: HERO_BANNER_IMAGES.default.url, width: HERO_BANNER_IMAGES.default.width, height: HERO_BANNER_IMAGES.default.height, alt: `Terms & Conditions — ${BUSINESS.name}` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Terms & Conditions | ${BUSINESS.name}`,
    description: `Booking and service terms for ${BUSINESS.name}.`,
    images: [HERO_BANNER_IMAGES.default.url],
  },
  alternates: { canonical: `${BUSINESS.domain}/terms/` },
  other: {
    thumbnail: HERO_BANNER_IMAGES.default.url,
  },
};

const sections: Array<{ title: string; paragraphs?: string[]; bullets?: string[] }> = [
  {
    title: 'What these terms cover',
    paragraphs: [
      `${BUSINESS.name} runs cab and car rental services across West Bengal, Jharkhand, and Odisha, including city taxis, outstation rides, one-way trips, round trips, airport transfers, wedding cars, and corporate fleets. Making a booking means you accept the rules below.`,
    ],
  },
  {
    title: 'Booking and confirmation',
    bullets: [
      `Reserve by phone (${BUSINESS.phone}), WhatsApp, or the booking form on this website`,
      'A ride is only confirmed once you receive a confirmation message over WhatsApp or a call',
      'We suggest booking 2-4 hours ahead for city trips and 12-24 hours ahead for outstation journeys',
      'Wedding cars and group travel should be reserved 1-2 weeks in advance',
      'Outstation bookings may need an advance to lock the reservation',
    ],
  },
  {
    title: 'Fares and payments',
    bullets: [
      'Every quote already covers fuel, driver wages, and air conditioning',
      'Tolls, parking, state permits, and night allowance where relevant are charged extra and quoted to you in advance',
      'We never apply surge pricing — our quotations stay unchanged around the clock, all year',
      'Outstation trips bill a minimum of 250 km per day. City trips bill a minimum of 4 hours / 40 km',
      'Pay with Cash, UPI, Credit/Debit Card, or Bank Transfer',
      'Corporate clients can set up monthly billing with GST invoices',
    ],
  },
  {
    title: 'Cancellations and refunds',
    bullets: [
      'Cancelling at least 4 hours before your scheduled pickup is free',
      'Cancellations made inside the 4-hour window may carry a small cancellation fee',
      'No-show: if you are not at the pickup point within 30 minutes of the scheduled time, the ride counts as a no-show and a cancellation fee is charged',
      'Prepaid bookings are refunded within 3-5 business days',
    ],
  },
  {
    title: 'What we ask of passengers',
    bullets: [
      'Share a correct pickup address and working contact number',
      'Be ready at the pickup point at the agreed time',
      'Illegal substances, weapons, and hazardous materials are banned from all trips',
      'No smoking or drinking inside any of our vehicles',
      'Damage to the car caused by a passenger is billed to that passenger',
      "Luggage is limited to the vehicle's capacity; extra luggage may call for a bigger car",
    ],
  },
  {
    title: 'Drivers and vehicles',
    bullets: [
      'Every driver is police-verified, holds a valid commercial licence, and has at least 5 years of experience',
      'You get an AC car in the category you booked (Sedan, SUV, or Tempo Traveller)',
      'The category is guaranteed, but the exact model may differ (for example, Dzire or Amaze in place of a Sedan)',
      'On the rare occasion of a breakdown, we send a replacement car at no extra cost',
    ],
  },
  {
    title: 'Safety and insurance',
    paragraphs: [
      `Every vehicle in our fleet is comprehensively insured and holds a current fitness certificate. All cars are GPS-tracked. In an accident or emergency, call our helpline right away at ${BUSINESS.phone}; the driver follows our standard safety procedures as well.`,
    ],
  },
  {
    title: 'Limits of our liability',
    paragraphs: [
      `${BUSINESS.name} accepts no liability for delays from traffic, weather, road closures, strikes, or any event outside our control. We are also not responsible for items left behind in a vehicle after the ride — please check for your belongings before getting out.`,
    ],
  },
  {
    title: 'Changing your route',
    paragraphs: [
      'You can change your destination or stretch out the trip while on the road. Extra distance is billed at the rate agreed in your quotation. Let the driver know, or call us, to make any adjustment.',
    ],
  },
  {
    title: 'Dispute resolution',
    paragraphs: [
      'Disputes that arise from our services fall under the jurisdiction of the courts in Jamshedpur, Jharkhand, India. We first encourage settling disagreements with our customer support team.',
    ],
  },
  {
    title: 'Updates to these terms',
    paragraphs: [
      'We may revise these Terms & Conditions at any time. Changes appear on this page, and continuing to use our services means you accept the updated terms.',
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateBreadcrumbSchema([
              { name: 'Home', url: `${BUSINESS.domain}/` },
              { name: 'Terms & Conditions', url: `${BUSINESS.domain}/terms/` },
            ])
          ),
        }}
      />

      {/* Hero */}
      <section className="relative text-white py-12 lg:py-16 overflow-hidden">
        <HeroBanner hideDots />
        <div className="relative z-10 max-w-3xl mx-auto px-4">
          <Breadcrumbs items={[{ name: 'Terms & Conditions', href: '/terms' }]} light />
          <span className="nk-eyebrow nk-eyebrow-light mt-4 mb-3">Legal</span>
          <h1 className="nk-display text-4xl md:text-5xl lg:text-6xl mb-4">
            Terms &amp; <span className="italic text-gradient-light">conditions</span>
          </h1>
          <p className="text-white/70">
            Please review these terms before booking a ride with {BUSINESS.name}.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/40 mb-8">Last updated · May 2026</p>

          <div className="space-y-9">
            {sections.map((section, i) => (
              <div key={section.title}>
                <div className="flex items-start gap-3 mb-3">
                  <span className="nk-mono text-xs text-[#881337] font-bold shrink-0 mt-1.5">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h2 className="nk-display text-xl md:text-2xl text-[#101c24]">{section.title}</h2>
                </div>
                <div className="pl-8 space-y-3">
                  {section.paragraphs?.map((p, j) => (
                    <p key={j} className="text-[#14202b]/75 leading-relaxed">{p}</p>
                  ))}
                  {section.bullets && (
                    <ul className="space-y-2">
                      {section.bullets.map((b, j) => (
                        <li key={j} className="flex items-start gap-2 text-[#14202b]/75">
                          <span className="w-1.5 h-1.5 bg-[#9f1239] shrink-0 mt-2" /> {b}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Contact */}
          <div className="nk-ticket p-6 mt-10">
            <span className="nk-mono text-[10px] uppercase tracking-wider text-[#881337] font-bold">How to reach us</span>
            <h2 className="nk-display text-xl text-[#101c24] mt-1 mb-4">{BUSINESS.name}</h2>
            <div className="space-y-2.5 text-sm">
              <a href={`tel:${BUSINESS.phone}`} className="flex items-center gap-2 text-[#14202b]/75 hover:text-[#881337] transition-colors">
                <Phone size={15} className="text-[#9f1239]" /> {BUSINESS.phone}
              </a>
              <a href={`mailto:${BUSINESS.email}`} className="flex items-center gap-2 text-[#14202b]/75 hover:text-[#881337] transition-colors">
                <Mail size={15} className="text-[#9f1239]" /> {BUSINESS.email}
              </a>
              <p className="flex items-start gap-2 text-[#14202b]/75">
                <MapPin size={15} className="text-[#9f1239] shrink-0 mt-0.5" /> Bistupur, Jamshedpur, Jharkhand, India — 831001
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}