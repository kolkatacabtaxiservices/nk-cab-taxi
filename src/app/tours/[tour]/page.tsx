import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CheckCircle, XCircle, MapPin, Clock, Route, Phone, ArrowRight, CalendarDays } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import BookingForm from '@/components/BookingForm';
import FAQSection from '@/components/FAQSection';
import HeroBanner from '@/components/HeroBanner';
import QuickAnswerBox from '@/components/QuickAnswerBox';
import AioKeyTakeaways from '@/components/AioKeyTakeaways';
import { BUSINESS, getTour, getTours, getTourSlugs } from '@/lib/data';
import { generateBreadcrumbSchema, generateFaqSchema, generateTourSchema, generateSpeakableSchema, formatMetaDescription, fitTitle, HERO_BANNER_IMAGES } from '@/lib/seo';

export const dynamic = 'force-static';
export const dynamicParams = false;
export const revalidate = false;
export function generateStaticParams() { return getTourSlugs().map(tour => ({ tour })); }

export async function generateMetadata({ params }: { params: Promise<{ tour: string }> }): Promise<Metadata> {
  const tour = getTour((await params).tour);
  if (!tour) return {};
  const description = formatMetaDescription(
    `Book ${tour.name} (${tour.duration}, ${tour.distance} km) by AC cab with experienced chauffeur. Flexible ${tour.days}-day sightseeing itinerary. Call ${BUSINESS.phone}.`
  );
  const canonicalUrl = `${BUSINESS.domain}/tours/${tour.slug}/`;
  return {
    title: fitTitle([
      `${tour.name} | ${tour.duration} | NK Cab`,
      `${tour.name} Cab Tour | NK Cab`,
      `${tour.name} | NK Cab`,
    ]),
    description,
    openGraph: {
      title: `${tour.name} (${tour.duration}) | ${BUSINESS.name}`,
      description,
      type: 'website',
      siteName: BUSINESS.name,
      url: canonicalUrl,
      locale: 'en_IN',
      images: [{ url: HERO_BANNER_IMAGES.default.url, width: HERO_BANNER_IMAGES.default.width, height: HERO_BANNER_IMAGES.default.height, alt: `${tour.name} — ${BUSINESS.name}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${tour.name} | ${tour.duration}`,
      description,
      images: [HERO_BANNER_IMAGES.default.url],
    },
    alternates: { canonical: canonicalUrl },
    other: { thumbnail: HERO_BANNER_IMAGES.default.url },
  };
}

export default async function TourDetailPage({ params }: { params: Promise<{ tour: string }> }) {
  const tour = getTour((await params).tour);
  if (!tour) notFound();
  const allTours = getTours();
  const currentIdx = allTours.findIndex((t) => t.slug === tour.slug);
  const relatedTours = Array.from({ length: Math.min(4, Math.max(0, allTours.length - 1)) }, (_, offset) =>
    allTours[(currentIdx + offset + 1) % allTours.length],
  );

  const facts = [
    { icon: <Clock size={16} />, label: 'Duration', value: tour.duration },
    { icon: <Route size={16} />, label: 'Distance', value: `${tour.distance} km` },
    { icon: <MapPin size={16} />, label: 'Destination', value: tour.destination },
    { icon: <CalendarDays size={16} />, label: 'Category', value: tour.category },
  ];

  const tourFaqs = [
    { question: `How many days and km does the ${tour.name} take by cab?`, answer: `The ${tour.name} covers ${tour.destination} over ${tour.duration} (around ${tour.distance} km total travel) departing from ${tour.fromCity} with private AC car and driver.` },
    { question: `Which cars are best for the ${tour.name}?`, answer: 'Sedans suit 2–4 passengers with moderate luggage, Ertiga SUV or Innova Crysta fit 5–7 family members on highway/hill circuits, and 12–17 seater Tempo Travellers serve larger groups.' },
    { question: `Can I customise stops or pickup time on the ${tour.name}?`, answer: `Yes. Departures from home, airport, or railway station are flexible and day-by-day sightseeing halts can be tailored when requesting your quotation on ${BUSINESS.phone}.` },
    { question: `What is included and excluded in the tour cab quote?`, answer: 'Quotes include the private AC vehicle, fuel, and chauffeur allowance; highway tolls, parking fees, entry tickets, and monument charges are billed transparently at actuals.' },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFaqSchema(tourFaqs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateBreadcrumbSchema([
              { name: 'Home', url: `${BUSINESS.domain}/` },
              { name: 'Tours', url: `${BUSINESS.domain}/tours/` },
              { name: tour.name, url: `${BUSINESS.domain}/tours/${tour.slug}/` },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSpeakableSchema(`/tours/${tour.slug}/`, `${tour.name} (${tour.duration})`)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateTourSchema(tour.name, tour.destination, tour.duration, tour.slug, tour.fromCity)) }}
      />
      {/* Hero */}
      <section className="relative text-white py-12 lg:py-16 overflow-hidden">
        <HeroBanner />
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <Breadcrumbs
            items={[
              { name: 'Tours', href: '/tours' },
              { name: tour.name, href: `/tours/${tour.slug}` },
            ]}
            light
          />
          <span className="nk-eyebrow nk-eyebrow-light mt-4 mb-3">{tour.category} tour</span>
          <h1 className="nk-display text-4xl md:text-5xl lg:text-6xl mb-4 max-w-3xl">
            {tour.name.split(' ').slice(0, -1).join(' ')}{' '}
            <span className="italic text-gradient-light">{tour.name.split(' ').slice(-1)}</span>
          </h1>
          <p className="text-white/70 max-w-2xl mb-6">
            {tour.duration} from {tour.fromCity} · {tour.days}-day itinerary · personalised quotation
          </p>
          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl">
            {facts.map((f, i) => (
              <div key={i} className="border border-white/12 bg-white/[0.04] rounded-lg px-3 py-2.5">
                <dt className="flex items-center gap-1.5 nk-mono text-[10px] uppercase tracking-wider text-white/45">
                  {f.icon} {f.label}
                </dt>
                <dd className="text-white text-sm font-semibold mt-1">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Body */}
      <section className="max-w-7xl mx-auto px-4 py-12 lg:py-16 grid lg:grid-cols-[1fr_420px] gap-10 lg:gap-12">
        <div className="min-w-0">
          <div className="mb-8">
            <QuickAnswerBox
              voiceQuery={`Say: "Plan a ${tour.name} cab package"`}
              question={`How many days and km does the ${tour.name} take by cab?`}
              answer={`The ${tour.name} covers ${tour.destination} across ${tour.duration} (${tour.distance} km) departing from ${tour.fromCity} in an AC Sedan, Ertiga, Innova Crysta, or Tempo Traveller with experienced tour chauffeurs. Call ${BUSINESS.phone} for a custom itinerary quote.`}
              facts={[
                { label: 'Duration', value: tour.duration },
                { label: 'Distance', value: `${tour.distance} km` },
                { label: 'Origin', value: tour.fromCity },
                { label: 'Category', value: tour.category },
              ]}
            />
          </div>

          <AioKeyTakeaways
            title={`Recommended setup for ${tour.name}`}
            items={[
              { label: 'Recommended cab', value: `${tour.distance >= 450 || tour.category.toLowerCase().includes('hill') ? 'Innova Crysta or Ertiga SUV for long-distance/mountain comfort (Sedan available for 2–4 pax)' : 'AC Sedan for 2–4 travelers, Ertiga/Innova Crysta for 5–7 family members, Tempo Traveller for 12+ guests'}.` },
              { label: 'Dedicated driver', value: `Same chauffeur stays across all ${tour.days} days from ${tour.fromCity} through ${tour.destination} sightseeing.` },
              { label: 'Transparent billing', value: 'Vehicle, fuel, and driver stay quoted upfront; tolls, parking, and state permits itemized separately.' },
            ]}
          />

          {/* Overview */}
          <div className="mb-8">
            <span className="nk-eyebrow mb-3">Overview</span>
            <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-4">
              Plan your {tour.destination} journey
            </h2>
            <div className="nk-rule mb-4" />
            <p className="text-[#14202b]/75 leading-relaxed">{tour.description}</p>
          </div>

          {/* Highlights */}
          {tour.highlights.length > 0 && (
            <div className="mb-8">
              <h3 className="nk-display text-xl text-[#101c24] mb-3">Tour highlights</h3>
              <ul className="grid sm:grid-cols-2 gap-2">
                {tour.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-[#14202b]/70">
                    <CheckCircle size={15} className="text-[#1f8a54] shrink-0 mt-0.5" /> {h}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Itinerary */}
          {tour.itinerary.length > 0 && (
            <div className="mb-8">
              <h3 className="nk-display text-xl text-[#101c24] mb-4">Day-by-day itinerary</h3>
              <ol className="relative border-l border-[rgba(16,28,36,0.16)] ml-2 space-y-6">
                {tour.itinerary.map((day) => (
                  <li key={day.day} className="relative pl-8">
                    <span className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-[#9f1239] border-2 border-white grid place-items-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-white" />
                    </span>
                    <span className="nk-mono text-[10px] uppercase tracking-wider text-[#881337] font-bold">
                      Day {day.day}
                    </span>
                    <h4 className="nk-display text-lg text-[#101c24] mt-0.5 mb-1">{day.title}</h4>
                    <p className="text-[#14202b]/70 text-sm leading-relaxed">{day.details}</p>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Inclusions */}
          <div className="grid sm:grid-cols-2 gap-6 mb-8">
            <div className="nk-ticket p-5">
              <span className="nk-eyebrow mb-3">Included</span>
              <ul className="space-y-2">
                {tour.included.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-[#14202b]/75 text-sm leading-relaxed">
                    <CheckCircle size={15} className="text-[#1f8a54] shrink-0 mt-0.5" /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="nk-ticket p-5">
              <span className="nk-eyebrow mb-3">Not included</span>
              <ul className="space-y-2">
                {tour.excluded.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-[#14202b]/65 text-sm leading-relaxed">
                    <XCircle size={15} className="text-[#14202b]/30 shrink-0 mt-0.5" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <Link
            href="/tours"
            className="nk-mono inline-flex items-center gap-2 px-5 py-3 btn-dark text-[11px] uppercase tracking-wider"
          >
            <ArrowLeft size={14} /> Back to all tours
          </Link>
        </div>

        {/* Booking */}
        <aside className="min-w-0 lg:sticky lg:top-24 self-start space-y-4">
          <BookingForm defaultFrom={tour.fromCity} defaultTo={tour.destination} />
          <a
            href={`tel:${BUSINESS.phone}`}
            className="nk-mono flex items-center justify-center gap-2 px-4 py-3 btn-dark text-[11px] uppercase tracking-wider"
          >
            <Phone size={14} /> Call {BUSINESS.phoneDisplay} <ArrowRight size={13} />
          </a>
        </aside>
      </section>

      {/* Related tours */}
      {relatedTours.length > 0 && (
        <section className="py-12 bg-white border-t border-[rgba(16,28,36,0.08)]">
          <div className="max-w-7xl mx-auto px-4">
            <span className="nk-eyebrow mb-2">More Itineraries</span>
            <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-6">Explore Other East India Cab Tours</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {relatedTours.map((item) => (
                <Link key={item.slug} href={`/tours/${item.slug}`} className="nk-ticket p-4 hover:-translate-y-0.5 transition-all group">
                  <p className="nk-mono text-[10px] uppercase tracking-wider text-[#881337] mb-1">{item.duration}</p>
                  <p className="nk-display text-base text-[#101c24] group-hover:text-[#881337] transition-colors">{item.name}</p>
                  <p className="text-xs text-[#14202b]/60 mt-1">{item.destination} · {item.distance} km</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="bg-[#f4efe6] border-t border-[rgba(16,28,36,0.08)]">
        <div className="max-w-7xl mx-auto px-4">
          <FAQSection faqs={tourFaqs} title={`${tour.name} — frequently asked questions`} />
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0b1216] py-14 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="nk-eyebrow nk-eyebrow-light mb-4">Plan this tour</span>
          <h2 className="nk-display text-3xl md:text-4xl text-white mb-4">
            {tour.name} — <span className="italic text-gradient-light">book in minutes</span>
          </h2>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center justify-center gap-2 px-7 py-4 btn-primary text-sm uppercase tracking-wider">
              <Phone size={18} /> {BUSINESS.phoneDisplay}
            </a>
            <a
              href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(`Hi! I'm interested in the ${tour.name} tour.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="nk-mono inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#1f8a54] hover:bg-[#177045] text-white font-bold rounded-lg text-sm uppercase tracking-wider transition-colors"
            >
              WhatsApp us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}