'use client';

import { useState } from 'react';
import { ArrowRight, CheckCircle, Luggage, ShieldCheck, Users } from 'lucide-react';
import { BUSINESS } from '@/lib/data';
import { trackAiEvent } from '@/lib/aiAnalytics';
import type { BookingPrefillDetail, TripType } from '@/components/BookingForm';

interface LuggageCapacityEstimatorProps {
  defaultTripType?: TripType;
  defaultFrom?: string;
  title?: string;
}

const PAX_OPTIONS = [
  { id: '1-3', label: '1–3 Passengers', count: 3 },
  { id: '4-5', label: '4–5 Passengers', count: 5 },
  { id: '6-7', label: '6–7 Passengers', count: 7 },
  { id: '8-12', label: '8–12 Passengers', count: 12 },
] as const;

const BAG_OPTIONS = [
  { id: 'light', label: '1–2 Check-in Trolleys', minScore: 1 },
  { id: 'medium', label: '3–4 Large Suitcases', minScore: 2 },
  { id: 'heavy', label: '5+ Suitcases / Ski & Event Gear', minScore: 3 },
] as const;

function getVehicleRecommendation(paxCount: number, bagScore: number) {
  if (paxCount >= 8 || bagScore >= 3) {
    if (paxCount <= 6 && bagScore === 3) {
      return {
        vehicleValue: 'innova',
        name: 'Toyota Innova Crysta + Carrier',
        models: 'Innova Crysta (Captain Seats)',
        trolleys: '4–5 Large 28" Suitcases + 3 Cabin Bags',
        warning: 'Roof-carrier option recommended when travelling with 5+ large international suitcases.',
      };
    }
    return {
      vehicleValue: 'tempo',
      name: '12-Seater Tempo Traveller',
      models: 'Force Tempo Traveller (High-Roof)',
      trolleys: '10–12 Check-in Suitcases + Cabin Bags',
      warning: 'Dedicated overhead & rear boot keeps everyone comfortable without squeezing bags between seats.',
    };
  }

  if (paxCount >= 6) {
    return {
      vehicleValue: 'innova',
      name: 'Toyota Innova Crysta',
      models: 'Innova Crysta (7-Seater)',
      trolleys: '4 Large 28" Suitcases + 3 Cabin Bags',
      warning: 'More spacious than compact MUVs when all 6–7 seats are occupied.',
    };
  }

  if (paxCount >= 4 || bagScore === 2) {
    return {
      vehicleValue: 'ertiga',
      name: 'Maruti Ertiga SUV',
      models: 'Ertiga VXi / ZXi AC (Foldable 3rd Row)',
      trolleys: '3–4 Large 28" Suitcases + 2–3 Cabin Bags',
      warning: 'Folding the split rear seat fits 3–4 airport suitcases cleanly without blocking rear visibility.',
    };
  }

  return {
    vehicleValue: 'sedan',
    name: 'AC Sedan (Dzire / Amaze)',
    models: 'Swift Dzire / Honda Amaze',
    trolleys: '2 Large 28" Suitcases + 2 Cabin Bags',
    warning: 'If carrying 3+ large hard-shell trolleys, step up to Ertiga SUV so luggage stays locked in the boot.',
  };
}

