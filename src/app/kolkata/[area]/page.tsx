import type { Metadata } from 'next';
import Link from 'next/link';
import React from 'react';
import { notFound } from 'next/navigation';
import { Phone, Car, Star, MapPin, Plane, Train, Building2, Hospital, CheckCircle, ArrowRight } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import HeroBanner from '@/components/HeroBanner';
import BookingForm from '@/components/BookingForm';
import FAQSection from '@/components/FAQSection';
import QuickAnswerBox from '@/components/QuickAnswerBox';
import areas from '@/data/kolkata-areas.json';
import { BUSINESS } from '@/lib/data';
import { fitTitle, generateBreadcrumbSchema, generateFaqSchema, generateKolkataAreaSchema, generateSpeakableSchema, INDEXABLE_ROBOTS } from '@/lib/seo';

type Area = (typeof areas)[number];
export const dynamic = 'force-static';
export const dynamicParams = false;
export const revalidate = false;

export function generateStaticParams() {
  return areas.map(area => ({ area: area.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ area: string }> }): Promise<Metadata> {
  const { area: areaSlug } = await params;
  const area = areas.find(item => item.slug === areaSlug);
  if (!area) return {};
  const landmarkHint = area.landmarks?.[0] ? ` near ${area.landmarks[0]}` : '';
  return {
    title: fitTitle([
      `Cab Service in ${area.shortName}, Kolkata | ${BUSINESS.name}`,
      `Cab in ${area.shortName}, Kolkata | ${BUSINESS.name}`,
      `${area.shortName} Cab Service, Kolkata`,
    ]),
    description: `Book 24/7 cab in ${area.shortName}, Kolkata (${area.airportDistance} from CCU Airport${landmarkHint}). Local hourly packages, airport & outstation cabs. Call ${BUSINESS.phone}.`,
    alternates: { canonical: `${BUSINESS.domain}/kolkata/${area.slug}/` },
    robots: INDEXABLE_ROBOTS,
  };
}

function Chip({ icon, children }: { icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#f4efe6] border border-[rgba(16,28,36,0.12)] rounded-full nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/70">
      {icon}{children}
    </span>
  );
}

export default async function KolkataAreaPage({ params }: { params: Promise<{ area: string }> }) {
  const { area: areaSlug } = await params;
  const area: Area | undefined = areas.find(item => item.slug === areaSlug);
  if (!area) notFound();

  const areaFaqs = [
    { question: `How far is ${area.shortName} from Kolkata Airport (CCU)?`, answer: `${area.shortName} (${area.name}) is located ${area.airportDistance} from Netaji Subhas Chandra Bose International Airport (CCU), with 24/7 flight-tracked pickups and drops.` },
    { question: `What cab services are available in ${area.shortName}?`, answer: `In ${area.shortName}, you can book 4hr/40km, 8hr/80km, 10hr/100km, and 12hr/120km local hourly packages, CCU airport transfers, Howrah/Sealdah station pickups, corporate commutes, and one-way outstation drops.` },
    { question: `Which landmarks and metro stations do drivers cover in ${area.shortName}?`, answer: `Drivers pick up across all residential lanes and landmarks in ${area.shortName}${area.landmarks?.length ? ` including ${area.landmarks.slice(0, 4).join(', ')}` : ''}${area.stations?.length ? ` as well as ${area.stations.slice(0, 3).join(', ')}` : ''}.` },
    { question: `How fast can I book a taxi in ${area.shortName}?`, answer: `Call or WhatsApp ${BUSINESS.phone} with your exact pickup spot in ${area.shortName}; driver name, mobile number, and vehicle number are confirmed in under two minutes.` },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFaqSchema(areaFaqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateKolkataAreaSchema(area)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSpeakableSchema(`/kolkata/${area.slug}/`, `Cab Service in ${area.shortName}, Kolkata`)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema([
        { name: 'Home', url: `${BUSINESS.domain}/` },
        { name: 'Kolkata', url: `${BUSINESS.domain}/kolkata/` },
        { name: area.shortName, url: `${BUSINESS.domain}/kolkata/${area.slug}/` },
      ])) }} />

      {/* Hero */}
      <section className="relative text-white py-12 lg:py-16 overflow-hidden">
        <HeroBanner hideDots />
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <Breadcrumbs items={[{ name: 'Kolkata', href: '/kolkata' }, { name: area.shortName, href: `/kolkata/${area.slug}` }]} light />
          <span className="nk-eyebrow nk-eyebrow-light mt-4 mb-3">Local area</span>
          <h1 className="nk-display text-4xl md:text-5xl lg:text-6xl mb-4">
            Cab service in <span className="italic text-gradient-light">{area.shortName}</span>
          </h1>
          <p className="text-white/70 max-w-2xl mb-6">{area.description}</p>
          <div className="flex flex-wrap gap-3 nk-mono text-[10px] uppercase tracking-wider">
            <span className="flex items-center gap-1.5 border border-white/20 bg-white/5 px-3 py-1.5 rounded"><Plane size={13} /> Airport {area.airportDistance}</span>
            <span className="flex items-center gap-1.5 border border-white/20 bg-white/5 px-3 py-1.5 rounded"><Car size={13} /> AC fleet</span>
            <span className="flex items-center gap-1.5 border border-[#f59e0b]/40 bg-[#f59e0b]/15 px-3 py-1.5 rounded text-[#fcd34d]"><Star size={13} /> Quote on WhatsApp</span>
          </div>
          <div className="flex flex-wrap gap-3 mt-6">
            <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center gap-2 px-6 py-3.5 btn-primary text-sm uppercase tracking-wider">
              <Phone size={16} /> {BUSINESS.phoneDisplay}
            </a>
            <a href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(`Hello! I'd like a cab in ${area.shortName}, Kolkata.`)}`} target="_blank" rel="noopener noreferrer" className="nk-mono inline-flex items-center gap-2 px-6 py-3.5 bg-[#1f8a54] hover:bg-[#177045] text-white font-bold rounded-lg text-sm uppercase tracking-wider">
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Main */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-[1fr_380px] gap-10 lg:gap-14">
            <div className="min-w-0 space-y-10">
              <div>
                <div className="mb-8">
                  <QuickAnswerBox
                    asSubheading
                    voiceQuery={`Say: "Book a cab near ${area.shortName} Kolkata"`}
                    question={`How far is ${area.shortName} from Kolkata Airport (CCU) and how do I book a cab here?`}
                    answer={`${area.shortName} (${area.name}) sits ${area.airportDistance} from Netaji Subhas Chandra Bose International Airport (CCU). Call or WhatsApp ${BUSINESS.phone} for 24/7 local hourly hire (4hr/40km to 12hr/120km), CCU airport transfers, or one-way outstation cabs with confirmed driver details in minutes.`}
                  />
                </div>
                <span className="nk-eyebrow mb-3">Overview</span>
                <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-4">Travel around {area.shortName}</h2>
                <div className="nk-rule mb-5" />
                <p className="text-[#14202b]/75 leading-relaxed mb-4">
                  We provide airport transfers, city travel, one-way and outstation cab services from {area.name}. Every
                  request is reviewed by our team and confirmed on WhatsApp with a personalised quotation — no public
                  rates or automatic estimates.
                </p>
                <div className="nk-ticket p-5">
                  <span className="nk-mono text-[10px] uppercase tracking-wider text-[#881337] font-bold">How to book</span>
                  <ul className="mt-3 space-y-2">
                    {[
                      'Share your pickup point, destination and travel date on WhatsApp or by phone',
                      'We confirm the right vehicle for your group and luggage',
                      'A clear quotation lands with tolls, parking and driver details',
                      'The car arrives at your door with a screened chauffeur',
                    ].map((t, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-[#14202b]/75">
                        <CheckCircle size={15} className="text-[#1f8a54] shrink-0 mt-0.5" /> {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Landmarks */}
              {area.landmarks?.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <MapPin size={16} className="text-[#9f1239]" />
                    <h3 className="nk-display text-xl text-[#101c24]">Landmarks and pickup spots</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {area.landmarks.map((l) => <Chip key={l}>{l}</Chip>)}
                  </div>
                </div>
              )}

              {/* IT parks */}
              {area.itParks?.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Building2 size={16} className="text-[#9f1239]" />
                    <h3 className="nk-display text-xl text-[#101c24]">IT parks and offices served</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {area.itParks.map((p) => <Chip key={p}>{p}</Chip>)}
                  </div>
                </div>
              )}

              {/* Hospitals */}
              {area.hospitals?.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Hospital size={16} className="text-[#9f1239]" />
                    <h3 className="nk-display text-xl text-[#101c24]">Hospital runs</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {area.hospitals.map((h) => <Chip key={h}>{h}</Chip>)}
                  </div>
                </div>
              )}

              {/* Stations */}
              {area.stations?.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Train size={16} className="text-[#9f1239]" />
                    <h3 className="nk-display text-xl text-[#101c24]">Metro and rail links</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {area.stations.map((s) => <Chip key={s}>{s}</Chip>)}
                  </div>
                </div>
              )}

              {/* Popular routes */}
              {area.popularRoutes?.length > 0 && (
                <div>
                  <span className="nk-eyebrow mb-3">Popular trips</span>
                  <h3 className="nk-display text-xl text-[#101c24] mb-4">Where people go from {area.shortName}</h3>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {area.popularRoutes.map((r) => (
                      <div key={r} className="nk-ticket flex items-center gap-2.5 p-4">
                        <span className="nk-mono shrink-0 w-8 h-8 bg-[#101c24] text-white rounded grid place-items-center"><ArrowRight size={14} /></span>
                        <p className="nk-mono font-semibold text-[#101c24] text-sm truncate">{area.shortName} → {r}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <aside className="lg:sticky lg:top-28 self-start space-y-4">
              <BookingForm defaultFrom={area.shortName} compact />
              <div className="nk-ticket p-4 text-center">
                <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/45 mb-1">Cab support in {area.shortName}</p>
                <a href={`tel:${BUSINESS.phone}`} className="nk-display text-xl text-[#101c24] hover:text-[#881337] transition-colors">{BUSINESS.phoneDisplay}</a>
              </div>
              <a href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(`Hello! I'd like a cab in ${area.shortName}, Kolkata.`)}`} target="_blank" rel="noopener noreferrer" className="nk-mono block w-full p-4 bg-[#1f8a54] hover:bg-[#177045] text-white text-center rounded-lg font-bold text-xs uppercase tracking-wider transition-colors">
                Reserve via WhatsApp
              </a>
              <div className="nk-ticket p-4 space-y-2">
                <p className="nk-mono text-[10px] uppercase tracking-wider text-[#881337] font-bold">Explore Kolkata hub pages</p>
                <Link href="/west-bengal/kolkata/local" className="flex items-center justify-between text-xs text-[#101c24] hover:text-[#881337] py-1">
                  Kolkata 4hr / 8hr / 10hr Local Packages <ArrowRight size={13} />
                </Link>
                <Link href="/west-bengal/kolkata/airport-transfer" className="flex items-center justify-between text-xs text-[#101c24] hover:text-[#881337] py-1">
                  Netaji Subhas Airport (CCU) Transfers <ArrowRight size={13} />
                </Link>
                <Link href="/kolkata" className="flex items-center justify-between text-xs text-[#101c24] hover:text-[#881337] py-1">
                  All 12 Kolkata Pickup Zones <ArrowRight size={13} />
                </Link>
                <Link href="/routes" className="flex items-center justify-between text-xs text-[#101c24] hover:text-[#881337] py-1">
                  East India Outstation Routes <ArrowRight size={13} />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related searches */}
      {area.keywords?.length > 0 && (
        <section className="py-8 bg-[#f4efe6] border-t border-[rgba(16,28,36,0.08)]">
          <div className="max-w-7xl mx-auto px-4">
            <h3 className="nk-mono text-[11px] uppercase tracking-wider text-[#14202b]/40 mb-3">Related searches</h3>
            <div className="flex flex-wrap gap-2">
              {area.keywords.map((kw) => (
                <a key={kw} href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(`Hello! Cab enquiry: ${kw}`)}`} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 bg-white border border-[rgba(16,28,36,0.12)] rounded-full text-xs text-[#14202b]/60 hover:border-[#9f1239] hover:text-[#881337] transition-colors">{kw}</a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="py-6 bg-white border-t border-[rgba(16,28,36,0.08)]">
        <div className="max-w-7xl mx-auto px-4">
          <FAQSection faqs={areaFaqs} title={`Cab service in ${area.shortName} — common questions`} />
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 lg:py-20 bg-[#0b1216]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="nk-eyebrow nk-eyebrow-light mb-4">Reserve today</span>
          <h2 className="nk-display text-3xl md:text-4xl text-white mb-3">Cab in {area.shortName}</h2>
          <p className="text-white/50 mb-8">Airport runs · city travel · outstation · any hour</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center justify-center gap-2 px-7 py-4 btn-primary text-sm uppercase tracking-wider">
              <Phone size={18} /> {BUSINESS.phoneDisplay}
            </a>
            <a href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(`Hello! I'd like a cab in ${area.shortName}, Kolkata.`)}`} target="_blank" rel="noopener noreferrer" className="nk-mono inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#1f8a54] hover:bg-[#177045] text-white font-bold rounded-lg text-sm uppercase tracking-wider transition-colors">
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}