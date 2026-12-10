import { Phone, Mail, Clock, MapPin, ArrowUpRight, Star } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import HeroBanner from '@/components/HeroBanner';

import BookingForm from '@/components/BookingForm';
import QuickAnswerBox from '@/components/QuickAnswerBox';
import BrandMentionProfile from '@/components/BrandMentionProfile';
import FAQSection from '@/components/FAQSection';
import GoogleMapEmbed from '@/components/GoogleMapEmbed';
import { BUSINESS } from '@/lib/data';
import { generateContactPageSchema, generateBreadcrumbSchema, generateFaqSchema, generateWebPageSchema, generateSpeakableSchema } from '@/lib/seo';

export const dynamic = 'force-static';
export const revalidate = false;
export const metadata = {
  title: { absolute: `Reach ${BUSINESS.name} — Call or WhatsApp ${BUSINESS.phone} 24/7` },
  description: `Hire ${BUSINESS.name} in minutes — ring ${BUSINESS.phone} or WhatsApp. No app or sign-up needed. Airport runs, outstation trips, wedding cars, 80+ cities. Confirmed in two minutes.`,
  openGraph: {
    title: `Talk to Us — Call ${BUSINESS.phone} | ${BUSINESS.name} 24/7`,
    description: `Ring or WhatsApp ${BUSINESS.phone}. No app. Booking confirmed in 2 minutes across 80+ cities.`,
    type: 'website',
    siteName: 'NK Cab & Taxi',
    url: `${BUSINESS.domain}/contact`,
    locale: 'en_IN',
    images: [{ url: `${BUSINESS.domain}/herobanner.webp`, width: 1200, height: 630, alt: 'Reach out to NK Cab & Taxi' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Get a Ride — ${BUSINESS.phone} | ${BUSINESS.name}`,
    description: `Call or WhatsApp ${BUSINESS.phone}. No app needed. Confirmed in 2 minutes.`,
    images: [`${BUSINESS.domain}/herobanner.webp`],
  },
  alternates: { canonical: `${BUSINESS.domain}/contact/` },
  other: { thumbnail: `${BUSINESS.domain}/herobanner.webp` },
};

const contactFaqs = [
  { question: `What is the phone number of ${BUSINESS.name}?`, answer: `${BUSINESS.name} is on ${BUSINESS.phone} around the clock for bookings, fare quotes, and assistance. Message the same number on WhatsApp and your booking is confirmed on the spot.` },
  { question: `Where is ${BUSINESS.name} located?`, answer: `${BUSINESS.name} operates out of Kolkata, West Bengal, and serves five states — West Bengal, Jharkhand, Odisha, Bihar, and Uttar Pradesh — spanning 80+ cities from Kolkata, Jamshedpur, Ranchi, Dhanbad, Bhubaneswar, and Siliguri to many more.` },
  { question: `What are the working hours of ${BUSINESS.name}?`, answer: `Our fleet runs 24 hours a day, every week, all 365 days. Early flight at 3 AM, festival season, or a national holiday — a cab is always ready. Call ${BUSINESS.phone} whenever you need one.` },
  { question: `How can I book a cab with ${BUSINESS.name}?`, answer: `Pick any of three routes: call ${BUSINESS.phone}, WhatsApp ${BUSINESS.phone}, or complete the booking form on this site. Tell us pickup, drop-off, date, time, and travellers, and you receive confirmation within two minutes.` },
  { question: `Do you provide GST invoices for corporate bookings?`, answer: `Absolutely. GST-compliant invoices are issued for every corporate booking, so businesses in Kolkata, Ranchi, Jamshedpur, and elsewhere can claim input tax credit. Write to ${BUSINESS.email} or call ${BUSINESS.phone} for corporate deals.` },
  { question: `What payment methods do you accept?`, answer: `We take cash, UPI (Google Pay, PhonePe, Paytm), debit/credit cards, and bank transfers (NEFT). Corporates can also use purchase orders with monthly invoicing, and cash rides are settled after the trip.` },
];

export default function ContactPage() {
  const contactMethods = [
    { icon: <Phone size={20} />, label: 'Call us', value: BUSINESS.phone, href: `tel:${BUSINESS.phone}`, note: 'Live round the clock', accent: '#9f1239', external: false },
    { icon: <MessageIcon />, label: 'WhatsApp', value: BUSINESS.phone, href: `${BUSINESS.whatsappLink}?text=${encodeURIComponent('Hello! I would like to book a cab.')}`, note: 'Message and book in moments', accent: '#1f8a54', external: true },
    { icon: <Mail size={20} />, label: 'Email', value: BUSINESS.email, href: `mailto:${BUSINESS.email}`, note: 'For questions and business accounts', accent: '#14312c', external: false },
    { icon: <Clock size={20} />, label: 'Operating hours', value: BUSINESS.hours, href: undefined, note: 'Open every day of the year', accent: '#f59e0b', external: false },
    { icon: <MapPin size={20} />, label: 'Service areas', value: 'West Bengal · Jharkhand · Odisha', href: undefined, note: 'Serving five states and beyond', accent: '#14312c', external: false },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateContactPageSchema()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema([{ name: 'Home', url: BUSINESS.domain }, { name: 'Contact Us', url: `${BUSINESS.domain}/contact` }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSpeakableSchema('/contact/', 'Contact NK Cab & Taxi 24/7')) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFaqSchema(contactFaqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateWebPageSchema(
        'Reach NK Cab & Taxi',
        `Get in touch with ${BUSINESS.name} to book a cab. Call ${BUSINESS.phone} — open 24/7.`,
        `${BUSINESS.domain}/contact`,
        'ContactPage'
      )) }} />

      <meta name="geo.region" content="IN-WB" />
      <meta name="geo.placename" content="Kolkata" />
      <meta name="geo.position" content="22.5726;88.3639" />
      <meta name="ICBM" content="22.5726, 88.3639" />

      <section className="relative text-white py-14 lg:py-20 overflow-hidden">
        <HeroBanner hideDots />
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <Breadcrumbs items={[{ name: 'Contact Us', href: '/contact' }]} light />
          <span className="nk-eyebrow nk-eyebrow-light mt-4 mb-3">Contact</span>
          <h1 className="nk-display text-4xl md:text-5xl lg:text-6xl mb-4 max-w-2xl">Reach <span className="italic text-gradient-light">{BUSINESS.name}</span></h1>
          <p className="voice-summary text-white/70 text-lg max-w-xl">Need a car or a fare quotation? We&apos;re awake around the clock — call, WhatsApp, or use the form on this page.</p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#f4efe6]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-10">
            <QuickAnswerBox
              voiceQuery='Say: "What is NK Cab Kolkata phone number and booking time?"'
              question={`How can I book or contact ${BUSINESS.name} 24/7?`}
              answer={`Call or WhatsApp ${BUSINESS.phoneDisplay} (or email ${BUSINESS.email}) anytime — day or night — with your pickup point, destination, travel date, and car preference. Our dispatch desk replies with an upfront surge-free quote and driver/vehicle confirmation in under two minutes, with zero app download required.`}
              facts={[
                { label: '24/7 Phone / WA', value: BUSINESS.phoneDisplay },
                { label: 'Response Time', value: 'Under 2 Min' },
                { label: 'Confirmation', value: 'Token Advance Required' },
                { label: 'Payments', value: 'Cash · UPI · Card · GST' },
              ]}
            />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact info */}
            <div>
              <div className="max-w-md mb-7">
                <span className="nk-eyebrow mb-3">Reach us directly</span>
                <h2 className="nk-display text-2xl md:text-3xl text-[#101c24]">Three ways to book</h2>
              </div>
              <div className="space-y-3">
                {contactMethods.map((m, i) => {
                  const inner = (
                    <>
                      <span className="w-11 h-11 rounded grid place-items-center text-white shrink-0" style={{ background: m.accent }}>{m.icon}</span>
                      <div className="flex-1 min-w-0">
                        <span className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/45">{m.label}</span>
                        <p className="nk-display text-lg text-[#101c24] leading-tight mt-0.5 break-words">{m.value}</p>
                        <p className="text-[#14202b]/50 text-xs mt-0.5">{m.note}</p>
                      </div>
                      {m.href && <ArrowUpRight size={16} className="text-[#14202b]/30 group-hover:text-[#9f1239] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />}
                    </>
                  );
                  return m.href ? (
                    <a key={i} href={m.href} target={m.external ? '_blank' : undefined} rel={m.external ? 'noopener noreferrer' : undefined} className="nk-ticket group p-4 flex items-center gap-4 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_rgba(16,28,36,0.1)] transition-all">
                      {inner}
                    </a>
                  ) : (
                    <div key={i} className="nk-ticket p-4 flex items-center gap-4">{inner}</div>
                  );
                })}
              </div>

              <a href={BUSINESS.gbpReviewLink} target="_blank" rel="noopener noreferrer"
                className="group mt-4 p-5 flex items-center gap-4 rounded-xl border border-[#f59e0b]/45 bg-[#fdf6ea] hover:shadow-[4px_4px_0_rgba(245,158,11,0.45)] transition-all">
                <span className="w-11 h-11 bg-[#f59e0b] text-[#101c24] rounded grid place-items-center shrink-0"><Star size={20} className="fill-[#101c24]" /></span>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="nk-display text-lg text-[#101c24]">Google Business</span>
                    <span className="nk-mono text-[9px] uppercase tracking-wider bg-[#9f1239] text-white px-2 py-0.5 rounded font-bold">4.8 rating</span>
                  </div>
                  <p className="text-[#14202b]/65 text-sm">Rate &amp; review NK Cab &amp; Taxi on Google</p>
                </div>
                <ArrowUpRight size={16} className="text-[#9f1239] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
              </a>
            </div>

            {/* Booking form */}
            <div>
              <BookingForm />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <FAQSection faqs={contactFaqs} title={`Common questions about ${BUSINESS.name}`} />
        </div>
      </section>

      <BrandMentionProfile compact bgClass="bg-[#f4efe6]" />

      <GoogleMapEmbed />
    </>
  );
}

function MessageIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
    </svg>
  );
}