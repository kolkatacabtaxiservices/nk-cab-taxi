import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';
import HeroBanner from '@/components/HeroBanner';
import QuickAnswerBox from '@/components/QuickAnswerBox';
import LlmDecisionBlock from '@/components/LlmDecisionBlock';
import GoogleMapEmbed from '@/components/GoogleMapEmbed';
import Breadcrumbs from '@/components/Breadcrumbs';
import BlogDirectoryFilter from '@/components/BlogDirectoryFilter';
import { BUSINESS } from '@/lib/data';
import { generateBreadcrumbSchema, generateBlogListingSchema, generateWebPageSchema, generateSpeakableSchema, HERO_BANNER_IMAGES } from '@/lib/seo';
import { TOPICAL_PILLARS } from '@/lib/topicalClusters';
import blogsData from '@/data/blogs.json';

export const dynamic = 'force-static';
export const revalidate = false;
export const metadata: Metadata = {
  title: { absolute: `Kolkata Travel Blog | Route & Cab Guides | NK Cab` },
  description: `Browse route guides, travel tips, fare guides, and booking how-tos from ${BUSINESS.name}. Practical advice for cab journeys in Kolkata and across East India.`,
  openGraph: {
    title: `Kolkata Travel Blog — ${BUSINESS.name} | Route Guides & Cab Tips`,
    description: `Route guides, fare guides, and expert tips for cab travel in Kolkata and East India.`,
    url: `${BUSINESS.domain}/blog/`,
    siteName: BUSINESS.name,
    locale: 'en_IN',
    type: 'website',
    images: [{ url: HERO_BANNER_IMAGES.default.url, width: HERO_BANNER_IMAGES.default.width, height: HERO_BANNER_IMAGES.default.height, alt: `Kolkata Travel Blog — ${BUSINESS.name}` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Kolkata Travel Blog — ${BUSINESS.name} | Route Guides & Cab Tips`,
    description: `Practical travel guides, fare guides, and booking tips for cab trips in Kolkata and East India.`,
    images: [HERO_BANNER_IMAGES.default.url],
  },
  alternates: { canonical: `${BUSINESS.domain}/blog/` },
  other: { thumbnail: HERO_BANNER_IMAGES.default.url },
};

export default function BlogListPage() {
  const blogs = blogsData as Array<{
    slug: string;
    title: string;
    description: string;
    category: string;
    date: string;
    readTime: string;
  }>;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema([
        { name: 'Home', url: `${BUSINESS.domain}/` },
        { name: 'Blog', url: `${BUSINESS.domain}/blog/` },
      ])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBlogListingSchema(blogs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSpeakableSchema('/blog/', `Kolkata Travel Blog — ${BUSINESS.name}`)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateWebPageSchema(
        `Kolkata Travel Blog — ${BUSINESS.name}`,
        'Route guides, travel tips, fare guides, and booking how-tos from NK Cab & Taxi.',
        `${BUSINESS.domain}/blog/`,
        'CollectionPage'
      )) }} />

      {/* Hero */}
      <section className="relative text-white py-14 lg:py-20 overflow-hidden">
        <HeroBanner hideDots />
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <Breadcrumbs items={[{ name: 'Blog', href: '/blog' }]} light />
          <span className="nk-eyebrow nk-eyebrow-light mt-4 mb-3">Travel journal</span>
          <h1 className="nk-display text-4xl md:text-5xl lg:text-6xl mb-4 max-w-2xl">Route guides, <span className="italic text-gradient-light">tips &amp; fares</span></h1>
          <p className="voice-summary text-white/70 max-w-xl">Route guides, fare guides, and booking tips from NK Cab &amp; Taxi to help you plan a smooth journey.</p>
        </div>
      </section>

      {/* Topical Content Pillars */}
      <section className="py-12 bg-white border-b border-[rgba(16,28,36,0.08)]" aria-label="Travel topic pillars">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-10">
            <QuickAnswerBox
              voiceQuery='Say: "Show East India cab travel guides and fare charts"'
              question="What do NK Cab & Taxi's East India travel guides cover?"
              answer={`These ${blogs.length} operational travel guides cover NH 16 & NH 12 highway timings (Darjeeling, Siliguri, Jamshedpur, Digha, Puri), CCU Airport & Howrah/Sealdah pickup gates, local 4h–12h hourly cab slabs, corporate GST contracts, and surge-free alternatives to app cabs.`}
              facts={[
                { label: 'Published Guides', value: `${blogs.length} Articles` },
                { label: 'Topic Pillars', value: `${TOPICAL_PILLARS.length} Clusters` },
                { label: 'Region Scope', value: '5 East India States' },
                { label: 'Pricing Policy', value: 'Zero Surge' },
              ]}
            />
          </div>
          <span className="nk-eyebrow mb-2">Topic hubs</span>
          <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-6">Explore by travel topic pillar</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {TOPICAL_PILLARS.map((pillar, idx) => (
              <Link
                key={pillar.id}
                href={pillar.pillarHref}
                className="nk-ticket p-4 flex flex-col justify-between hover:-translate-y-0.5 transition-all group"
                style={{ borderTop: '3px solid #9f1239' }}
              >
                <div>
                  <span className="nk-mono text-[9px] uppercase tracking-wider text-[#881337] font-bold">
                    {String(idx + 1).padStart(2, '0')} · {pillar.blogSlugs.length} guides
                  </span>
                  <h3 className="nk-display text-base text-[#101c24] mt-1 mb-1.5 group-hover:text-[#881337] transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-[#14202b]/60 line-clamp-3">{pillar.summary}</p>
                </div>
                <span className="nk-mono inline-flex items-center gap-1 text-[#881337] text-[10px] uppercase tracking-wider font-bold mt-3 pt-2 border-t border-dashed border-[rgba(16,28,36,0.14)]">
                  {pillar.pillarLabel} <ArrowRight size={12} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Blog grid with live category & keyword SXO filter */}
      <section className="py-14 lg:py-20 bg-[#f4efe6]">
        <div className="max-w-7xl mx-auto px-4">
          <BlogDirectoryFilter blogs={blogs} />
        </div>
      </section>

      <LlmDecisionBlock bgClass="bg-[#f4efe6]" />

      <GoogleMapEmbed />

      {/* Internal links */}
      <section className="py-14 bg-white" aria-label="Browse cab services">
        <div className="max-w-7xl mx-auto px-4">
          <span className="nk-eyebrow mb-3">Explore</span>
          <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-8">Cab services &amp; routes</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="nk-mono text-[11px] uppercase tracking-wider text-[#101c24] font-bold mb-3">Popular cities</h3>
              <ul className="space-y-2">
                {[
                  { label: 'Cab Service in Kolkata', href: '/west-bengal/kolkata' },
                  { label: 'Cab Service in Ranchi', href: '/jharkhand/ranchi' },
                  { label: 'Cab Service in Bhubaneswar', href: '/odisha/bhubaneswar' },
                  { label: 'Cab Service in Siliguri', href: '/west-bengal/siliguri' },
                  { label: 'Cab Service in Jamshedpur', href: '/jharkhand/jamshedpur' },
                  { label: 'Cab Service in Puri', href: '/odisha/puri' },
                ].map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-[#14202b]/65 hover:text-[#881337] transition-colors flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-[#9f1239] shrink-0" /> {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="nk-mono text-[11px] uppercase tracking-wider text-[#101c24] font-bold mb-3">Our services</h3>
              <ul className="space-y-2">
                {[
                  { label: 'Airport Transfer Service', href: '/services/airport-transfer' },
                  { label: 'Outstation Cab Service', href: '/services/outstation' },
                  { label: 'One Way Taxi Service', href: '/services/one-way' },
                  { label: 'Round Trip Cab Service', href: '/services/round-trip' },
                  { label: 'Local Taxi Service', href: '/services/local-taxi' },
                  { label: 'Car Rental Fleet', href: '/fleet' },
                  { label: 'Cab Fare Guide', href: '/fare-chart' },
                ].map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-[#14202b]/65 hover:text-[#881337] transition-colors flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-[#9f1239] shrink-0" /> {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="nk-mono text-[11px] uppercase tracking-wider text-[#101c24] font-bold mb-3">Top routes</h3>
              <ul className="space-y-2">
                {[
                  { label: 'Kolkata to Puri Cab', href: '/routes/kolkata-to-puri' },
                  { label: 'Kolkata to Darjeeling Cab', href: '/routes/kolkata-to-darjeeling' },
                  { label: 'Kolkata to Digha Cab', href: '/routes/kolkata-to-digha' },
                  { label: 'Kolkata to Siliguri Cab', href: '/routes/kolkata-to-siliguri' },
                  { label: 'Ranchi to Kolkata Cab', href: '/routes/ranchi-to-kolkata' },
                  { label: 'Bhubaneswar to Puri Cab', href: '/routes/bhubaneswar-to-puri' },
                ].map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-[#14202b]/65 hover:text-[#881337] transition-colors flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-[#9f1239] shrink-0" /> {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-24 bg-[#0b1216]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="nk-eyebrow nk-eyebrow-light mb-4">Need a cab?</span>
          <h2 className="nk-display text-3xl md:text-5xl text-white mb-4">Reserve <span className="italic text-gradient-light">now</span></h2>
          <p className="text-white/50 mb-8 max-w-lg mx-auto">Reach us anytime for quick booking across 80+ cities in East India.</p>
          <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center gap-2 px-7 py-4 btn-primary text-sm uppercase tracking-wider">
            <Phone size={18} /> {BUSINESS.phoneDisplay}
          </a>
        </div>
      </section>
    </>
  );
}