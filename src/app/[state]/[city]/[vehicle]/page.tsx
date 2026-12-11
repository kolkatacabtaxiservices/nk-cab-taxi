import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowLeft, CheckCircle, Luggage, Users, Snowflake, Phone, ArrowRight } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import BookingForm from '@/components/BookingForm';
import HeroBanner from '@/components/HeroBanner';
import { BUSINESS, getCity, getState, getVehicle } from '@/lib/data';
import { fitTitle, generateBreadcrumbSchema, generateVehicleRentalSchema } from '@/lib/seo';

const HUB_CITY_VEHICLE_PARAMS = [
  { state: 'west-bengal', city: 'kolkata' },
  { state: 'jharkhand', city: 'ranchi' },
  { state: 'odisha', city: 'bhubaneswar' },
  { state: 'jharkhand', city: 'jamshedpur' },
  { state: 'bihar', city: 'patna' },
];
const VEHICLES = ['sedan', 'suv', 'tempo', 'luxury'];

export const dynamic = 'force-static';
export const dynamicParams = false;
export const revalidate = false;

export function generateStaticParams() {
  return HUB_CITY_VEHICLE_PARAMS.flatMap(location => VEHICLES.map(vehicle => ({ ...location, vehicle })));
}

export async function generateMetadata({ params }: { params: Promise<{ state: string; city: string; vehicle: string }> }): Promise<Metadata> {
  const { state: stateSlug, city: citySlug, vehicle: vehicleSlug } = await params;
  const city = getCity(stateSlug, citySlug);
  const vehicle = getVehicle(vehicleSlug);
  if (!city || !vehicle) return {};
  return {
    title: fitTitle([
      `${vehicle.name} Taxi in ${city.name} | ${BUSINESS.name}`,
      `${vehicle.name} Cab in ${city.name} | ${BUSINESS.name}`,
      `${vehicle.name} Taxi in ${city.name}`,
    ]),
    description: `Book a ${vehicle.name} in ${city.name}. Share your date, route and passenger details for a personalised quotation.`,
    alternates: { canonical: `${BUSINESS.domain}/${stateSlug}/${citySlug}/${vehicleSlug}/` },
    robots: { index: false, follow: true },
  };
}

