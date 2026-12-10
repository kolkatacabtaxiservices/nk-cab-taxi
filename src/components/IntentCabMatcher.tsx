'use client';

import { useState } from 'react';
import {
  ArrowRight,
  Car,
  CheckCircle,
  Clock,
  Plane,
  Route,
  Sparkles,
  Users,
} from 'lucide-react';
import { BUSINESS } from '@/lib/data';
import { trackAiEvent } from '@/lib/aiAnalytics';
import type { BookingPrefillDetail, TripType } from '@/components/BookingForm';

interface IntentCabMatcherProps {
  contextLabel?: string;
  defaultFrom?: string;
  defaultTo?: string;
  defaultTripType?: TripType;
  heading?: string;
  subheading?: string;
}

const INTENT_OPTIONS: Array<{
  id: TripType;
  label: string;
  tag: string;
  billingRule: string;
  bestFor: string;
}> = [
  {
    id: 'one-way',
    label: 'One-Way Drop',
    tag: 'Save return fare',
    billingRule: 'Single-leg point-to-point fare with zero empty return surcharge.',
    bestFor: 'Intercity travel, station/airport drops, student & family relocation.',
  },
  {
    id: 'local',
    label: 'Local City Hours',
    tag: '4h / 8h / 10h / 12h',
    billingRule: 'Fixed single-city time & km slab; multiple stops with dedicated cab.',
    bestFor: 'Medical appointments, shopping, office errands, local sightseeing.',
  },
  {
    id: 'airport',
    label: 'Airport Transfer',
    tag: 'Flight tracked',
    billingRule: 'Flat airport pickup/drop with zero rain, surge, or 3 AM multiplier.',
    bestFor: 'Kolkata (CCU), Ranchi (IXR), Bhubaneswar (BBI), and Bagdogra flyers.',
  },
  {
    id: 'round-trip',
    label: 'Round Trip',
    tag: 'Same driver throughout',
    billingRule: 'Daily km slab + driver allowance quoted upfront before departure.',
    bestFor: 'Weekend trips, weddings, business travel returning same or next day.',
  },
  {
    id: 'outstation',
    label: 'Multi-Day Tour',
    tag: 'Custom itinerary',
    billingRule: 'Multi-city package covering vehicle, fuel, and driver bata cleanly.',
    bestFor: 'Darjeeling, Puri-Konark, Deoghar, Varanasi, or multi-stop family tours.',
  },
];

const GROUP_TIERS = [
  {
    id: 'solo',
    paxLabel: '1–4 pax · 2 bags',
    vehicleValue: 'sedan',
    vehicleName: 'AC Sedan (Dzire / Amaze)',
    fitNote: 'Most economical choice for couples, solo flyers, and small families.',
  },
  {
    id: 'family',
    paxLabel: '5–6 pax · 4 bags',
    vehicleValue: 'ertiga',
    vehicleName: 'Maruti Ertiga (7-Seater SUV)',
    fitNote: 'Extra legroom and foldable 3rd-row luggage space for highway runs.',
  },
  {
    id: 'comfort',
    paxLabel: '5–7 pax · Highway Luxury',
    vehicleValue: 'innova',
    vehicleName: 'Toyota Innova Crysta',
    fitNote: 'Captain seats, dual AC vents, and superior suspension on long highways.',
  },
  {
    id: 'group',
    paxLabel: '8–12 pax · Group Van',
    vehicleValue: 'tempo',
    vehicleName: '12-Seater Tempo Traveller',
    fitNote: 'Reclining pushback seats & overhead carrier — cheaper than two sedans.',
  },
] as const;

const LOCAL_SLABS = [
  { id: '4hrs-40km', label: '4 Hrs / 40 Km' },
  { id: '8hrs-80km', label: '8 Hrs / 80 Km (Popular)' },
  { id: '10hrs-100km', label: '10 Hrs / 100 Km' },
  { id: '12hrs-120km', label: '12 Hrs / 120 Km' },
] as const;

