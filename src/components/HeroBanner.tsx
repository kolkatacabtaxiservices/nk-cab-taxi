'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';

const bannerImages = [
  { src: '/herobanner1.webp', alt: 'NK Cab & Taxi Outstation One-Way Drop — No return charges, personalised quotes across East India' },
  { src: '/herobanner2.webp', alt: 'NK Cab & Taxi CCU Airport Transfer — Police-verified driver with name board, 24/7' },
  { src: '/herobanner3.webp', alt: 'NK Cab & Taxi Wedding Car Rental Kolkata — Decorated luxury car with professional chauffeur' },
];

interface HeroBannerProps {
  hideDots?: boolean;
}

export default function HeroBanner({ hideDots }: HeroBannerProps) {
  void hideDots;
  const [current, setCurrent] = useState(0);
  const [mountSecondarySlides, setMountSecondarySlides] = useState(false);

  const goToNext = useCallback(() => {
    setCurrent((prev) => (prev + 1) % bannerImages.length);
  }, []);

  useEffect(() => {
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    // Defer mounting slides 2 & 3 until after initial mobile LCP paint
    const mountTimer = setTimeout(() => {
      setMountSecondarySlides(true);
    }, 1000);

    const interval = setInterval(() => {
      if (typeof document !== 'undefined' && document.hidden) return;
      setMountSecondarySlides(true);
      goToNext();
    }, 2000);
    return () => {
      clearTimeout(mountTimer);
      clearInterval(interval);
    };
  }, [goToNext]);

  return (
    <>
      <div
        role="region"
        aria-label="Hero carousel"
        aria-live="polite"
        aria-atomic="false"
        className="absolute inset-0"
      >
        {bannerImages.map((img, index) => {
          if (index > 0 && !mountSecondarySlides) return null;
          return (
            <div
              key={img.src}
              role="img"
              aria-label={img.alt}
              aria-hidden={index !== current}
              className="absolute inset-0 transition-opacity duration-700 ease-in-out"
              style={{
                opacity: index === current ? 1 : 0,
                willChange: index === current ? 'opacity' : 'auto',
                zIndex: index === current ? 1 : 0,
              }}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover"
                priority={index === 0}
                loading={index === 0 ? 'eager' : 'lazy'}
                fetchPriority={index === 0 ? 'high' : 'low'}
                sizes="100vw"
              />
            </div>
          );
        })}
      </div>

      {/* Subtle transparent tint so background images stay crystal clear while hero text remains readable */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/10 to-black/25 pointer-events-none"
        style={{ zIndex: 2 }}
      />
    </>
  );
}