export default async function CityVehiclePage({ params }: { params: Promise<{ state: string; city: string; vehicle: string }> }) {
  const { state: stateSlug, city: citySlug, vehicle: vehicleSlug } = await params;
  const city = getCity(stateSlug, citySlug);
  const state = getState(stateSlug);
  const vehicle = getVehicle(vehicleSlug);
  if (!city || !state || !vehicle) notFound();

  const facts = [
    { icon: <Users size={16} />, label: 'Seats', value: `${vehicle.capacity} passengers` },
    { icon: <Luggage size={16} />, label: 'Luggage', value: vehicle.luggage },
    { icon: <Snowflake size={16} />, label: 'Comfort', value: vehicle.ac ? 'Air-conditioned' : 'Standard' },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateVehicleRentalSchema(vehicle.name, vehicle.models, city.name, state.name, vehicle.capacity, `${BUSINESS.domain}${vehicle.image}`)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateBreadcrumbSchema([
              { name: 'Home', url: `${BUSINESS.domain}/` },
              { name: state.name, url: `${BUSINESS.domain}/${state.slug}/` },
              { name: city.name, url: `${BUSINESS.domain}/${state.slug}/${city.slug}/` },
              { name: vehicle.name, url: `${BUSINESS.domain}/${state.slug}/${city.slug}/${vehicleSlug}/` },
            ])
          ),
        }}
      />
      {/* Hero */}
      <section className="relative text-white py-12 lg:py-16 overflow-hidden">
        <HeroBanner />
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <Breadcrumbs
            items={[
              { name: state.name, href: `/${state.slug}` },
              { name: city.name, href: `/${state.slug}/${city.slug}` },
              { name: vehicle.name, href: `/${state.slug}/${city.slug}/${vehicleSlug}` },
            ]}
            light
          />
          <span className="nk-eyebrow nk-eyebrow-light mt-4 mb-3">Vehicle option</span>
          <h1 className="nk-display text-4xl md:text-5xl lg:text-6xl mb-4 max-w-3xl">
            {vehicle.name} <span className="italic text-gradient-light">taxi</span> in {city.name}
          </h1>
          <p className="text-white/70 max-w-2xl mb-6">
            Choose your preferred vehicle and request a personalised quotation for local or outstation travel.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#booking-form"
              className="nk-mono inline-flex items-center gap-2 px-6 py-3 btn-primary text-xs sm:text-sm uppercase tracking-wider"
            >
              Book {vehicle.name} in {city.name} <ArrowRight size={15} />
            </a>
            <a
              href={`tel:${BUSINESS.phone}`}
              className="nk-mono inline-flex items-center gap-2 px-5 py-3 bg-white/10 hover:bg-white/20 text-white border border-white/25 rounded-lg text-xs sm:text-sm uppercase tracking-wider transition-colors"
            >
              <Phone size={15} /> {BUSINESS.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="max-w-7xl mx-auto px-4 py-12 lg:py-16 grid lg:grid-cols-[1fr_420px] gap-10 lg:gap-12">
        <div className="min-w-0">
          <span className="nk-eyebrow mb-3">The vehicle</span>
          <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-4">
            {vehicle.name} for local and outstation travel
          </h2>
          <div className="nk-rule mb-5" />

          <div className="grid sm:grid-cols-3 gap-4 mb-6">
            {facts.map((f, i) => (
              <div key={i} className="nk-ticket p-4" style={{ borderTop: '3px solid #9f1239' }}>
                <span className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/40 flex items-center gap-1.5">
                  {f.icon} {f.label}
                </span>
                <p className="nk-display text-lg text-[#101c24] mt-1">{f.value}</p>
              </div>
            ))}
          </div>

          <p className="text-[#14202b]/75 leading-relaxed mb-3">{vehicle.description}</p>
          <p className="text-[#14202b]/75 leading-relaxed mb-8">
            The {vehicle.name} is available across {city.name} for airport runs, city travel, one-way drops and
            round trips. Models on offer include {vehicle.models.join(', ')}. Fuel and driver are included, and tolls
            are confirmed in your quotation before you book.
          </p>

          {vehicle.features && vehicle.features.length > 0 && (
            <div className="mb-8">
              <h3 className="nk-display text-xl text-[#101c24] mb-3">What you get</h3>
              <ul className="grid sm:grid-cols-2 gap-2">
                {vehicle.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-[#14202b]/70">
                    <CheckCircle size={15} className="text-[#1f8a54] shrink-0" /> {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="nk-ticket p-6 mb-8" style={{ borderTop: '3px solid #f59e0b' }}>
            <span className="nk-eyebrow mb-2">How pricing works</span>
            <h3 className="nk-display text-xl text-[#101c24] mb-2">A quotation, not a calculation</h3>
            <p className="text-[#14202b]/70 text-sm leading-relaxed">
              Every request is reviewed by our team. We do not display automatic fares on this page — instead, we
              prepare a personalised quotation for your date, route and passenger count, and confirm it before you book.
            </p>
          </div>

          <Link
            href={`/${state.slug}/${city.slug}/`}
            className="nk-mono inline-flex items-center gap-2 px-5 py-3 btn-dark text-[11px] uppercase tracking-wider"
          >
            <ArrowLeft size={14} /> Back to {city.name} taxi service
          </Link>
        </div>

        <aside className="min-w-0 lg:sticky lg:top-24 self-start space-y-4">
          <BookingForm defaultFrom={city.name} defaultVehicle={vehicleSlug} />
          <a
            href={`tel:${BUSINESS.phone}`}
            className="nk-mono flex items-center justify-center gap-2 px-4 py-3 btn-dark text-[11px] uppercase tracking-wider"
          >
            <Phone size={14} /> Call {BUSINESS.phoneDisplay} <ArrowRight size={13} />
          </a>
        </aside>
      </section>
    </>
  );
}