export default function IntentCabMatcher({
  contextLabel = 'Across East India',
  defaultFrom,
  defaultTo,
  defaultTripType = 'one-way',
  heading = 'Match your trip to the right cab & fare format',
  subheading = 'Pick your journey intent and passenger count to pre-fill your personalised 2-minute quotation.',
}: IntentCabMatcherProps) {
  const [tripType, setTripType] = useState<TripType>(defaultTripType);
  const [tierId, setTierId] = useState<(typeof GROUP_TIERS)[number]['id']>('solo');
  const [localPackage, setLocalPackage] = useState<string>('8hrs-80km');

  const activeIntent = INTENT_OPTIONS.find((o) => o.id === tripType) || INTENT_OPTIONS[0];
  const activeTier = GROUP_TIERS.find((t) => t.id === tierId) || GROUP_TIERS[0];

  const applyToBookingForm = () => {
    const detail: BookingPrefillDetail = {
      tripType,
      vehicle: activeTier.vehicleValue,
      localPackage: tripType === 'local' ? localPackage : undefined,
      from: defaultFrom,
      to: tripType === 'local' ? '' : defaultTo,
      scroll: true,
    };

    trackAiEvent('sxo_intent_match', {
      trip_type: tripType,
      vehicle: activeTier.vehicleValue,
      local_package: tripType === 'local' ? localPackage : '',
      context: contextLabel,
    });

    window.dispatchEvent(new CustomEvent<BookingPrefillDetail>('nk:prefill-booking', { detail }));
  };

  const whatsappSummary = [
    `Hi! I matched this trip setup on NK Cab:`,
    `Intent: ${activeIntent.label}`,
    tripType === 'local' ? `Package: ${localPackage}` : defaultFrom && defaultTo ? `Route: ${defaultFrom} to ${defaultTo}` : defaultFrom ? `City: ${defaultFrom}` : '',
    `Cab: ${activeTier.vehicleName} (${activeTier.paxLabel})`,
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <div className="nk-ticket p-5 sm:p-7 bg-white" style={{ borderTop: '3px solid #9f1239' }}>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="nk-eyebrow">
          <Sparkles size={12} className="inline mr-1" /> Smart Trip &amp; Cab Matcher · {contextLabel}
        </span>
        <span className="nk-mono text-[10px] uppercase tracking-wider text-[#1f8a54] font-bold">
          Zero Surge · 2-Min Dispatch
        </span>
      </div>

      <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-1.5">{heading}</h2>
      <p className="text-[#14202b]/65 text-sm mb-5">{subheading}</p>

      {/* Step 1: Travel Intent */}
      <div className="mb-5">
        <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/55 font-bold mb-2">
          1 · Select your trip intent
        </p>
        <div className="flex flex-wrap gap-2">
          {INTENT_OPTIONS.map((opt) => {
            const active = tripType === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setTripType(opt.id)}
                className={`px-3 py-2 rounded-lg border text-left transition-all ${
                  active
                    ? 'bg-[#9f1239] border-[#9f1239] text-white shadow-[3px_3px_0_#0b1216]'
                    : 'bg-[#fbf8f1] border-[rgba(16,28,36,0.14)] text-[#101c24] hover:border-[#9f1239]'
                }`}
              >
                <span className="block text-xs font-bold leading-tight">{opt.label}</span>
                <span
                  className={`block nk-mono text-[9px] uppercase tracking-wider mt-0.5 ${
                    active ? 'text-[#fcd34d]' : 'text-[#14202b]/50'
                  }`}
                >
                  {opt.tag}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Optional Step 1b: Local Package */}
      {tripType === 'local' && (
        <div className="mb-5 p-3.5 rounded-lg bg-[#fbf8f1] border border-[rgba(159,18,57,0.2)]">
          <p className="nk-mono text-[10px] uppercase tracking-wider text-[#881337] font-bold mb-2 flex items-center gap-1.5">
            <Clock size={12} /> Choose local hour/km slab
          </p>
          <div className="flex flex-wrap gap-2">
            {LOCAL_SLABS.map((slab) => (
              <button
                key={slab.id}
                type="button"
                onClick={() => setLocalPackage(slab.id)}
                className={`nk-mono text-[11px] px-3 py-1.5 rounded border font-semibold transition-colors ${
                  localPackage === slab.id
                    ? 'bg-[#101c24] text-white border-[#101c24]'
                    : 'bg-white text-[#14202b]/75 border-[rgba(16,28,36,0.16)] hover:border-[#9f1239]'
                }`}
              >
                {slab.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 2: Passenger & Luggage Fit */}
      <div className="mb-5">
        <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/55 font-bold mb-2">
          2 · Select group size &amp; luggage
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {GROUP_TIERS.map((tier) => {
            const active = tierId === tier.id;
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => setTierId(tier.id)}
                className={`p-3 rounded-lg border text-left transition-all ${
                  active
                    ? 'bg-[#101c24] border-[#101c24] text-white shadow-[3px_3px_0_#9f1239]'
                    : 'bg-white border-[rgba(16,28,36,0.14)] text-[#101c24] hover:border-[#9f1239]'
                }`}
              >
                <span
                  className={`nk-mono text-[10px] uppercase tracking-wider flex items-center gap-1 ${
                    active ? 'text-[#fcd34d]' : 'text-[#881337]'
                  }`}
                >
                  <Users size={11} /> {tier.paxLabel}
                </span>
                <span className="block nk-display text-sm mt-1 leading-snug">{tier.vehicleName}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Output Recommendation Panel */}
      <div className="rounded-lg bg-[#f4efe6] border border-[rgba(16,28,36,0.12)] p-4 sm:p-5">
        <div className="grid md:grid-cols-[1fr_auto] gap-4 items-center">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="nk-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#9f1239] text-white font-bold">
                Recommended Setup
              </span>
              <span className="nk-mono text-[11px] font-bold text-[#101c24] flex items-center gap-1">
                <Car size={13} className="text-[#9f1239]" /> {activeTier.vehicleName}
              </span>
              <span className="nk-mono text-[11px] text-[#14202b]/65 flex items-center gap-1">
                {tripType === 'airport' ? <Plane size={12} /> : <Route size={12} />} {activeIntent.label}
              </span>
            </div>
            <p className="text-sm text-[#101c24] font-medium leading-relaxed">
              {activeIntent.billingRule} <span className="text-[#14202b]/70 font-normal">{activeTier.fitNote}</span>
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#14202b]/70">
              <span className="inline-flex items-center gap-1">
                <CheckCircle size={13} className="text-[#1f8a54]" /> Upfront quote before pickup
              </span>
              <span className="inline-flex items-center gap-1">
                <CheckCircle size={13} className="text-[#1f8a54]" /> Verified driver &amp; car number
              </span>
              <span className="inline-flex items-center gap-1">
                <CheckCircle size={13} className="text-[#1f8a54]" /> {activeIntent.bestFor}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col gap-2 shrink-0">
            <button
              type="button"
              onClick={applyToBookingForm}
              className="nk-mono inline-flex items-center justify-center gap-2 px-5 py-3 btn-primary text-xs uppercase tracking-wider cursor-pointer"
            >
              Pre-fill Quote Form <ArrowRight size={14} />
            </button>
            <a
              href={`${BUSINESS.whatsappLink}?text=${encodeURIComponent(whatsappSummary)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="nk-mono inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#1f8a54] hover:bg-[#177045] text-white rounded-lg text-xs font-bold uppercase tracking-wider transition-colors"
            >
              WhatsApp This Setup
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
