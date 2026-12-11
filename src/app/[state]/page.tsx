import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, MapPin, Phone } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import HeroBanner from '@/components/HeroBanner';
import QuickAnswerBox from '@/components/QuickAnswerBox';
import AioKeyTakeaways from '@/components/AioKeyTakeaways';
import QuestionAnswersBlock from '@/components/QuestionAnswersBlock';
import BookingForm from '@/components/BookingForm';
import FAQSection from '@/components/FAQSection';
import { getState, getAllStateSlugs, formatDuration, BUSINESS, type Route } from '@/lib/data';
import { getRoutesFrom, getPopularLocalRoutes } from '@/lib/routeData';
import { filterIndexableRoutes, getRouteCanonicalHref } from '@/lib/routeDataStatic';
import { isCityServiceIndexable } from '@/lib/seoIndexation';
import { generateStateMetadata, generateFaqSchema, generateBreadcrumbSchema, generateStateEntitySchema, generateSpeakableSchema, generateOperationsDatasetSchema } from '@/lib/seo';

// Only pre-built state pages served; unknown state slugs → 404 (no on-demand ISR)
export const dynamicParams = false;
// Force fully static SSG — zero ISR Reads/Writes on Vercel
export const dynamic = 'force-static';
export const revalidate = false;

export async function generateStaticParams() {
  return getAllStateSlugs().map(slug => ({ state: slug }));
}


export async function generateMetadata({ params }: { params: Promise<{ state: string }> }): Promise<Metadata> {
  const { state: stateSlug } = await params;
  const state = getState(stateSlug);
  if (!state) return {};
  const baseMetadata = generateStateMetadata(state.name);
  return {
    ...baseMetadata,
    // keywords meta tag removed — Google ignores it (ignored since 2009), signals spam
  };
}

