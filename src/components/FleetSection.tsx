import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Users, Luggage, Snowflake } from 'lucide-react';
import FleetPrefillLink from '@/components/FleetPrefillLink';
import { getVehicles } from '@/lib/data';
import { isHubRoute } from '@/lib/routeData';

interface FleetSectionProps {
  fromName?: string;
  toName?: string;
  routeSlug?: string;
  cityName?: string;
  citySlug?: string;    // e.g. 'kolkata'
  stateSlug?: string;   // e.g. 'west-bengal'
  distance?: number;
}

const HUB_CITY_SLUGS = new Set(['kolkata', 'ranchi', 'bhubaneswar', 'jamshedpur', 'patna']);

const RAIL: Record<string, string> = {
  sedan: '#9f1239',
  suv: '#f59e0b',
  tempo: '#15803d',
  luxury: '#14312c',
  wedding: '#b23a6b',
};

export default function FleetSection({
  fromName, toName, routeSlug,
  cityName, citySlug, stateSlug,
  distance,
}: FleetSectionProps) {
  const vehicles = getVehicles().filter(v => v.id !== 'wedding');
  const isRoute = !!fromName && !!toName && !!routeSlug;
  const context = isRoute ? `${fromName} to ${toName}` : cityName ? `in ${cityName}` : 'in Kolkata';

  return (
    <section className="py-12 lg:py-16 bg-[#f4efe6]" id="fleet">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-10 max-w-2xl">
          <span className="nk-eyebrow mb-3">Our Fleet</span>
          <h2 className="nk-display text-2xl md:text-4xl text-[#101c24]">
            {isRoute
              ? <>Select your car — <span className="text-gradient">{fromName} to {toName}</span></>
              : <>Our fleet — vehicles ready <span className="text-gradient">{context}</span></>}
          </h2>
          <p className="text-[#14202b]/75 text-sm mt-3">
            {isRoute
              ? `Air-conditioned, GPS-monitored cars for your ${distance} km trip. Pick the one that fits your group and luggage.`
              : `Clean, air-conditioned cars ready around the clock ${context}. Sedan, SUV, Innova Crysta and Tempo Traveller.`}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {vehicles.map((vehicle) => {
            const isHubOriginRoute = isRoute && !!routeSlug && isHubRoute(routeSlug);
            const isHubCity = !isRoute && !!citySlug && !!stateSlug && HUB_CITY_SLUGS.has(citySlug);

            const linkHref = isHubOriginRoute
              ? `/routes/${routeSlug}/${vehicle.id}`
              : isRoute
                ? `/routes/${routeSlug}#booking-form`
                : isHubCity
                  ? `/${stateSlug}/${citySlug}/${vehicle.id}`
                  : '#booking-form';

            const btnLabel = (isHubOriginRoute || isHubCity) ? 'See Options' : 'Reserve Now';

            return (
              <FleetPrefillLink
                key={vehicle.id}
                href={linkHref}
                vehicleId={vehicle.id}
                contextLabel={context}
                className="nk-ticket group flex flex-col overflow-hidden hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_rgba(16,28,36,0.12)] transition-all"
                style={{ borderTop: `3px solid ${RAIL[vehicle.id] || '#9f1239'}` }}
              >
                <div className="relative h-40 bg-gradient-to-br from-[#f7f1e6] to-[#ece5d6] flex items-center justify-between px-4">
                  <Image
                    src={vehicle.image}
                    alt={`${vehicle.name} - ${vehicle.models.slice(0, 2).join(', ')} ${isRoute ? `for ${fromName} to ${toName}` : context}`}
                    fill
                    className="object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="nk-display text-lg text-[#101c24] group-hover:text-[#881337] transition-colors">
                      {vehicle.name}
                    </h3>
                    <span className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/75">
                      {vehicle.capacity} pax
                    </span>
                  </div>
                  <p className="nk-mono text-[10px] text-[#14202b]/75 mt-1 mb-3 uppercase tracking-wider">
                    {vehicle.models.slice(0, 2).join(' · ')}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-4 mt-auto">
                    <span className="nk-mono inline-flex items-center gap-1 px-2 py-1 bg-[#f4efe6] border border-[rgba(16,28,36,0.14)] rounded text-[10px] uppercase tracking-wider text-[#14202b]/75"><Users size={11} className="text-[#9f1239]" /> {vehicle.capacity}</span>
                    <span className="nk-mono inline-flex items-center gap-1 px-2 py-1 bg-[#f4efe6] border border-[rgba(16,28,36,0.14)] rounded text-[10px] uppercase tracking-wider text-[#14202b]/75"><Luggage size={11} className="text-[#9f1239]" /> {vehicle.luggage}</span>
                    <span className="nk-mono inline-flex items-center gap-1 px-2 py-1 bg-[#14312c]/10 border border-[#14312c]/20 rounded text-[10px] uppercase tracking-wider text-[#14312c]"><Snowflake size={11} /> AC</span>
                  </div>
                  <span className="nk-mono inline-flex items-center justify-between text-[11px] uppercase tracking-wider font-bold text-[#881337] pt-3 border-t border-dashed border-[rgba(16,28,36,0.18)]">
                    {btnLabel}
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </FleetPrefillLink>
            );
          })}
        </div>

        {!isRoute && (
          <div className="text-center mt-8">
            <Link href="/fleet" className="inline-flex items-center gap-2 px-6 py-3 btn-dark text-sm">
              Browse the full fleet <ArrowRight size={15} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}