import { Metadata } from 'next';
import { Phone, Mail, MapPin } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import HeroBanner from '@/components/HeroBanner';
import { BUSINESS } from '@/lib/data';
import { generateBreadcrumbSchema, HERO_BANNER_IMAGES, INDEXABLE_ROBOTS } from '@/lib/seo';

export const dynamic = 'force-static';
export const revalidate = false;
export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `How ${BUSINESS.name} collects, protects, and uses passenger contact and booking details for cab reservations across Kolkata and East India.`,
  robots: INDEXABLE_ROBOTS,
  openGraph: {
    title: `Privacy Policy | ${BUSINESS.name}`,
    description: `How ${BUSINESS.name} protects passenger booking details across Kolkata and East India.`,
    type: 'website',
    siteName: BUSINESS.name,
    url: `${BUSINESS.domain}/privacy-policy/`,
    locale: 'en_IN',
    images: [{ url: HERO_BANNER_IMAGES.default.url, width: HERO_BANNER_IMAGES.default.width, height: HERO_BANNER_IMAGES.default.height, alt: `Privacy Policy — ${BUSINESS.name}` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Privacy Policy | ${BUSINESS.name}`,
    description: `How ${BUSINESS.name} handles booking data safely.`,
    images: [HERO_BANNER_IMAGES.default.url],
  },
  alternates: { canonical: `${BUSINESS.domain}/privacy-policy/` },
  other: {
    thumbnail: HERO_BANNER_IMAGES.default.url,
  },
};

const sections: Array<{ title: string; paragraphs?: string[]; bullets?: string[] }> = [
  {
    title: 'What information we gather',
    paragraphs: [`We may ask for the details listed below when you make a booking with ${BUSINESS.name}:`],
    bullets: [
      'Your name and how we can reach you (phone number, email address)',
      'Where you want to be picked up and dropped off',
      'Travel dates and any preferences you share',
      'Your preferred vehicle type and passenger count',
      'Payment details, only when you pay online',
      'Booking-related communication such as WhatsApp messages and call records',
    ],
  },
  {
    title: 'How we use what you share',
    bullets: [
      'To confirm and manage your cab reservations',
      'To match you with a suitable driver and vehicle',
      'To send you booking confirmation, driver details, and trip updates',
      'To answer your questions and provide support',
      'To improve our service and tailor it to your needs',
      'To share offers and promotions, only if you agree',
      'To meet our legal requirements',
    ],
  },
  {
    title: 'Who we share data with',
    paragraphs: ['We never sell, trade, or rent your personal details to anyone else. We may share your information only with:'],
    bullets: [
      'Our drivers, who receive only what is essential for the trip, such as your name, pickup point, and phone number',
      'Payment gateways, so online payments are processed safely',
      'Authorities, only when the law demands it or safety is at risk',
    ],
  },
  {
    title: 'How we protect your data',
    paragraphs: [
      'We use sensible safeguards to keep your personal information safe from unauthorized access, changes, leaks, or loss. Online payments are encrypted with SSL technology. Still, no internet connection can ever be 100% secure, so we cannot promise absolute protection.',
    ],
  },
  {
    title: 'Cookies and analytics',
    paragraphs: [
      'This site may use cookies and analytics tools such as Google Analytics to understand how visitors use it, improve our services, and make browsing smoother. You can switch off cookies anytime in your browser settings.',
    ],
  },
  {
    title: 'Your rights over your data',
    paragraphs: ['As a user, you can:'],
    bullets: [
      'View, update, or erase your personal data',
      'Stop receiving promotional messages',
      'Ask for a copy of the data we hold on you',
      'Change your mind and withdraw consent for data processing',
    ],
  },
  {
    title: 'How long we keep your data',
    paragraphs: [
      'We keep your booking details for a reasonable time so we can serve you better on future trips and meet legal obligations. You can ask us to delete your data at any time by getting in touch.',
    ],
  },
  {
    title: 'Updates to this policy',
    paragraphs: [
      'We may revise this Privacy Policy now and then. Any changes will appear on this page with a fresh date, so please check back occasionally.',
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateBreadcrumbSchema([
              { name: 'Home', url: `${BUSINESS.domain}/` },
              { name: 'Privacy Policy', url: `${BUSINESS.domain}/privacy-policy/` },
            ])
          ),
        }}
      />

      {/* Hero */}
      <section className="relative text-white py-12 lg:py-16 overflow-hidden">
        <HeroBanner hideDots />
        <div className="relative z-10 max-w-3xl mx-auto px-4">
          <Breadcrumbs items={[{ name: 'Privacy Policy', href: '/privacy-policy' }]} light />
          <span className="nk-eyebrow nk-eyebrow-light mt-4 mb-3">Legal</span>
          <h1 className="nk-display text-4xl md:text-5xl lg:text-6xl mb-4">
            Privacy <span className="italic text-gradient-light">policy</span>
          </h1>
          <p className="text-white/70">
            We take your privacy seriously. This page explains what data {BUSINESS.name} gathers, why we need it, and how we keep it secure.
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
            <span className="nk-mono text-[10px] uppercase tracking-wider text-[#881337] font-bold">Getting in touch</span>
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