export default function LuggageCapacityEstimator({
  defaultTripType = 'airport',
  defaultFrom = 'Kolkata',
  title = 'Check passenger & airport suitcase boot fit before booking',
}: LuggageCapacityEstimatorProps) {
  const [paxId, setPaxId] = useState<(typeof PAX_OPTIONS)[number]['id']>('1-3');
  const [bagId, setBagId] = useState<(typeof BAG_OPTIONS)[number]['id']>('light');

  const pax = PAX_OPTIONS.find((p) => p.id === paxId) || PAX_OPTIONS[0];
  const bag = BAG_OPTIONS.find((b) => b.id === bagId) || BAG_OPTIONS[0];
  const rec = getVehicleRecommendation(pax.count, bag.minScore);

  const handleSelectCar = () => {
    trackAiEvent('sxo_luggage_match', {
      pax_tier: pax.id,
      bag_tier: bag.id,
      recommended_vehicle: rec.vehicleValue,
    });
    const detail: BookingPrefillDetail = {
      tripType: defaultTripType,
      vehicle: rec.vehicleValue,
      from: defaultFrom,
      scroll: true,
    };
    window.dispatchEvent(new CustomEvent<BookingPrefillDetail>('nk:prefill-booking', { detail }));
  };

  return (
    <div className="nk-ticket p-5 sm:p-6 bg-[#fbf8f1]" style={{ borderTop: '3px solid #f59e0b' }}>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
        <span className="nk-eyebrow">
          <Luggage size={12} className="inline mr-1" /> Boot Space &amp; Luggage Fit Checker
        </span>
        <span className="nk-mono text-[10px] uppercase tracking-wider text-[#14312c] font-bold">
          Zero Car Downgrade Guarantee
        </span>
      </div>

      <h3 className="nk-display text-xl sm:text-2xl text-[#101c24] mb-4">{title}</h3>

      <div className="grid sm:grid-cols-2 gap-4 mb-5">
        <div>
          <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/60 font-bold mb-2 flex items-center gap-1.5">
            <Users size={12} className="text-[#9f1239]" /> Group size
          </p>
          <div className="grid grid-cols-2 gap-1.5">
            {PAX_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                aria-pressed={paxId === opt.id}
                onClick={() => setPaxId(opt.id)}
                className={`nk-mono text-[10px] uppercase tracking-wider px-2.5 py-2 rounded border font-semibold transition-colors cursor-pointer ${
                  paxId === opt.id
                    ? 'bg-[#101c24] text-white border-[#101c24]'
                    : 'bg-white text-[#101c24] border-[rgba(16,28,36,0.14)] hover:border-[#9f1239]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/60 font-bold mb-2 flex items-center gap-1.5">
            <Luggage size={12} className="text-[#9f1239]" /> Luggage load
          </p>
          <div className="flex flex-col gap-1.5">
            {BAG_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                aria-pressed={bagId === opt.id}
                onClick={() => setBagId(opt.id)}
                className={`nk-mono text-[10px] uppercase tracking-wider px-3 py-1.5 rounded border text-left font-semibold transition-colors cursor-pointer ${
                  bagId === opt.id
                    ? 'bg-[#9f1239] text-white border-[#9f1239]'
                    : 'bg-white text-[#101c24] border-[rgba(16,28,36,0.14)] hover:border-[#9f1239]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="p-4 rounded-lg bg-white border border-[rgba(16,28,36,0.14)] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="nk-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#1f8a54] text-white font-bold">
              Best Boot Match
            </span>
            <span className="nk-display text-lg text-[#101c24]">{rec.name}</span>
          </div>
          <p className="text-xs text-[#14202b]/80 font-medium">
            Fits: <strong>{rec.trolleys}</strong> · Models: {rec.models}
          </p>
          <p className="text-xs text-[#14202b]/65 flex items-start gap-1.5">
            <CheckCircle size={13} className="text-[#1f8a54] shrink-0 mt-0.5" />
            <span>{rec.warning}</span>
          </p>
        </div>

        <div className="flex flex-col sm:flex-row md:flex-col gap-2 shrink-0">
          <button
            type="button"
            onClick={handleSelectCar}
            className="nk-mono inline-flex items-center justify-center gap-1.5 px-4 py-2.5 btn-primary text-[11px] uppercase tracking-wider cursor-pointer"
          >
            Select {rec.vehicleValue.toUpperCase()} <ArrowRight size={13} />
          </button>
          <a
            href={`${BUSINESS.whatsappLink}?text=${encodeURIComponent(`Hi! I checked luggage fit on NK Cab (${pax.label}, ${bag.label}) -> ${rec.name}. Please send a quote.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="nk-mono inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-[#14312c] hover:bg-[#0b1216] text-white rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors"
          >
            <ShieldCheck size={12} /> WhatsApp Quote
          </a>
        </div>
      </div>
    </div>
  );
}
