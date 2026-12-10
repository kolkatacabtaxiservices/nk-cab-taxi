import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CheckCircle, Luggage, Users, Snowflake, Phone, ArrowRight } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import BookingForm from '@/components/BookingForm';
import HeroBanner from '@/components/HeroBanner';
import { BUSINESS, getVehicle, getVehicleSlugs, getCity, getState } from '@/lib/data';
import { getRoute } from '@/lib/routeData';
import { getAllHubOriginRouteSlugs } from '@/lib/routeDataStatic';
import { generateRoutePageContent } from '@/lib/routeContent';
import { generateBreadcrumbSchema, generateEnhancedRouteSchema } from '@/lib/seo';

export const dynamic = 'force-static';
export const dynamicParams = false;
export const revalidate = false;

export function generateStaticParams() {
  return getAllHubOriginRouteSlugs().flatMap(route => getVehicleSlugs().map(vehicle => ({ route, vehicle })));
}

export async function generateMetadata({ params }: { params: Promise<{ route: string; vehicle: string }> }): Promise<Metadata> {
  const { route: routeSlug, vehicle: vehicleSlug } = await params;
  const route = await getRoute(routeSlug);
  const vehicle = getVehicle(vehicleSlug);
  if (!route || !vehicle) return {};
  return {
    title: `${vehicle.name} from ${route.fromName} to ${route.toName} | Request a Quote`,
    description: `Book a ${vehicle.name} from ${route.fromName} to ${route.toName}. Share your trip details for a personalised quotation.`,
    alternates: { canonical: `${BUSINESS.domain}/routes/${route.slug}/${vehicleSlug}/` },
    robots: { index: false, follow: true },
  };
}

