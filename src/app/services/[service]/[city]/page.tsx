import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Breadcrumbs from '@/components/Breadcrumbs';
import BookingForm from '@/components/BookingForm';
import HeroBanner from '@/components/HeroBanner';
import { BUSINESS, getAllCities, getState } from '@/lib/data';
import { generateBreadcrumbSchema, generateCitySubServiceSchema } from '@/lib/seo';

const SERVICES: Record<string, string> = {
  'local-taxi': 'Local Taxi',
  outstation: 'Outstation Cab',
  'one-way': 'One-Way Taxi',
  'round-trip': 'Round Trip Cab',
  'airport-transfer': 'Airport Transfer',
  'wedding-car-rental': 'Wedding Car Rental',
  'corporate-car-rental': 'Corporate Car Rental',
};

export const dynamic = 'force-static';
export const dynamicParams = false;
export const revalidate = false;

function findCity(slug: string) {
  return getAllCities().find(city => city.slug === slug);
}

export function generateStaticParams() {
  return getAllCities().filter(city => city.type === 'hub').flatMap(city => Object.keys(SERVICES).map(service => ({ service, city: city.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ service: string; city: string }> }): Promise<Metadata> {
  const { service, city: citySlug } = await params;
  const city = findCity(citySlug);
  if (!city || !SERVICES[service]) return {};
  return {
    title: `${SERVICES[service]} in ${city.name} | Request a Quote`,
    description: `Book ${SERVICES[service].toLowerCase()} in ${city.name}. Share your requirements and receive a personalised quotation on WhatsApp.`,
    alternates: { canonical: `${BUSINESS.domain}/services/${service}/${citySlug}/` },
    robots: { index: false, follow: true },
  };
}

export default async function ServiceCityPage({ params }: { params: Promise<{ service: string; city: string }> }) {
  const { service, city: citySlug } = await params;
  const city = findCity(citySlug);
  if (!city || !SERVICES[service] || city.type !== 'hub') notFound();
  const state = getState(city.state);
  const serviceName = SERVICES[service];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateCitySubServiceSchema(
              city.name,
              state?.name || city.state,
              city.state,
              city.slug,
              serviceName,
              service,
              `${serviceName} in ${city.name}, ${state?.name || city.state} by ${BUSINESS.name} — 24/7 verified chauffeurs and pre-confirmed quotes.`,
            )
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateBreadcrumbSchema([
              { name: 'Home', url: `${BUSINESS.domain}/` },
              { name: serviceName, url: `${BUSINESS.domain}/services/${service}/` },
              { name: city.name, url: `${BUSINESS.domain}/services/${service}/${city.slug}/` },
            ])
          ),
        }}
      />
      <section className="relative text-white py-12 lg:py-16 overflow-hidden">
        <HeroBanner />
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <Breadcrumbs items={[{ name: serviceName, href: `/services/${service}` }, { name: city.name, href: `/services/${service}/${city.slug}` }]} light />
          <span className="nk-eyebrow nk-eyebrow-light mt-4 mb-3">{city.name} · {state?.name || city.state}</span>
          <h1 className="nk-display text-3xl sm:text-4xl lg:text-5xl mt-1">{serviceName} in <span className="italic text-gradient-light">{city.name}</span></h1>
          <p className="text-white/80 mt-3 max-w-2xl text-sm sm:text-base">Tell us your travel requirements and receive a personalised quotation from our team.</p>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-4 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-10 lg:gap-12">
        <div className="min-w-0 space-y-6">
          <div>
            <span className="nk-eyebrow mb-2">Overview</span>
            <h2 className="nk-display text-2xl md:text-3xl text-[#101c24]">Reliable {serviceName.toLowerCase()} in {city.name}</h2>
          </div>
          <div className="nk-rule" />
          <p className="text-[#14202b]/75 leading-relaxed text-sm sm:text-base">{BUSINESS.name} serves {city.name}, {state?.name || city.state} with comfortable vehicles and verified drivers. Submit your trip details and our team will contact you on WhatsApp.</p>
          <div className="nk-ticket p-6 bg-[#fbf8f1]" style={{ borderTop: '3px solid #9f1239' }}>
            <span className="nk-eyebrow mb-2">Transparent Pricing</span>
            <h3 className="nk-display text-xl text-[#101c24] mb-2">Custom quotation model</h3>
            <p className="text-[#14202b]/70 text-sm leading-relaxed">Every request is reviewed manually. No online fare calculation or public surge multiplier is used.</p>
          </div>
        </div>
        <aside className="min-w-0 lg:sticky lg:top-24 self-start">
          <BookingForm defaultFrom={city.name} />
        </aside>
      </section>
    </>
  );
}
