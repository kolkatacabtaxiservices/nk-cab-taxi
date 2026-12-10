'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import type { BookingPrefillDetail } from '@/components/BookingForm';
import { trackAiEvent } from '@/lib/aiAnalytics';

interface FleetPrefillLinkProps {
  href: string;
  vehicleId: string;
  contextLabel: string;
  className?: string;
  style?: React.CSSProperties;
  children: ReactNode;
}

export default function FleetPrefillLink({
  href,
  vehicleId,
  contextLabel,
  className,
  style,
  children,
}: FleetPrefillLinkProps) {
  const isAnchorBooking = href === '#booking-form';

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    trackAiEvent('sxo_fleet_select', {
      vehicle: vehicleId,
      context: contextLabel,
      target: isAnchorBooking ? 'prefill_form' : 'vehicle_page',
    });

    if (isAnchorBooking) {
      e.preventDefault();
      window.dispatchEvent(
        new CustomEvent<BookingPrefillDetail>('nk:prefill-booking', {
          detail: {
            vehicle: vehicleId,
            scroll: true,
          },
        })
      );
    }
  };

  return (
    <Link href={href} prefetch={false} onClick={handleClick} className={className} style={style}>
      {children}
    </Link>
  );
}
