import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, MapPin, Phone } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import BookingForm from '@/components/BookingForm';
import FAQSection from '@/components/FAQSection';
import HeroBanner from '@/components/HeroBanner';
import QuickAnswerBox from '@/components/QuickAnswerBox';
import GeoCitationBlock from '@/components/GeoCitationBlock';
import IntentRouteFinder from '@/components/IntentRouteFinder';
import RecentTripResume from '@/components/RecentTripResume';
import { BUSINESS, getAllStates, formatDuration } from '@/lib/data';
import { getCityRouteShard } from '@/lib/cityRouteShards';
import { getPopularRoutes } from '@/lib/routeData';
import { filterIndexableRoutes, getRouteCanonicalHref } from '@/lib/routeDataStatic';
import { generateBreadcrumbSchema, generateFaqSchema, generatePopularRoutesItemListSchema, generateSpeakableSchema, generateOperationsDatasetSchema, HERO_BANNER_IMAGES } from '@/lib/seo';

export const dynamic = 'force-static';
export const revalidate = false;

export const metadata: Metadata = {
  title: `Outstation Cab Routes Across East India`,
  description: `Browse verified intercity and one-way cab routes across West Bengal, Jharkhand, Odisha, Bihar, and UP. AC Sedan, SUV & Tempo Traveller 24/7. Call ${BUSINESS.phone}.`,
  openGraph: {
    title: `Outstation Cab Routes Across East India | ${BUSINESS.name}`,
    description: `Compare popular intercity distances and book one-way or round-trip cabs across East India. Call ${BUSINESS.phone}.`,
    type: 'website',
    siteName: BUSINESS.name,
    url: `${BUSINESS.domain}/routes/`,
    locale: 'en_IN',
    images: [{ url: HERO_BANNER_IMAGES.default.url, width: HERO_BANNER_IMAGES.default.width, height: HERO_BANNER_IMAGES.default.height, alt: 'NK Cab & Taxi East India Outstation Routes' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Outstation Cab Routes | ${BUSINESS.name}`,
    description: `One-way and round-trip highway routes across East India. Call ${BUSINESS.phone}.`,
    images: [HERO_BANNER_IMAGES.default.url],
  },
  alternates: {
    canonical: `${BUSINESS.domain}/routes/`,
  },
  other: { thumbnail: HERO_BANNER_IMAGES.default.url },
};

const getRouteHref = getRouteCanonicalHref;

export default async function RoutesDirectoryPage() {
  const [popularRoutesRaw, kolkataRoutesRaw, ranchiRoutesRaw, jamshedpurRoutesRaw, bhubaneswarRoutesRaw, patnaRoutesRaw] = await Promise.all([
    getPopularRoutes(24),
    getCityRouteShard('kolkata'),
    getCityRouteShard('ranchi'),
    getCityRouteShard('jamshedpur'),
    getCityRouteShard('bhubaneswar'),
    getCityRouteShard('patna'),
  ]);

  const popularRoutes = filterIndexableRoutes(popularRoutesRaw);
  const kolkataRoutes = filterIndexableRoutes(kolkataRoutesRaw);
  const ranchiRoutes = filterIndexableRoutes(ranchiRoutesRaw);
  const jamshedpurRoutes = filterIndexableRoutes(jamshedpurRoutesRaw);
  const bhubaneswarRoutes = filterIndexableRoutes(bhubaneswarRoutesRaw);
  const patnaRoutes = filterIndexableRoutes(patnaRoutesRaw);

  const states = getAllStates();

  const seenRouteSlugs = new Set<string>();
  const allDirectoryRoutes = [
    ...popularRoutes,
    ...kolkataRoutes,
    ...ranchiRoutes,
    ...jamshedpurRoutes,
    ...bhubaneswarRoutes,
    ...patnaRoutes,
  ].filter((r) => {
    if (seenRouteSlugs.has(r.slug)) return false;
    seenRouteSlugs.add(r.slug);
    return true;
  });

  const routeDirectoryFaqs = [
    { question: 'Can I book any East India route as a one-way drop without return fare?', answer: 'Yes. Over 500 intercity corridors across West Bengal, Jharkhand, Odisha, Bihar, and UP operate on directional one-way pricing with zero empty return fee.' },
    { question: 'Do intercity cabs run at night and early morning for flights or trains?', answer: `Yes. Outstation pickups operate 24/7 with no night surcharge. Early 3 AM to 6 AM departures from Kolkata, Ranchi, Jamshedpur, and Bhubaneswar are available on WhatsApp or ${BUSINESS.phone}.` },
    { question: 'How are highway tolls and interstate entry taxes billed?', answer: 'All highway tolls (such as NH 16, NH 19, and NH 12), Vidyasagar Setu fees, and commercial state border permits are flagged upfront before travel and settled strictly at actuals with receipts.' },
    { question: 'Which car types can I choose for long highway trips?', answer: 'Choose AC Sedans (Swift Dzire, Honda Amaze) for 1–4 passengers, Ertiga SUVs for up to 6 passengers, Innova Crysta for premium family highway comfort, or 12–17 seater Tempo Travellers for groups.' },
  ];

  const hubGroups = [
    { title: 'From Kolkata (West Bengal)', cityHref: '/west-bengal/kolkata', routes: kolkataRoutes.slice(0, 18) },
    { title: 'From Ranchi (Jharkhand)', cityHref: '/jharkhand/ranchi', routes: ranchiRoutes.slice(0, 12) },
    { title: 'From Jamshedpur (Jharkhand)', cityHref: '/jharkhand/jamshedpur', routes: jamshedpurRoutes.slice(0, 12) },
    { title: 'From Bhubaneswar (Odisha)', cityHref: '/odisha/bhubaneswar', routes: bhubaneswarRoutes.slice(0, 12) },
    { title: 'From Patna (Bihar)', cityHref: '/bihar/patna', routes: patnaRoutes.slice(0, 12) },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateBreadcrumbSchema([
              { name: 'Home', url: `${BUSINESS.domain}/` },
              { name: 'Routes', url: `${BUSINESS.domain}/routes/` },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFaqSchema(routeDirectoryFaqs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSpeakableSchema('/routes/', 'Outstation Cab Routes Across East India')) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generatePopularRoutesItemListSchema(popularRoutes.slice(0, 12))) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateOperationsDatasetSchema()) }}
      />

      {/* Hero */}
      <section className="relative text-white py-14 lg:py-20 overflow-hidden">
        <HeroBanner hideDots />
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <Breadcrumbs items={[{ name: 'Routes', href: '/routes/' }]} light />
          <span className="nk-eyebrow nk-eyebrow-light mt-4 mb-3">Route directory</span>
          <h1 className="nk-display text-4xl md:text-5xl lg:text-6xl mb-4 max-w-3xl">
            East India intercity <span className="italic text-gradient-light">cab routes</span>
          </h1>
          <p className="text-white/75 max-w-2xl mb-7">
            One-way drops, round trips, and airport transfers across West Bengal, Jharkhand, Odisha, Bihar, and Uttar Pradesh. Zero surge pricing with upfront driver details.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center gap-2 px-6 py-3.5 btn-primary text-sm uppercase tracking-wider">
              <Phone size={16} /> Call {BUSINESS.phoneDisplay}
            </a>
            <Link href="/fare-chart" className="nk-mono inline-flex items-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-lg text-sm uppercase tracking-wider transition-colors">
              View fare chart <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* Flagship + Popular corridors */}
      <section className="max-w-7xl mx-auto px-4 py-14 lg:py-20 bg-[#f4efe6]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-10">
            <QuickAnswerBox
              question="Which outstation cab routes operate 24/7 across East India with zero return fare?"
              answer="NK Cab & Taxi operates 500+ one-way and round-trip highway routes across West Bengal, Jharkhand, Odisha, Bihar, and Uttar Pradesh — including Kolkata to Digha, Darjeeling, Siliguri, Puri, Bhubaneswar, Ranchi, Jamshedpur, and Patna with 24/7 dispatch and verified chauffeurs."
              facts={[
                { label: 'Coverage', value: '5 States · 119 Cities' },
                { label: 'Primary Hubs', value: 'Kolkata · Ranchi · BBSR' },
                { label: 'One-Way Mode', value: 'Zero Return Fare' },
                { label: 'Fleet', value: 'Dzire / Ertiga / Crysta' },
              ]}
            />
            <GeoCitationBlock
              title="Highway distance & corridor dataset"
              sourcePath="/routes/"
              stats={[
                { label: 'Operating States', value: '5 States' },
                { label: 'Cities Linked', value: '119 Cities' },
                { label: 'Flagship Routes', value: '48 Corridors' },
                { label: 'One-Way Billing', value: 'Direction Only' },
              ]}
              methodology="Intercity highway distances and travel times are indexed from National Highway corridors (NH 16, NH 19, NH 12, NH 18, NH 33) and actual East India chauffeur trip logs from Kolkata, Ranchi, Jamshedpur, Bhubaneswar, and Patna."
            />

            <RecentTripResume compact />

            <IntentRouteFinder
              routes={allDirectoryRoutes.map((r) => ({
                slug: r.slug,
                fromName: r.fromName,
                toName: r.toName,
                distance: r.distance,
                duration: r.duration,
                via: r.via,
              }))}
            />

            <div>
              <span className="nk-eyebrow mb-2">Distance matrix</span>
              <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-4">
                East India intercity cab distance &amp; duration table
              </h2>
              <div className="overflow-x-auto nk-ticket">
                <table className="w-full min-w-[500px] border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#101c24] text-white">
                      <th className="px-4 py-3 text-left nk-mono text-[10px] uppercase tracking-wider font-semibold">Route</th>
                      <th className="px-4 py-3 text-left nk-mono text-[10px] uppercase tracking-wider font-semibold">Distance</th>
                      <th className="px-4 py-3 text-left nk-mono text-[10px] uppercase tracking-wider font-semibold">Est. Time</th>
                      <th className="px-4 py-3 text-left nk-mono text-[10px] uppercase tracking-wider font-semibold">Booking</th>
                    </tr>
                  </thead>
                  <tbody>
                    {popularRoutes.slice(0, 10).map((route, i) => (
                      <tr key={route.slug} className={i % 2 === 0 ? 'bg-white' : 'bg-[#fbf8f1]'}>
                        <td className="px-4 py-3 font-semibold text-[#101c24] border-t border-[rgba(16,28,36,0.08)]">
                          <Link href={getRouteHref(route.slug)} className="hover:text-[#881337]">
                            {route.fromName} to {route.toName}
                          </Link>
                        </td>
                        <td className="px-4 py-3 nk-mono text-xs text-[#14202b]/75 border-t border-[rgba(16,28,36,0.08)]">{route.distance} km</td>
                        <td className="px-4 py-3 nk-mono text-xs text-[#14202b]/75 border-t border-[rgba(16,28,36,0.08)]">{formatDuration(route.duration)}</td>
                        <td className="px-4 py-3 nk-mono text-xs font-bold text-[#881337] border-t border-[rgba(16,28,36,0.08)]">
                          <Link href={getRouteHref(route.slug)} className="hover:underline">View route →</Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <span className="nk-eyebrow mb-3">Flagship corridors</span>
              <h2 className="nk-display text-2xl md:text-4xl text-[#101c24] mb-6">
                Most booked <span className="text-gradient">highway routes</span>
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {popularRoutes.map((route) => (
                  <Link
                    key={route.slug}
                    href={getRouteHref(route.slug)}
                    className="nk-ticket group p-4 flex items-center justify-between gap-3 hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all"
                  >
                    <div className="min-w-0">
                      <p className="nk-display text-lg text-[#101c24] group-hover:text-[#881337] transition-colors truncate">
                        {route.fromName} → {route.toName}
                      </p>
                      <div className="flex items-center gap-3 nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/50 mt-1">
                        <span>{route.distance} km</span>
                        <span>·</span>
                        <span>{formatDuration(route.duration)}</span>
                      </div>
                    </div>
                    <span aria-hidden="true" className="text-[#9f1239] font-bold shrink-0 group-hover:translate-x-0.5 transition-transform">→</span>
                  </Link>
                ))}
              </div>
            </div>

            {hubGroups.map((group) => (
              <div key={group.title} className="pt-6 border-t border-[rgba(16,28,36,0.12)]">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <h3 className="nk-display text-xl md:text-2xl text-[#101c24] flex items-center gap-2">
                    <MapPin size={18} className="text-[#9f1239]" /> {group.title}
                  </h3>
                  <Link href={group.cityHref} className="nk-mono text-[11px] uppercase tracking-wider text-[#881337] font-bold inline-flex items-center gap-1 hover:underline">
                    City guide <ArrowRight size={12} />
                  </Link>
                </div>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                  {group.routes.map((route) => (
                    <Link
                      key={route.slug}
                      href={getRouteHref(route.slug)}
                      className="px-3.5 py-2.5 bg-white border border-[rgba(16,28,36,0.1)] rounded-lg hover:border-[#9f1239] transition-colors flex items-center justify-between gap-2"
                    >
                      <span className="text-sm font-medium text-[#101c24] truncate">{route.fromName} → {route.toName}</span>
                      <span className="nk-mono text-[10px] text-[#14202b]/45 shrink-0">{route.distance} km</span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}

            {/* State directories */}
            <div className="pt-6 border-t border-[rgba(16,28,36,0.12)]">
              <span className="nk-eyebrow mb-3">Browse by state</span>
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
                {states.map((st) => (
                  <Link
                    key={st.slug}
                    href={`/${st.slug}`}
                    className="nk-ticket p-4 flex items-center justify-between hover:border-[#9f1239] transition-colors"
                  >
                    <div>
                      <p className="nk-display text-lg text-[#101c24]">{st.name}</p>
                      <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/45">{st.cities.length} cities</p>
                    </div>
                    <ArrowRight size={15} className="text-[#9f1239]" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 lg:sticky lg:top-28 self-start space-y-4">
            <BookingForm compact />
          </aside>
        </div>
      </section>

      <section className="bg-white border-t border-[rgba(16,28,36,0.08)]">
        <div className="max-w-7xl mx-auto px-4">
          <FAQSection faqs={routeDirectoryFaqs} title="Intercity routes — frequently asked questions" />
        </div>
      </section>
    </>
  );
}
