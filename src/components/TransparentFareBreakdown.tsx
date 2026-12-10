'use client';

import { useState } from 'react';
import { ArrowRight, CheckCircle, Receipt, ShieldCheck, XCircle } from 'lucide-react';
import type { BookingPrefillDetail, TripType } from '@/components/BookingForm';
import { trackAiEvent } from '@/lib/aiAnalytics';

interface TransparentFareBreakdownProps {
  fromName?: string;
  toName?: string;
  distance?: number;
  defaultMode?: 'one-way' | 'round-trip' | 'local';
}

const MODES: Array<{
  id: 'one-way' | 'round-trip' | 'local';
  label: string;
  savingsBadge: string;
  headline: string;
  includedRows: Array<{ item: string; detail: string }>;
  zeroFeeRows: string[];
}> = [
  {
    id: 'one-way',
    label: 'One-Way Drop',
    savingsBadge: 'Save 40–50% vs Round Trip',
    headline: 'Single-leg directional quotation — pay only for your travel distance.',
    includedRows: [
      { item: 'AC Vehicle & Fuel', detail: '100% included for your point-to-point route' },
      { item: 'Experienced Chauffeur', detail: 'Police-verified highway driver included' },
      { item: 'Tolls & State Permits', detail: 'FASTag tolls flagged upfront, billed at actuals' },
      { item: 'Booking Lock', detail: 'Small UPI token advance (adjusted in final bill)' },
    ],
    zeroFeeRows: [
      '₹0 Empty return fare',
      '₹0 Night / 3 AM driver surcharge',
      '₹0 Rain / peak festival surge',
      '₹0 App platform or convenience fee',
    ],
  },
  {
    id: 'round-trip',
    label: 'Round Trip',
    savingsBadge: 'Same Car & Driver Throughout',
    headline: 'Multi-day or same-day return — same verified chauffeur stays with your family.',
    includedRows: [
      { item: 'Outbound & Return Usage', detail: 'Full itinerary km + waiting hours covered' },
      { item: 'Driver Allowance (Batta)', detail: 'Pre-disclosed in your upfront WhatsApp quote' },
      { item: 'Tolls & Parking', detail: 'Settled transparently via FASTag / plaza receipts' },
      { item: 'Booking Lock', detail: 'Small token advance locks car & driver allocation' },
    ],
    zeroFeeRows: [
      '₹0 Mid-trip rate hike or surge',
      '₹0 Car swap or driver handoff',
      '₹0 Unannounced night penalty',
      'Free rescheduling 4 hrs prior',
    ],
  },
  {
    id: 'local',
    label: 'Local City Slabs',
    savingsBadge: '4h/40km · 8h/80km · 10h · 12h',
    headline: 'Dedicated single-city package for hospital runs, shopping, or executive meetings.',
    includedRows: [
      { item: 'Selected Hour & Km Slab', detail: '4hr/40km, 8hr/80km, 10hr/100km, or 12hr/120km' },
      { item: 'Standby Waiting Time', detail: 'Driver waits at every city stop within slab hours' },
      { item: 'Corporate GST Option', detail: 'Monthly GST invoices issued within 24 hours' },
      { item: 'Booking Lock', detail: 'Small UPI token locks dispatch 15 min early' },
    ],
    zeroFeeRows: [
      '₹0 Destination city required',
      '₹0 Per-stop cancellation fee',
      '₹0 Monsoon or rush-hour multiplier',
      'Zero app login needed',
    ],
  },
];