export default async function VehicleRoutePage({ params }: { params: Promise<{ route: string; vehicle: string }> }) {
  const { route: routeSlug, vehicle: vehicleSlug } = await params;
  const route = await getRoute(routeSlug);
  const vehicle = getVehicle(vehicleSlug);
  if (!route || !vehicle) notFound();

  const fromCity = getCity(route.fromState, route.from);
  const toCity = getCity(route.toState, route.to);
  const fromState = getState(route.fromState);
  const toState = getState(route.toState);
  const content = generateRoutePageContent({
    route,
    fromCity,
    toCity,
    fromStateName: fromState?.name,
    toStateName: toState?.name,
  });

  const facts = [
    { icon: <Users size={16} />, label: 'Seats', value: `${vehicle.capacity} passengers` },
    { icon: <Luggage size={16} />, label: 'Luggage', value: vehicle.luggage },
    { icon: <Snowflake size={16} />, label: 'Comfort', value: vehicle.ac ? 'Air-conditioned' : 'Standard' },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateEnhancedRouteSchema(route.fromName, route.toName, route.distance, route.duration, route.slug, `${BUSINESS.domain}/routes/${route.slug}/${vehicleSlug}/`, route.via)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateBreadcrumbSchema([
              { name: 'Home', url: `${BUSINESS.domain}/` },
              { name: `${route.fromName} to ${route.toName}`, url: `${BUSINESS.domain}/routes/${route.slug}/` },
              { name: vehicle.name, url: `${BUSINESS.domain}/routes/${route.slug}/${vehicleSlug}/` },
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
              { name: `${route.fromName} to ${route.toName}`, href: `/routes/${route.slug}` },
              { name: vehicle.name, href: `/routes/${route.slug}/${vehicleSlug}` },
            ]}
            light
          />
          <span className="nk-eyebrow nk-eyebrow-light mt-4 mb-3">Vehicle option</span>
          <h1 className="nk-display text-4xl md:text-5xl lg:text-6xl mb-4 max-w-3xl">
            {vehicle.name} <span className="italic text-gradient-light">cab</span> from {route.fromName} to {route.toName}
          </h1>
          <p className="text-white/70 max-w-2xl mb-6">
            Choose your vehicle, share your travel details and receive a personalised quotation on WhatsApp.
          </p>
          <div className="flex items-center gap-3 max-w-md nk-mono text-xs uppercase tracking-wider">
            <span className="flex items-center gap-1.5 text-[#fcd34d]">
              <span className="w-2 h-2 rounded-full bg-[#9f1239]" /> {route.fromName}
            </span>
            <span className="flex-1 h-px bg-white/20 relative">
              <span className="absolute right-0 -top-[3px] w-1.5 h-1.5 rounded-full bg-[#f59e0b]" />
            </span>
            <span className="flex items-center gap-1.5 text-[#fcd34d]">
              {route.toName} <span className="w-2 h-2 rounded-full bg-[#f59e0b]" />
            </span>
          </div>
          <div className="flex flex-wrap gap-3 mt-7">
            <a
              href="#booking-form"
              className="nk-mono inline-flex items-center gap-2 px-6 py-3 btn-primary text-xs sm:text-sm uppercase tracking-wider"
            >
              Book {vehicle.name} Now <ArrowRight size={15} />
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
          {/* Vehicle overview */}
          <div className="mb-8">
            <span className="nk-eyebrow mb-3">The vehicle</span>
            <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-4">
              {vehicle.name} for your {route.fromName}–{route.toName} journey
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
            <p className="text-[#14202b]/75 leading-relaxed">
              The {vehicle.name} is available for the {route.fromName} to {route.toName} route ({route.distance} km,
              about {route.duration}) with an experienced, police-verified driver. Models on offer include{' '}
              {vehicle.models.join(', ')}. Fuel and driver are included, and tolls are confirmed in your quotation
              before you book.
            </p>
          </div>

          {/* Models */}
          <div className="mb-8">
            <h3 className="nk-display text-xl text-[#101c24] mb-3">Available models</h3>
            <div className="flex flex-wrap gap-2">
              {vehicle.models.map((m) => (
                <span key={m} className="px-4 py-2 bg-[#f4efe6] border border-[rgba(16,28,36,0.12)] rounded-full text-sm text-[#14202b]/75">
                  {m}
                </span>
              ))}
            </div>
          </div>

          {/* Features */}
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

          {/* Why book */}
          <div className="nk-ticket p-6 mb-8" style={{ borderTop: '3px solid #f59e0b' }}>
            <span className="nk-eyebrow mb-2">Why book with us</span>
            <h3 className="nk-display text-xl text-[#101c24] mb-3">Reasons to choose NK Cab &amp; Taxi</h3>
            <div className="space-y-3">
              {content.whyBook.map((paragraph, i) => (
                <p key={i} className="text-[#14202b]/70 text-sm leading-relaxed">{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Inclusions */}
          <div className="mb-8">
            <h3 className="nk-display text-xl text-[#101c24] mb-3">Included in your quotation</h3>
            <ul className="space-y-2">
              {content.inclusions.included.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-[#14202b]/70 text-sm leading-relaxed">
                  <CheckCircle size={15} className="text-[#1f8a54] shrink-0 mt-0.5" /> {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Back to route */}
          <Link
            href={`/routes/${route.slug}`}
            className="nk-mono inline-flex items-center gap-2 px-5 py-3 btn-dark text-[11px] uppercase tracking-wider"
          >
            <ArrowLeft size={14} /> View the full {route.fromName}–{route.toName} route guide
          </Link>
        </div>

        {/* Booking */}
        <aside className="min-w-0 lg:sticky lg:top-24 self-start space-y-4">
          <BookingForm defaultFrom={route.fromName} defaultTo={route.toName} defaultVehicle={vehicleSlug} />
          <a
            href={`tel:${BUSINESS.phone}`}
            className="nk-mono flex items-center justify-center gap-2 px-4 py-3 btn-dark text-[11px] uppercase tracking-wider"
          >
            <Phone size={14} /> Call {BUSINESS.phoneDisplay} <ArrowRight size={13} />
          </a>
        </aside>
      </section>

      {/* CTA */}
      <section className="bg-[#0b1216] py-14 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="nk-eyebrow nk-eyebrow-light mb-4">Reserve today</span>
          <h2 className="nk-display text-3xl md:text-4xl text-white mb-4">
            {vehicle.name} from {route.fromName} — <span className="italic text-gradient-light">book in minutes</span>
          </h2>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center justify-center gap-2 px-7 py-4 btn-primary text-sm uppercase tracking-wider">
              <Phone size={18} /> {BUSINESS.phoneDisplay}
            </a>
            <a
              href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(`Hi! I need a ${vehicle.name} from ${route.fromName} to ${route.toName}.`)}`}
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