export default async function StatePage({ params }: { params: Promise<{ state: string }> }) {
  const { state: stateSlug } = await params;
  const state = getState(stateSlug);
  if (!state) notFound();

  const REDIRECTED_CITY_SLUGS = new Set(['salt-lake-kolkata', 'new-town-kolkata']);
  const visibleCities = state.cities.filter(c => !REDIRECTED_CITY_SLUGS.has(c.slug));
  const hubCity = visibleCities.find(c => c.type === 'hub') || visibleCities[0];
  const hubRoutes = filterIndexableRoutes(await getRoutesFrom(hubCity.slug)).slice(0, 12);
  const touristCities = visibleCities.filter(c => c.tourist);

  // Gather local routes for all cities in this state to show popular intra-state routes
  const intraStateRoutes: Route[] = [];
  const seenSlugs = new Set<string>();
  for (const city of visibleCities) {
    const localRoutes = filterIndexableRoutes(await getPopularLocalRoutes(city.slug, 6));
    for (const r of localRoutes) {
      if (!seenSlugs.has(r.slug) && r.toState === state.slug) {
        intraStateRoutes.push(r);
        seenSlugs.add(r.slug);
      }
    }
  }

  // Fix #8 — Soft 404 prevention: For states with sparse intra-state routes (e.g. Bihar/UP),
  // supplement with cross-state routes from Kolkata to state cities — gives Google real, crawlable content.
  let crossStateRoutes: Route[] = [];
  if (intraStateRoutes.length < 4) {
    const kolkataRoutes = filterIndexableRoutes(await getRoutesFrom('kolkata'));
    crossStateRoutes = kolkataRoutes
      .filter(r => r.toState === stateSlug && !seenSlugs.has(r.slug))
      .slice(0, 8);
  }

  const localRoutesSample = [...intraStateRoutes, ...crossStateRoutes].slice(0, 12);

  // Build a Set of all known route slugs from already-fetched data.
  // Used in the Popular Searches section to determine if a city→hub route exists
  // WITHOUT calling the async getRoute() function (which would return a Promise when
  // used synchronously — always truthy, causing broken links for non-existent routes).
  const knownRouteSlugs = new Set<string>([
    ...hubRoutes.map(r => r.slug),
    ...intraStateRoutes.map(r => r.slug),
    ...crossStateRoutes.map(r => r.slug),
  ]);

  // State-specific unique FAQ content — prevents identical template FAQs across all state pages
  const stateFaqMap: Record<string, Array<{ question: string; answer: string }>> = {
    'west-bengal': [
      { question: 'What is the fastest cab route from Kolkata to Darjeeling?', answer: `The fastest route from Kolkata to Darjeeling is NH12 via Siliguri (596 km, 12–14 hrs). ${BUSINESS.name} recommends Innova Crysta for this route due to 74 hairpin bends on the hill section. Sedan available for 2–3 passengers. Call ${BUSINESS.phone} for departure timing advice — early morning start (4–5 AM) beats both Kolkata traffic and hill-road afternoon fog.` },
      { question: 'Does NK Cab & Taxi cover the Sundarbans area in West Bengal?', answer: `Yes. We provide cab service to Godkhali ghat (Sundarbans entry point), approximately 110–130 km from Kolkata. The driver parks and waits during your 2-day boat safari. Call ${BUSINESS.phone} — we also help coordinate boat booking contacts through our network.` },
      { question: 'What is the cab fare from Kolkata to Digha in West Bengal?', answer: `Kolkata to Digha (185 km, NH116B): Sedan, SUV and weekend package options are available. No surge during Durga Puja weekends. Share your travel details on WhatsApp for a personalised quotation or call ${BUSINESS.phone} for weekend availability.` },
      { question: 'Do you operate outstation cabs from Siliguri in West Bengal?', answer: `Yes. From Siliguri we provide cabs to Darjeeling (90 km), Gangtok (120 km), Kalimpong (70 km) and Dooars (100 km). We also do Siliguri–Kolkata outstation. Call ${BUSINESS.phone}.` },
      { question: 'Are there cab services from smaller cities in West Bengal like Durgapur and Asansol?', answer: `Yes. ${BUSINESS.name} provides cab services from Durgapur and Asansol to Kolkata, Ranchi, Bhubaneswar, and all major destinations. Durgapur to Kolkata is approx 170 km and Asansol to Kolkata approx 200 km. Get a quote on WhatsApp or call ${BUSINESS.phone} for city-specific availability.` },
    ],
    'jharkhand': [
      { question: 'Which Jharkhand cities does NK Cab & Taxi operate in?', answer: `${BUSINESS.name} operates in all major Jharkhand cities: Ranchi (hub), Jamshedpur, Dhanbad, Bokaro, Deoghar, Hazaribagh, Giridih, Ramgarh, and Latehar. Our Ranchi and Jamshedpur driver networks ensure 15–20 minute pickup times in both cities. Call ${BUSINESS.phone} for booking from any Jharkhand city.` },
      { question: 'Is there a cab service from Ranchi airport to Jamshedpur?', answer: `Yes — this is one of our most-booked Jharkhand routes. Ranchi airport (IXR, Birsa Munda International) to Jamshedpur is approximately 145 km (2.5–3 hours via NH33). Sedan, SUV and Innova are available. We monitor flight arrivals for airport pickup. Call ${BUSINESS.phone} to book.` },
      { question: 'Do you operate cab service to Deoghar Baidyanath Dham from Ranchi?', answer: `Yes. Ranchi to Deoghar is approximately 170 km (3.5 hours). Sedan and Innova are available. During Shravan month (July–August), when Kanwar pilgrims throng Deoghar, we maintain fixed rates — no surge pricing during the pilgrimage season. Advance booking strongly recommended for Shravan. Call ${BUSINESS.phone}.` },
      { question: 'What is the cab fare from Ranchi to Kolkata?', answer: `Ranchi to Kolkata is approximately 400 km via NH39 (7–8 hours). Sedan, SUV, Innova Crysta and Tempo Traveller are available. Best departure: 5 AM from Ranchi to reach Kolkata by early afternoon. Get a quote on WhatsApp or call ${BUSINESS.phone} for current availability.` },
      { question: 'Do you provide corporate cab service in Jharkhand for SAIL, TATA, and other companies?', answer: `Yes. ${BUSINESS.name} provides corporate fleet services in Jharkhand for Tata Steel, SAIL Bokaro, HPCL, and other major employers. GST invoice with CGST/SGST breakdown for ITC claims. Monthly contracts available. Employee transport from Jamshedpur, Bokaro, and Ranchi plants. Call ${BUSINESS.phone} for a corporate quote.` },
    ],
    'odisha': [
      { question: 'Does NK Cab & Taxi provide cab service for Jagannath Temple visits in Puri?', answer: `Yes. We regularly provide Kolkata to Puri cab (500 km, ~9.5 hours) and local sightseeing from Puri including Jagannath Temple area, Konark Sun Temple (35 km), and Chilika Lake (50 km). Important: Jagannath Temple permits Hindus only inside the complex; we brief passengers and suggest Raghunandan Library viewpoint for non-Hindu visitors. Call ${BUSINESS.phone}.` },
      { question: 'What cab service does NK Cab & Taxi provide in Bhubaneswar?', answer: `In Bhubaneswar, we provide: airport transfer at BBI (Biju Patnaik International Airport), local city taxi, outstation to Puri (60 km), Konark (65 km), Cuttack (30 km), Berhampur (165 km), and Kolkata (500 km). Get a quote on WhatsApp or call ${BUSINESS.phone}.` },
      { question: 'Can I book a cab from Kolkata to Konark Sun Temple?', answer: `Yes. Kolkata to Konark is approximately 540 km (10 hours). We recommend a 2-night package: Day 1 Kolkata to Puri, Day 2 Puri to Konark (35 km) + local sightseeing, Day 3 return. A 3-day Sedan package with driver accommodation is available. Call ${BUSINESS.phone} for the full Odisha circuit itinerary.` },
      { question: 'Do you serve tribal and rural Odisha areas like Koraput, Baripada, and Rourkela?', answer: `We serve Rourkela (280 km from Bhubaneswar, via NH55), Baripada (Mayurbhanj district, 240 km from Kolkata), and Jeypore/Koraput on request. Remote tribal area trips require advance booking (48 hours minimum) and may need a local guide for the last section. Call ${BUSINESS.phone} to check availability for specific tribal circuit destinations.` },
      { question: 'Is there a pilgrimage cab circuit covering Puri, Konark, and Chilika from Kolkata?', answer: `Yes — our 3-day Odisha pilgrimage circuit is popular: Day 1 Kolkata to Puri (Jagannath darshan), Day 2 Puri to Konark (Sun Temple) + Chilika Lake (dolphin boat), Day 3 return to Kolkata. Sedan and Innova 3-day packages are available. All tolls and driver accommodation included. Call ${BUSINESS.phone}.` },
    ],
    'bihar': [
      { question: 'Does NK Cab & Taxi provide cab service from Kolkata to Bodh Gaya?', answer: `Yes. Kolkata to Bodh Gaya is approximately 450 km (7–8 hours via NH19/Asansol/Dhanbad). Sedan one-way is available. A round trip 3-day package (Kolkata to Bodh Gaya → Gaya → Rajgir → Nalanda → return) is available by Sedan. This is a popular Buddhist pilgrimage circuit we operate frequently. Call ${BUSINESS.phone}.` },
      { question: 'What is the cab fare from Patna to Varanasi?', answer: `Patna to Varanasi is approximately 250 km (4–5 hours via NH19). Sedan and Innova are available. We can continue to Prayagraj (another 120 km) for the full Uttar Pradesh pilgrimage circuit. Get a quote on WhatsApp or call ${BUSINESS.phone} for Bihar–UP multi-city quotes.` },
      { question: 'Do you cover Gaya airport cab service in Bihar?', answer: `Yes. Gaya International Airport (GAY) serves Buddhist pilgrims from Japan, Thailand, and Sri Lanka. We provide airport transfer from GAY to Bodh Gaya (17 km) and multi-day pilgrimage packages from Gaya Airport covering Bodh Gaya, Rajgir, Nalanda, and Vaishali. Call ${BUSINESS.phone} for pilgrim group packages.` },
      { question: 'Is there cab service from Kolkata to Rajgir and Nalanda in Bihar?', answer: `Yes. Kolkata to Rajgir is approximately 450 km (8 hours). We offer 2-day packages covering Rajgir (Vishwa Shanti Stupa, hot springs, Gridhrakuta hill) and Nalanda (ancient university ruins). A Sedan 2-day package is available. Get a quote on WhatsApp or call ${BUSINESS.phone} for availability.` },
      { question: 'Can NK Cab & Taxi provide multiple cabs for large groups visiting Chhath Puja ghats?', answer: `Yes. During Chhath Puja (October–November), we manage group transport to Bihar's Ganga ghats and local Chhath celebration venues. Multi-vehicle coordination for corporate groups, family gatherings, and pilgrimage parties. Book at least 2 weeks before Chhath for guaranteed availability. Call ${BUSINESS.phone}.` },
    ],
    'uttar-pradesh': [
      { question: 'Does NK Cab & Taxi cover Kashi Vishwanath temple area in Varanasi?', answer: `Yes. We provide cab service in Varanasi including the Kashi Vishwanath temple circuit, Assi Ghat, Dasaswamedh Ghat, and Sarnath (10 km). Our Varanasi drivers know the narrow lanes of the old city and the best drop points near the ghats. We also provide Ganga Aarti viewpoint drops. Call ${BUSINESS.phone}.` },
      { question: 'Can I book a cab from Kolkata to Varanasi?', answer: `Yes. Kolkata to Varanasi is approximately 680 km (11–12 hours via NH19). Sedan and Innova are available. We recommend overnight travel (depart 9 PM, arrive 8–9 AM) or a 2-day trip (Kolkata → Varanasi Day 1, sightseeing Day 2, return Day 3). Call ${BUSINESS.phone} for Varanasi tour packages.` },
      { question: 'Does NK Cab & Taxi provide Prayagraj (Allahabad) cab service?', answer: `Yes. We operate from Prayagraj for local sightseeing (Triveni Sangam, Anand Bhavan, Khusro Bagh) and outstation routes to Varanasi (120 km), Lucknow (200 km), and Kolkata (700 km). During Maha Kumbh, advance booking is essential — contact ${BUSINESS.phone} at least 30 days prior for Prayagraj during Kumbh period.` },
      { question: 'What is the cab fare from Ranchi to Varanasi?', answer: `Ranchi to Varanasi is approximately 380 km (7 hours via NH39 through Garhwa and Sonbhadra). Sedan and Innova Crysta are available. This is a popular Jharkhand-to-UP pilgrimage corridor. Get a quote on WhatsApp or call ${BUSINESS.phone} for current availability.` },
      { question: 'Is there Ayodhya Ram Mandir cab service from Kolkata?', answer: `Yes. Kolkata to Ayodhya is approximately 900 km (14–15 hours). We recommend a 3-night package: Night travel Kolkata → Ayodhya (arrive morning), Day 1 Ram Mandir darshan + Hanuman Garhi + Sarayu ghat Aarti, Day 2 Faizabad + return journey. A Sedan 3-day package is available. Call ${BUSINESS.phone} for Ayodhya tour details.` },
    ],
  };

  const faqs = stateFaqMap[stateSlug] || [
    { question: `What cab services are available in ${state.name}?`, answer: `${BUSINESS.name} offers local taxi, outstation cab, one-way taxi, round trip, airport transfer, wedding car rental, and corporate car rental services across all major cities in ${state.name} including ${state.cities.slice(0, 5).map(c => c.name).join(', ')}.` },
    { question: `How can I book a cab in ${state.name}?`, answer: `You can book a cab anywhere in ${state.name} by calling ${BUSINESS.phone}, sending a WhatsApp message, or filling out the booking form on our website. We provide instant confirmation.` },
    { question: `What is the most affordable cab option in ${state.name}?`, answer: `Our Sedan category (Swift Dzire, Honda Amaze) is the smallest and most economical vehicle we run. For local rides we offer flexible hourly packages. Share your travel details on WhatsApp or call ${BUSINESS.phone} for a personalised quotation.` },
    { question: `Do you provide one-way cab service in ${state.name}?`, answer: `Yes! We provide one-way cab service between all cities in ${state.name}. You only pay for the one-way journey — no return fare charges.` },
    { question: `Which cities in ${state.name} do you cover?`, answer: `We cover ${state.cities.length} cities in ${state.name}: ${state.cities.map(c => c.name).join(', ')}. Our hub city is ${hubCity.name}.` },
  ];

  const breadcrumbs = [{ name: state.name, href: `/${state.slug}` }];

  return (
    <>
      {/* Geo Meta Tags — target hub city of this state */}
      <meta name="geo.region" content={
        stateSlug === 'west-bengal' ? 'IN-WB' :
        stateSlug === 'jharkhand' ? 'IN-JH' :
        stateSlug === 'odisha' ? 'IN-OR' :
        stateSlug === 'bihar' ? 'IN-BR' :
        stateSlug === 'uttar-pradesh' ? 'IN-UP' : 'IN-WB'
      } />
      <meta name="geo.placename" content={hubCity.name} />
      <meta name="geo.position" content={`${hubCity.lat};${hubCity.lng}`} />
      <meta name="ICBM" content={`${hubCity.lat}, ${hubCity.lng}`} />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateStateEntitySchema(state.name, state.slug, visibleCities)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSpeakableSchema(`/${state.slug}/`, `Cab Service in ${state.name}`)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateOperationsDatasetSchema()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFaqSchema(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema([{ name: 'Home', url: `${BUSINESS.domain}/` }, { name: state.name, url: `${BUSINESS.domain}/${state.slug}/` }])) }} />

      {/* Hero */}
      <section className="relative text-white py-14 lg:py-20 overflow-hidden">
        <HeroBanner hideDots />
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <Breadcrumbs items={breadcrumbs} light />
          <span className="nk-eyebrow nk-eyebrow-light mt-4 mb-3">Outstation &amp; local</span>
          <h1 className="nk-display text-4xl md:text-5xl lg:text-6xl mb-4 max-w-3xl">
            Cab service in <span className="italic text-gradient-light">{state.name}</span>
          </h1>
          <p className="voice-summary text-white/70 text-lg max-w-2xl mb-6">{state.description}</p>
          <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center gap-2 px-6 py-3.5 btn-primary text-sm uppercase tracking-wider">
            <Phone size={16} /> {BUSINESS.phoneDisplay}
          </a>
        </div>
      </section>

      {/* Cities Grid */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-10">
            <QuickAnswerBox
              voiceQuery={`Say: "Book a cab in ${state.name}"`}
              question={`Which cities and cab services are covered across ${state.name}?`}
              answer={`${BUSINESS.name} covers ${state.cities.length} cities across ${state.name} centered around ${hubCity.name}, providing 24/7 one-way drops (zero return fare), multi-day round trips, airport pickups, and hourly local taxis in Sedan, Ertiga SUV, Innova Crysta, and Tempo Traveller.`}
              facts={[
                { label: 'Covered Cities', value: `${state.cities.length} Cities` },
                { label: 'Primary Hub', value: hubCity.name },
                { label: 'Trip Options', value: 'One-Way · Return · Local' },
                { label: 'Surge Pricing', value: 'Zero' },
              ]}
            />
          </div>
          <AioKeyTakeaways
            title={`${state.name} cab & corridor highlights`}
            items={[
              { label: 'Active hubs & network', value: `${state.cities.length} covered destinations centered on ${hubCity.name}, plus daily inter-state links.` },
              { label: 'Vehicle lineup', value: 'AC Sedan (4 pax), Ertiga SUV (6 pax), Innova Crysta (7 pax) & Tempo Traveller (12–17 pax).' },
              { label: 'Billing rules', value: 'One-way directional quotes with zero return fee; tolls, parking & state border taxes itemized at actuals.' },
            ]}
          />
          <span className="nk-eyebrow mb-3">Coverage</span>
          <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-2">
            {state.cities.length} cities across <span className="text-gradient">{state.name}</span>
          </h2>
          <p className="text-[#14202b]/60 text-sm mb-8">Every major city and town in the state — one-way and round-trip available.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {visibleCities.map((city) => (
              <Link key={city.slug} href={`/${state.slug}/${city.slug}`} className="nk-ticket group p-5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_rgba(16,28,36,0.12)] transition-all" style={{ borderTop: '3px solid #9f1239' }}>
                <div className="flex items-start gap-3">
                  <span className="w-10 h-10 bg-[#101c24] text-white rounded grid place-items-center shrink-0 group-hover:bg-[#9f1239] transition-colors">
                    <MapPin size={18} />
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <h3 className="nk-display text-lg text-[#101c24] group-hover:text-[#881337] transition-colors">{city.name}</h3>
                      {city.type === 'hub' && <span className="nk-mono text-[9px] uppercase tracking-wider bg-[#9f1239]/10 text-[#881337] px-1.5 py-0.5 rounded">Hub</span>}
                      {city.tourist && <span className="nk-mono text-[9px] uppercase tracking-wider bg-[#1f8a54]/10 text-[#1f8a54] px-1.5 py-0.5 rounded">Tourist</span>}
                    </div>
                    <p className="text-[#14202b]/55 text-xs mt-1.5 line-clamp-2">{city.description}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Routes from Hub */}
      {hubRoutes.length > 0 && (
        <section className="py-14 lg:py-20 bg-[#f4efe6]">
          <div className="max-w-7xl mx-auto px-4">
            <span className="nk-eyebrow mb-3">From the hub</span>
            <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-6">
              Popular routes from <span className="text-gradient">{hubCity.name}</span>
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {hubRoutes.map((route) => (
                <Link key={route.slug} href={getRouteCanonicalHref(route.slug)} className="route-card group p-4">
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="nk-mono shrink-0 w-8 h-8 bg-[#101c24] text-white rounded grid place-items-center group-hover:bg-[#9f1239] transition-colors"><ArrowRight size={14} /></span>
                    <p className="nk-mono font-semibold text-[#101c24] text-sm group-hover:text-[#881337] transition-colors truncate">{route.fromName} → {route.toName}</p>
                  </div>
                  <div className="flex items-center justify-between nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/45 pl-[2.6rem]">
                    <span className="flex items-center gap-1"><MapPin size={10} /> {route.distance} km</span>
                    <span>{formatDuration(route.duration)}</span>
                    <span className="text-[#881337] font-bold">Quote</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Popular Local Routes in State */}
      {localRoutesSample.length > 0 && (
        <section className="py-14 lg:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <span className="nk-eyebrow mb-3">Within the state</span>
            <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-2">
              Popular routes in <span className="text-gradient">{state.name}</span>
            </h2>
            <p className="text-[#14202b]/60 text-sm mb-6">Get a quote on WhatsApp for the most-used routes across {state.name}.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
              {localRoutesSample.map((route) => (
                <Link key={route.slug} href={getRouteCanonicalHref(route.slug)} className="route-card group p-4">
                  <p className="nk-mono font-semibold text-[#101c24] text-sm group-hover:text-[#881337] transition-colors truncate">{route.fromName} → {route.toName}</p>
                  <div className="flex items-center justify-between mt-2 nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/45">
                    <span>{route.distance} km · {formatDuration(route.duration)}</span>
                    <span className="text-[#881337] font-bold">Quote</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Tourist Places */}
      {touristCities.length > 0 && (
        <section className="py-14 lg:py-20 bg-[#f4efe6]">
          <div className="max-w-7xl mx-auto px-4">
            <span className="nk-eyebrow mb-3">See the state</span>
            <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-6">
              Tourist places in <span className="text-gradient">{state.name}</span>
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {touristCities.slice(0, 6).map((city) => (
                <Link key={city.slug} href={`/${state.slug}/${city.slug}`} className="nk-ticket group p-6 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_rgba(16,28,36,0.12)] transition-all">
                  <h3 className="nk-display text-xl text-[#101c24] group-hover:text-[#881337] transition-colors mb-2">{city.name}</h3>
                  <p className="text-[#14202b]/60 text-sm mb-3">{city.description}</p>
                  {city.landmarks && city.landmarks.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {city.landmarks.slice(0, 3).map((l) => (
                        <span key={l} className="px-2.5 py-1 bg-[#f4efe6] border border-[rgba(16,28,36,0.1)] rounded-full text-[11px] text-[#14202b]/60">{l}</span>
                      ))}
                    </div>
                  )}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Booking Form */}
      <section className="py-14 lg:py-20 bg-white border-t border-[rgba(16,28,36,0.1)]">
        <div className="max-w-2xl mx-auto px-4">
          <span className="nk-eyebrow mb-3 justify-center w-full">Reserve</span>
          <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-6 text-center">
            Book a cab in <span className="text-gradient">{state.name}</span>
          </h2>
          <BookingForm />
        </div>
      </section>

      {/* FAQ */}
      <QuestionAnswersBlock
        items={faqs.slice(0, 3)}
        eyebrow={`${state.name} Quick Answers`}
        heading={`Key follow-up answers for planning travel in ${state.name}`}
        bgClass="bg-[#fbf8f1]"
      />

      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <FAQSection faqs={faqs} title={`Common queries — taxi service in ${state.name}`} />
        </div>
      </section>

      {/* Long-form SEO Content */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <article className="max-w-4xl space-y-6" itemScope itemType="https://schema.org/Article">
            <span className="nk-eyebrow mb-3">In depth</span>
            <h2 className="nk-display text-2xl md:text-3xl text-[#101c24]">
              Taxi service in {state.name} — trusted fleet by {BUSINESS.name}
            </h2>
            <div className="nk-rule mb-2" />
            <div className="space-y-4 text-[#14202b]/75 leading-relaxed">
              {stateSlug === 'west-bengal' && (
                <>
                  <p><strong>NK Cab &amp; Taxi</strong> is West Bengal&apos;s most-used outstation cab provider, operating from Kolkata across 35+ cities in the state. Whether you need a cab from Kolkata to Darjeeling&apos;s tea gardens (596 km), to Digha beach (185 km), to Siliguri for North Bengal connections, or to Murshidabad for a heritage tour — our drivers know every route in the state with the road-level detail that GPS apps lack.</p>
                  <p>In West Bengal, our service covers the full spectrum: local taxi in Kolkata, beach destination cabs (Digha, Mandarmani, Tajpur, Bakkhali), hill station routes (Darjeeling, Kalimpong via Siliguri), heritage circuits (Shantiniketan, Bishnupur, Murshidabad), wildlife access (Sundarbans, Jaldapara), and pilgrimages (Gangasagar, Mayapur, Kalighat). All at competitive rates — no surge during Durga Puja or any festival.</p>
                  <p>Our Kolkata cab operates from all areas: Salt Lake, New Town, Howrah, Ballygunge, Dum Dum, Barasat, Gariahat, Jadavpur, Tollygunge, and beyond. CCU Airport transfers are available in Sedan. Fleet includes Swift Dzire, Ertiga, Innova Crysta and Tempo Traveller. Call {BUSINESS.phone} for a quote.</p>
                </>
              )}
              {stateSlug === 'jharkhand' && (
                <>
                  <p><strong>NK Cab &amp; Taxi</strong> operates in Jharkhand from two hubs: Ranchi (state capital, Birsa Munda Airport IXR) and Jamshedpur (Tata Steel city, no commercial airport). These two cities handle the majority of Jharkhand&apos;s corporate travel, pilgrimage movement, and inter-city commutes.</p>
                  <p>From Ranchi, we cover: Jamshedpur (130 km), Dhanbad (150 km), Deoghar (170 km, Baidyanath Dham), Bokaro (100 km), Hazaribagh (95 km), and Kolkata (400 km). For Jamshedpur, we provide Tata Steel employee transport, Ranchi airport connections, and outstation routes to Kolkata, Patna, and Bhubaneswar. All vehicles carry Jharkhand commercial permits. GST invoice available. Call {BUSINESS.phone} for a quote.</p>
                </>
              )}
              {stateSlug === 'odisha' && (
                <>
                  <p><strong>NK Cab &amp; Taxi</strong> serves Odisha primarily through the Kolkata–Bhubaneswar–Puri corridor, one of the busiest pilgrimage and tourism routes in eastern India. Bhubaneswar (BBI Airport) acts as our Odisha hub from which we serve Puri, Konark, Cuttack, Rourkela, Berhampur, and Chilika Lake.</p>
                  <p>The Jagannath Temple pilgrimage circuit from Kolkata is our most popular Odisha package: Kolkata to Puri (500 km, NH16), followed by Konark Sun Temple (35 km from Puri), Chilika Lake dolphin boat (50 km from Puri via Satapada), and Raghurajpur Pattachitra village. A 3-day round-trip Sedan package including driver accommodation is available. Call {BUSINESS.phone} for itinerary and quote.</p>
                </>
              )}
              {stateSlug === 'bihar' && (
                <>
                  <p><strong>NK Cab &amp; Taxi</strong> serves Bihar primarily for the Buddhist pilgrimage circuit (Bodh Gaya, Rajgir, Nalanda, Vaishali) and Hindu pilgrimage routes. Bihar sits at the intersection of multiple historic routes — from Kolkata via Dhanbad (450 km), from Ranchi via Hazaribagh, and from Varanasi via NH19.</p>
                  <p>Our Bihar service focuses on: Kolkata to Bodh Gaya, Gaya Airport (GAY) transfers, the Buddhist circuit covering Nalanda and Rajgir, Chhath Puja group transport in the Gangetic plains, and corporate travel for Patna&apos;s government and banking sector. During peak pilgrimage periods (Chhath, Buddha Purnima), we maintain fixed rates. Book 2+ weeks ahead. Call {BUSINESS.phone} for a quote.</p>
                </>
              )}
              {stateSlug === 'uttar-pradesh' && (
                <>
                  <p><strong>NK Cab &amp; Taxi</strong> serves Uttar Pradesh for the major pilgrimage routes that connect eastern India to Varanasi, Prayagraj, and Ayodhya. Our UP service is primarily accessed from Jharkhand (Ranchi to Varanasi, 380 km), Bihar (Patna to Varanasi, 250 km), and Bengal (Kolkata to Varanasi, 680 km).</p>
                  <p>From Kolkata, our Varanasi package covers: Kashi Vishwanath Temple, Ganga Aarti at Dashashwamedh Ghat, Sarnath (10 km), and optional Prayagraj extension (Triveni Sangam, 120 km). For Maha Kumbh, we coordinate multi-vehicle group bookings to Prayagraj — advance booking essential (30 days minimum). Ayodhya Ram Mandir packages from Kolkata available. Call {BUSINESS.phone}.</p>
                </>
              )}
              {!['west-bengal', 'jharkhand', 'odisha', 'bihar', 'uttar-pradesh'].includes(stateSlug) && (
                <>
                  <p><strong>{BUSINESS.name}</strong> provides trusted cab service across {state.name}. We cover {state.cities.length} cities including {state.cities.slice(0, 5).map(c => c.name).join(', ')} and more. Whether you need a local taxi or outstation cab, call {BUSINESS.phone} for instant booking.</p>
                  <p>Our fleet includes AC Sedans, SUVs, Innova Crysta, and Tempo Travellers at competitive rates. No surge pricing, police-verified drivers.</p>
                </>
              )}
            </div>
          </article>
        </div>
      </section>

      {/* Popular Searches — SEO internal linking */}
      <section className="py-8 bg-[#f4efe6] border-t border-[rgba(16,28,36,0.08)]">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="nk-mono text-[11px] uppercase tracking-wider text-[#14202b]/40 mb-3">Popular searches in {state.name}</h3>
          <div className="flex flex-wrap gap-2">
            {visibleCities.slice(0, 12).flatMap(c => {
              const routeSlug = `${c.slug}-to-${hubCity.slug}`;
              // Use pre-built Set instead of async getRoute() called synchronously.
              // getRoute() is async — calling without await returns a Promise (always truthy),
              // causing every city to link to /routes/... even when that route doesn't exist.
              const hasRoute = knownRouteSlugs.has(routeSlug);
              const outstationFallback = isCityServiceIndexable(c, 'outstation')
                ? `/${state.slug}/${c.slug}/outstation`
                : `/${state.slug}/${c.slug}`;
              return [
                { label: `${c.name} cab service`, href: `/${state.slug}/${c.slug}` },
                { label: `taxi in ${c.name}`, href: `/${state.slug}/${c.slug}` },
                {
                  label: `${c.name} to ${hubCity.name} cab`,
                  href: hasRoute ? getRouteCanonicalHref(routeSlug) : outstationFallback,
                },
              ];
            }).map((item, i) => (
              <Link key={i} href={item.href} className="px-3 py-1.5 bg-white border border-[rgba(16,28,36,0.12)] rounded-full text-xs text-[#14202b]/60 hover:border-[#9f1239] hover:text-[#881337] transition-colors">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