export default function TransparentFareBreakdown({
  fromName,
  toName,
  distance,
  defaultMode = 'one-way',
}: TransparentFareBreakdownProps) {
  const [mode, setMode] = useState<'one-way' | 'round-trip' | 'local'>(defaultMode);
  const current = MODES.find((m) => m.id === mode) || MODES[0];

  const handleApplyQuote = () => {
    trackAiEvent('sxo_fare_breakdown_cta', {
      trip_mode: mode,
      from_city: fromName || 'generic',
      to_city: toName || '',
      distance: distance || 0,
    });
    const detail: BookingPrefillDetail = {
      tripType: mode as TripType,
      from: fromName,
      to: mode === 'local' ? '' : toName,
      scroll: true,
    };
    window.dispatchEvent(new CustomEvent<BookingPrefillDetail>('nk:prefill-booking', { detail }));
  };

  return (
    <div className="nk-ticket p-5 sm:p-6 bg-white" style={{ borderTop: '3px solid #9f1239' }}>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="nk-eyebrow">
          <Receipt size={12} className="inline mr-1" /> Transparent Billing vs Brokers
        </span>
        <span className="nk-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded bg-[#14312c] text-[#fcd34d] font-bold">
          {current.savingsBadge}
        </span>
      </div>

      <h3 className="nk-display text-xl sm:text-2xl text-[#101c24] mb-1.5">
        {fromName && toName
          ? `${fromName} to ${toName}${distance ? ` (${distance} km)` : ''} fare breakdown`
          : 'How your cab quotation stays 100% transparent'}
      </h3>
      <p className="text-sm text-[#14202b]/70 mb-4">{current.headline}</p>

      {/* Mode Switcher */}
      <div className="flex flex-wrap gap-2 mb-5" role="group" aria-label="Fare calculation mode">
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            aria-pressed={mode === m.id}
            onClick={() => setMode(m.id)}
            className={`nk-mono text-[11px] uppercase tracking-wider px-3.5 py-2 rounded-lg border font-bold transition-all cursor-pointer ${
              mode === m.id
                ? 'bg-[#9f1239] text-white border-[#9f1239] shadow-[2px_2px_0_#101c24]'
                : 'bg-[#fbf8f1] text-[#101c24] border-[rgba(16,28,36,0.16)] hover:border-[#9f1239]'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {/* Itemized Comparison Grid */}
      <div className="grid sm:grid-cols-2 gap-4 mb-5">
        <div className="p-4 rounded-lg bg-[#fbf8f1] border border-[rgba(16,28,36,0.12)]">
          <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14312c] font-bold mb-2.5">
            What is included &amp; itemized upfront
          </p>
          <ul className="space-y-2">
            {current.includedRows.map((row) => (
              <li key={row.item} className="flex items-start gap-2 text-xs text-[#14202b]/80">
                <CheckCircle size={14} className="text-[#1f8a54] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#101c24]">{row.item}:</strong> {row.detail}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-4 rounded-lg bg-[#f4efe6] border border-[rgba(159,18,57,0.2)]">
          <p className="nk-mono text-[10px] uppercase tracking-wider text-[#881337] font-bold mb-2.5">
            Fees we eliminate (unlike aggregators)
          </p>
          <ul className="space-y-2">
            {current.zeroFeeRows.map((fee) => (
              <li key={fee} className="flex items-start gap-2 text-xs text-[#101c24] font-medium">
                <XCircle size={14} className="text-[#9f1239] shrink-0 mt-0.5" />
                <span>{fee}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* SLA Trust Bar + CTA */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-dashed border-[rgba(16,28,36,0.16)]">
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] nk-mono text-[#14202b]/70">
          <span className="inline-flex items-center gap-1">
            <ShieldCheck size={13} className="text-[#1f8a54]" /> Zero driver cancellations after token
          </span>
          <span className="inline-flex items-center gap-1">
            <ShieldCheck size={13} className="text-[#1f8a54]" /> AC car class assured
          </span>
        </div>
        <button
          type="button"
          onClick={handleApplyQuote}
          className="nk-mono inline-flex items-center justify-center gap-2 px-5 py-2.5 btn-primary text-xs uppercase tracking-wider shrink-0 cursor-pointer"
        >
          Lock {current.label} Quote <ArrowRight size={13} />
        </button>
      </div>
    </div>
  );
}
