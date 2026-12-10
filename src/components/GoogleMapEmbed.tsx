'use client';

import { useRef, useState, useEffect } from 'react';
import { MapPin, Star, ArrowUpRight } from 'lucide-react';
import { BUSINESS } from '@/lib/data';

interface GoogleMapEmbedProps {
  fromCity?: string;
  toCity?: string;
  fromLat?: number;
  fromLng?: number;
  toLat?: number;
  toLng?: number;
  cityName?: string;
  cityLat?: number;
  cityLng?: number;
  title?: string;
  subtitle?: string;
}

export default function GoogleMapEmbed({
  fromCity,
  toCity,
  fromLat,
  fromLng,
  toLat,
  toLng,
  cityName,
  cityLat,
  cityLng,
  title,
  subtitle,
}: GoogleMapEmbedProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoaded(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  let mapSrc = '';
  let mapTitle = '';

  if (fromCity && toCity && fromLat && fromLng && toLat && toLng) {
    mapSrc = `https://maps.google.com/maps?width=100%25&height=100%25&hl=en&saddr=${encodeURIComponent(fromCity + ', India')}&daddr=${encodeURIComponent(toCity + ', India')}&t=&ie=UTF8&iwloc=B&output=embed`;
    mapTitle = `${fromCity} to ${toCity} Driving Route`;
  } else if (cityName && cityLat && cityLng) {
    mapSrc = `https://maps.google.com/maps?width=100%25&height=100%25&hl=en&q=${encodeURIComponent(cityName + ', India')}&t=&z=12&ie=UTF8&iwloc=B&output=embed`;
    mapTitle = `${cityName} Map — Taxi Coverage Area`;
  } else {
    mapSrc = `https://maps.google.com/maps?width=100%25&height=100%25&hl=en&q=Kolkata+Cab+Service,+Park+Street,+Kolkata,+West+Bengal,+India&t=&z=12&ie=UTF8&iwloc=B&output=embed`;
    mapTitle = 'NK Cab & Taxi — Office Location';
  }

  const displayTitle = title || (fromCity && toCity ? `${fromCity} to ${toCity} — Route Map` : cityName ? `Cab Service in ${cityName} — Coverage Map` : 'Our Coverage Area');
  const displaySubtitle = subtitle || (fromCity && toCity ? `See the driving route between ${fromCity} and ${toCity}. Our veteran drivers pick the smoothest roads for an easy ride.` : cityName ? `We offer taxi pickup and drop-off in every part of ${cityName}. Explore our service footprint.` : 'NK Cab & Taxi serves 80+ cities in West Bengal, Jharkhand, Odisha, Bihar and Uttar Pradesh.');

  return (
    <section ref={sectionRef} className="google-map-section py-12 lg:py-16 bg-[#f4efe6] border-t border-[rgba(16,28,36,0.12)] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-6 flex flex-col md:flex-row md:items-end md:justify-between gap-3">
          <div>
            <span className="nk-eyebrow mb-2">Locations &amp; Routes</span>
            <h2 className="nk-display text-2xl md:text-3xl text-[#101c24]">{displayTitle}</h2>
          </div>
          <p className="text-[#14202b]/60 text-sm max-w-md md:text-right">{displaySubtitle}</p>
        </div>

        {/* Map plate */}
        <div className="relative">
          {/* corner ticks */}
          <span className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-[#9f1239] z-10" />
          <span className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-[#9f1239] z-10" />
          <span className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-[#9f1239] z-10" />
          <span className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-[#9f1239] z-10" />

          <div className="relative w-full h-[320px] sm:h-[400px] md:h-[460px] rounded-lg overflow-hidden border border-[rgba(16,28,36,0.2)] bg-white shadow-[5px_5px_0_rgba(16,28,36,0.1)]">
            {loaded ? (
              <iframe
                src={mapSrc}
                width="100%"
                height="100%"
                style={{ border: 0, display: 'block' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={mapTitle}
                className="absolute inset-0 w-full h-full border-0 block"
              />
            ) : (
              <div
                className="absolute inset-0 w-full h-full flex flex-col items-center justify-center gap-3 bg-[#ece5d6]"
                aria-label="Map loading placeholder"
              >
                <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-[3px_3px_0_#101c24]">
                  <MapPin size={26} className="text-[#9f1239]" />
                </div>
                <p className="nk-mono text-[#14202b]/60 text-xs uppercase tracking-wider">Map appears as you scroll</p>
                <button
                  type="button"
                  onClick={() => setLoaded(true)}
                  className="px-5 py-2 bg-[#101c24] text-white nk-mono text-xs uppercase tracking-wider rounded hover:bg-[#9f1239] transition-colors"
                >
                  Show map now
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Links */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          {fromCity && toCity && (
            <a
              href={`https://www.google.com/maps/dir/${encodeURIComponent(fromCity + ', India')}/${encodeURIComponent(toCity + ', India')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="nk-mono inline-flex items-center gap-1.5 text-xs text-[#881337] font-semibold hover:underline uppercase tracking-wider"
            >
              <MapPin size={13} />
              {fromCity} → {toCity} directions <ArrowUpRight size={12} />
            </a>
          )}
          {cityName && !fromCity && (
            <a
              href={`https://www.google.com/maps/search/cab+service+${encodeURIComponent(cityName + ', India')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="nk-mono inline-flex items-center gap-1.5 text-xs text-[#881337] font-semibold hover:underline uppercase tracking-wider"
            >
              <MapPin size={13} />
              Open {cityName} in Maps <ArrowUpRight size={12} />
            </a>
          )}
          <a
            href={BUSINESS.gbpReviewLink}
            target="_blank"
            rel="noopener noreferrer"
            className="nk-mono inline-flex items-center gap-2 px-4 py-2 bg-white border border-[rgba(16,28,36,0.2)] rounded text-xs font-bold text-[#14202b] hover:border-[#f59e0b] hover:bg-[#fdf6ea] transition-all uppercase tracking-wider"
          >
            <Star size={14} className="text-[#f59e0b] fill-[#f59e0b]" />
            <span>Rate &amp; review on Google</span>
            <ArrowUpRight size={12} />
          </a>
        </div>
      </div>
    </section>
  );
}