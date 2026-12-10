'use client';

import { useState, useCallback, useMemo, useRef, useEffect, useId } from 'react';
import {
  MapPin,
  Calendar,
  Clock,
  Car,
  User,
  Phone,
  Send,
  CheckCircle,
  AlertCircle,
  RotateCcw,
  ArrowLeftRight,
  ArrowUpDown,
  ShieldCheck,
  Copy,
  Check,
  MessageCircle,
} from 'lucide-react';
import { BUSINESS, getAllCities } from '@/lib/data';
import { trackAiEvent } from '@/lib/aiAnalytics';
import { recordLastBooking } from '@/lib/tripMemory';

export type TripType = 'one-way' | 'round-trip' | 'airport' | 'local' | 'outstation';

export interface BookingPrefillDetail {
  tripType?: TripType;
  vehicle?: string;
  from?: string;
  to?: string;
  localPackage?: string;
  scroll?: boolean;
}

interface BookingFormProps {
  defaultFrom?: string;
  defaultTo?: string;
  defaultTripType?: TripType;
  defaultVehicle?: string;
  defaultLocalPackage?: string;
  compact?: boolean;
  flat?: boolean;
  formId?: string;
}

function normalizeVehicleValue(raw?: string): string {
  if (!raw) return 'any';
  const v = raw.toLowerCase().trim();
  if (v === 'innova-crysta' || v === 'luxury') return 'innova';
  if (v === 'sedan' || v === 'ertiga' || v === 'innova' || v === 'suv' || v === 'tempo' || v === 'any') {
    return v;
  }
  return 'any';
}

type FormState = {
  name: string;
  phone: string;
  from: string;
  to: string;
  date: string;
  time: string;
  tripType: TripType;
  localPackage: string;
  vehicle: string;
};

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

const TRIP_TYPES: { value: TripType; label: string }[] = [
  { value: 'one-way', label: 'One Way' },
  { value: 'round-trip', label: 'Round Trip' },
  { value: 'airport', label: 'Airport' },
  { value: 'local', label: 'Local' },
  { value: 'outstation', label: 'Outstation' },
];

const LOCAL_PACKAGES = [
  { value: '4hrs-40km', label: '4 Hrs / 40 Km', hint: 'Quick city run' },
  { value: '8hrs-80km', label: '8 Hrs / 80 Km', hint: 'Popular' },
  { value: '10hrs-100km', label: '10 Hrs / 100 Km', hint: 'Full day' },
  { value: '12hrs-120km', label: '12 Hrs / 120 Km', hint: 'Extended day' },
] as const;

const VEHICLES = [
  { value: 'any', label: 'Any Cab', hint: 'Fastest' },
  { value: 'sedan', label: 'Sedan', hint: '4 Seats' },
  { value: 'ertiga', label: 'Ertiga', hint: '6 Seats' },
  { value: 'innova', label: 'Innova Crysta', hint: '7 Seats' },
  { value: 'suv', label: 'SUV', hint: '6–7 Seats' },
  { value: 'tempo', label: 'Tempo Traveller', hint: '12 Seats' },
] as const;

const TRIP_LABELS: Record<string, string> = {
  'one-way': 'One Way',
  'round-trip': 'Round Trip',
  local: 'Local Rental',
  airport: 'Airport Transfer',
  outstation: 'Outstation',
};

const LOCAL_PACKAGE_LABELS: Record<string, string> = {
  '4hrs-40km': '4 Hrs / 40 Km',
  '8hrs-80km': '8 Hrs / 80 Km',
  '10hrs-100km': '10 Hrs / 100 Km',
  '12hrs-120km': '12 Hrs / 120 Km',
};

const VEHICLE_LABELS: Record<string, string> = {
  any: 'Any Available Vehicle',
  sedan: 'Sedan',
  ertiga: 'Ertiga',
  innova: 'Innova Crysta',
  suv: 'SUV',
  tempo: 'Tempo Traveller',
};

const SUCCESS_MESSAGE =
  'Thank you for your booking request! Our team will contact you on WhatsApp with a personalized fare quotation. A small token advance is required to confirm cab dispatch and driver allocation.';

function makeBookingId() {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, '0');
  return `NK-${yy}${mm}${dd}-${rand}`;
}

const TRIP_REASSURANCE: Record<TripType, string> = {
  'one-way': 'Single-leg fare only — pay zero empty return charges.',
  'round-trip': 'Same car & driver stay with you; daily allowance quoted upfront.',
  airport: 'Flight arrival tracked live — zero rain or midnight surge.',
  local: 'Dedicated single-city cab on fixed 4h–12h packages with multiple stops.',
  outstation: 'Door-to-door highway AC cab; tolls and parking flagged upfront.',
};

function getLocalOffsetDate(daysAhead: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysAhead);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function getOneHourLaterTime(): string {
  const d = new Date(Date.now() + 60 * 60 * 1000);
  const hh = String(d.getHours()).padStart(2, '0');
  const min = String(Math.floor(d.getMinutes() / 15) * 15).padStart(2, '0');
  return `${hh}:${min}`;
}

function getLocalToday() {
  return getLocalOffsetDate(0);
}

export default function BookingForm({
  defaultFrom = '',
  defaultTo = '',
  defaultTripType = 'one-way',
  defaultVehicle = 'any',
  defaultLocalPackage = '8hrs-80km',
  compact = false,
  flat = false,
  formId = 'booking-form',
}: BookingFormProps) {
  const uid = useId();
  const allCities = useMemo(() => getAllCities(), []);
  const minDate = useMemo(() => getLocalToday(), []);

  const getInitialForm = useCallback(
    (): FormState => ({
      name: '',
      phone: '',
      from: defaultFrom,
      to: defaultTo,
      date: '',
      time: '',
      tripType: defaultTripType,
      localPackage: defaultLocalPackage,
      vehicle: normalizeVehicleValue(defaultVehicle),
    }),
    [defaultFrom, defaultTo, defaultTripType, defaultLocalPackage, defaultVehicle]
  );

  const [form, setForm] = useState<FormState>(getInitialForm);
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState<{
    bookingId: string;
    phone: string;
    whatsappUrl: string;
  } | null>(null);
  const [copiedId, setCopiedId] = useState(false);

  const formRef = useRef<HTMLFormElement | null>(null);

  useEffect(() => {
    const handlePrefill = (ev: Event) => {
      const detail = (ev as CustomEvent<BookingPrefillDetail>).detail;
      if (!detail) return;
      setStatus('idle');
      setErrorMsg('');
      setSubmitted(null);
      setCopiedId(false);
      setForm((prev) => ({
        ...prev,
        tripType: detail.tripType ?? prev.tripType,
        vehicle: detail.vehicle ? normalizeVehicleValue(detail.vehicle) : prev.vehicle,
        from: detail.from !== undefined ? detail.from : prev.from,
        to: detail.to !== undefined ? detail.to : prev.to,
        localPackage: detail.localPackage ?? prev.localPackage,
      }));
      if (detail.scroll !== false && formRef.current) {
        formRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    window.addEventListener('nk:prefill-booking', handlePrefill);
    return () => {
      window.removeEventListener('nk:prefill-booking', handlePrefill);
    };
  }, []);

  const isLocal = form.tripType === 'local';

  const buildWhatsAppUrl = (formData: FormState, bookingId: string) => {
    const localMode = formData.tripType === 'local';
    const message = [
      localMode ? `Hi! I'd like a local cab quotation.` : `Hi! I'd like a cab quotation.`,
      `Booking ID: ${bookingId}`,
      `Name: ${formData.name}`,
      `Mobile: ${formData.phone}`,
      localMode ? `City / Pickup: ${formData.from}` : `Pickup: ${formData.from}`,
      localMode
        ? `Package: ${LOCAL_PACKAGE_LABELS[formData.localPackage] || formData.localPackage}`
        : formData.to.trim()
          ? `Drop: ${formData.to.trim()}`
          : '',
      `Date: ${formData.date} at ${formData.time}`,
      `Trip Type: ${TRIP_LABELS[formData.tripType] || formData.tripType}`,
      `Vehicle: ${VEHICLE_LABELS[formData.vehicle] || formData.vehicle}`,
    ]
      .filter(Boolean)
      .join('\n');
    return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;
  };

  const resetForm = useCallback(() => {
    setForm(getInitialForm());
    setStatus('idle');
    setErrorMsg('');
    setSubmitted(null);
    setCopiedId(false);
  }, [getInitialForm]);

  const swapLocations = () => {
    setForm((prev) => ({ ...prev, from: prev.to, to: prev.from }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMsg('');

    const cleanPhone = form.phone.replace(/\D/g, '');
    if (cleanPhone.length < 10 || cleanPhone.length > 13) {
      setStatus('error');
      setErrorMsg('Enter a valid 10-digit mobile number (e.g. 9876543210 or +91 98765 43210).');
      return;
    }

    if (!isLocal && !form.to.trim()) {
      setStatus('error');
      setErrorMsg('Please enter a drop location.');
      return;
    }

    const localBookingId = makeBookingId();
    const phoneForDisplay = form.phone;

    try {
      const response = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          phone: form.phone.trim(),
          from: form.from.trim(),
          to: isLocal ? '' : form.to.trim(),
          date: form.date,
          time: form.time,
          tripType: form.tripType,
          localPackage: isLocal ? form.localPackage : '',
          vehicle: form.vehicle,
        }),
      });

      const rawText = await response.text();
      let data: { success?: boolean; bookingId?: string; error?: string } = {};
      try {
        data = JSON.parse(rawText) as { success?: boolean; bookingId?: string; error?: string };
      } catch {
        data = {};
      }

      if (response.ok && data.success) {
        const bookingId = data.bookingId || localBookingId;
        trackAiEvent('generate_lead', {
          currency: 'INR',
          value: 1,
          booking_id: bookingId,
          trip_type: form.tripType,
          vehicle: form.vehicle,
          from_city: form.from.trim(),
          to_city: isLocal ? form.from.trim() : form.to.trim(),
          local_package: isLocal ? form.localPackage : '',
        });
        recordLastBooking({
          bookingId,
          tripType: form.tripType,
          from: form.from.trim(),
          to: isLocal ? '' : form.to.trim(),
          localPackage: isLocal ? form.localPackage : undefined,
          vehicle: form.vehicle,
        });
        setSubmitted({
          bookingId,
          phone: phoneForDisplay,
          whatsappUrl: buildWhatsAppUrl(form, bookingId),
        });
        setStatus('success');
      } else {
        setStatus('error');
        setErrorMsg(data.error || 'Something went wrong. Please call or WhatsApp us instead.');
      }
    } catch {
      setStatus('error');
      setErrorMsg('Connection issue. Please try again or call us directly.');
    }
  };

  const labelClass =
    'nk-mono block text-[10px] font-semibold uppercase tracking-[0.12em] text-[#14202b]/70 mb-1';
  const inputClass =
    'nk-input block w-full min-w-0 max-w-full pl-9 pr-3 py-2 text-sm font-medium text-[#14202b] placeholder:text-[#14202b]/40 placeholder:font-normal';

  const fromListId = `${uid}-cities-from`;
  const toListId = `${uid}-cities-to`;
  const pickupId = `${uid}-pickup`;
  const dropId = `${uid}-drop`;
  const dateId = `${uid}-date`;
  const timeId = `${uid}-time`;
  const nameId = `${uid}-name`;
  const phoneId = `${uid}-phone`;

  const containerClass = flat
    ? '@container w-full min-w-0'
    : `@container nk-ticket relative w-full min-w-0 ${
        compact
          ? 'p-3.5 @sm:p-4 shadow-[5px_5px_0_rgba(16,28,36,0.12)]'
          : 'p-3.5 @sm:p-5 @lg:p-6 shadow-[6px_6px_0_rgba(16,28,36,0.14)]'
      } overflow-hidden`;

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className={`${containerClass} scroll-mt-24`}
      id={formId}
    >
      {!flat && (
        <>
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#9f1239] via-[#f59e0b] to-[#9f1239]" />

          <div className="flex items-start justify-between gap-3 pt-0.5 mb-2.5">
            <div className="min-w-0">
              <span className="nk-eyebrow mb-0.5">2-Min Quote · Zero Surge</span>
              <h2 className="nk-display text-xl @sm:text-2xl text-[#101c24]">
                Book your cab
              </h2>
            </div>
            <span className="badge-orange shrink-0 mt-1">
              {compact ? '24/7' : 'No surge'}
            </span>
          </div>

          <div className="nk-rule mb-3" />
        </>
      )}

      {status === 'success' ? (
        <div
          className={`${compact ? 'p-4' : 'p-5 @sm:p-6'} bg-[#14312c] border border-[#14312c] rounded-xl text-center animate-fadeIn`}
        >
          <div className="w-12 h-12 rounded-full bg-[#7fd6a3]/15 border border-[#7fd6a3]/30 flex items-center justify-center mx-auto mb-3">
            <CheckCircle size={compact ? 24 : 28} className="text-[#7fd6a3]" />
          </div>
          <p className="nk-mono uppercase tracking-wider text-xs @sm:text-sm text-white font-bold">
            Request received — quote arriving on WhatsApp
          </p>
          {submitted && (
            <div className="mt-2 inline-flex items-center gap-2 px-3 py-1 rounded bg-white/10 border border-white/20">
              <span className="text-xs @sm:text-sm text-[#fcd34d] nk-mono font-semibold tracking-wider">
                {submitted.bookingId}
              </span>
              <button
                type="button"
                onClick={() => {
                  try {
                    navigator.clipboard?.writeText(submitted.bookingId);
                    setCopiedId(true);
                    setTimeout(() => setCopiedId(false), 2000);
                  } catch {
                    // clipboard blocked
                  }
                }}
                aria-label="Copy Booking ID"
                className="text-white/75 hover:text-[#fcd34d] transition-colors cursor-pointer"
              >
                {copiedId ? <Check size={13} className="text-[#7fd6a3]" /> : <Copy size={13} />}
              </button>
            </div>
          )}
          <p className="text-xs @sm:text-sm text-white/75 mt-2.5 leading-relaxed">
            {SUCCESS_MESSAGE}
          </p>
          <div className="flex flex-col @sm:flex-row gap-2.5 justify-center mt-4">
            <a
              href={submitted?.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="nk-mono inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs bg-[#1f8a54] text-white font-bold uppercase tracking-wider rounded-lg hover:bg-[#177045] transition-colors"
            >
              Send on WhatsApp
            </a>
            <button
              type="button"
              onClick={resetForm}
              className="nk-mono inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs bg-[#9f1239] text-white font-bold uppercase tracking-wider rounded-lg hover:bg-[#881337] transition-colors cursor-pointer"
            >
              <RotateCcw size={14} /> New request
            </button>
          </div>
          <p className="mt-3 pt-3 border-t border-white/10 text-[11px] text-white/60">
            Loved riding with us?{' '}
            <a
              href={BUSINESS.gbpReviewLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#fcd34d] underline hover:text-white transition-colors font-semibold"
            >
              Rate NK Cab &amp; Taxi on Google
            </a>
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {/* Trip Type Pills */}
          <div>
            <span className={labelClass}>Trip type</span>
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Trip Type">
              {TRIP_TYPES.map((t) => {
                const active = form.tripType === t.value;
                return (
                  <button
                    key={t.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setForm({ ...form, tripType: t.value })}
                    className={`nk-mono px-2.5 py-1.5 rounded-md text-[10px] @sm:text-[11px] font-semibold uppercase tracking-wider transition-all cursor-pointer border whitespace-nowrap ${
                      active
                        ? 'bg-[#101c24] text-white border-[#101c24] shadow-[2px_2px_0_#9f1239]'
                        : 'bg-[#fbf8f1] text-[#14202b]/80 border-[rgba(16,28,36,0.16)] hover:border-[#9f1239]/50 hover:text-[#101c24]'
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
            <p className="mt-2 px-2.5 py-1.5 rounded bg-[#f4efe6] border border-[rgba(16,28,36,0.08)] text-[11px] text-[#14202b]/80 flex items-center gap-1.5">
              <ShieldCheck size={13} className="text-[#1f8a54] shrink-0" />
              <span>{TRIP_REASSURANCE[form.tripType]}</span>
            </p>
          </div>

          {/* Local Mode: Single City / Pickup Area + Hourly Package */}
          {isLocal ? (
            <div className="bg-[#f7f2e8] border border-[rgba(16,28,36,0.12)] rounded-xl p-3 space-y-3">
              <div className="min-w-0">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <label htmlFor={pickupId} className={`${labelClass} mb-0`}>
                    City &amp; pickup area
                  </label>
                  <span className="nk-mono text-[9px] uppercase tracking-wider text-[#881337] font-semibold">
                    Single-city hire
                  </span>
                </div>
                <div className="relative">
                  <MapPin
                    size={15}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9f1239] pointer-events-none"
                  />
                  <input
                    id={pickupId}
                    aria-label="City and Pickup Area"
                    type="text"
                    placeholder="e.g. Salt Lake, Kolkata or Ranchi"
                    value={form.from}
                    onChange={(e) => setForm({ ...form, from: e.target.value })}
                    required
                    list={fromListId}
                    autoComplete="off"
                    className={`${inputClass} bg-white`}
                  />
                  <datalist id={fromListId}>
                    {allCities.map((c) => (
                      <option key={c.slug} value={`${c.name}, ${c.stateName}`} />
                    ))}
                  </datalist>
                </div>
              </div>

              <div>
                <span className={labelClass}>Local package (hours / km)</span>
                <div className="grid grid-cols-2 gap-2" role="group" aria-label="Local Package">
                  {LOCAL_PACKAGES.map((pkg) => {
                    const active = form.localPackage === pkg.value;
                    return (
                      <button
                        key={pkg.value}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setForm({ ...form, localPackage: pkg.value })}
                        className={`flex flex-col items-start gap-0.5 px-2.5 py-2 rounded-lg border text-left transition-all cursor-pointer min-w-0 ${
                          active
                            ? 'bg-[#9f1239]/10 border-[#9f1239] text-[#101c24] shadow-[2px_2px_0_#9f1239]'
                            : 'bg-white border-[rgba(16,28,36,0.14)] text-[#14202b] hover:border-[rgba(16,28,36,0.35)]'
                        }`}
                      >
                        <span className="text-xs font-bold leading-tight text-[#101c24]">
                          {pkg.label}
                        </span>
                        <span
                          className={`nk-mono text-[9px] uppercase tracking-wider ${
                            active ? 'text-[#881337] font-bold' : 'text-[#14202b]/50'
                          }`}
                        >
                          {pkg.hint}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            /* Intercity / Airport Mode: Pickup + Swap + Drop */
            <div className="bg-[#f7f2e8] border border-[rgba(16,28,36,0.12)] rounded-xl p-3">
              <div className="flex flex-col @lg:grid @lg:grid-cols-[1fr_auto_1fr] gap-2 @lg:items-end">
                <div className="min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <label htmlFor={pickupId} className={`${labelClass} mb-0`}>
                      Pickup location
                    </label>
                    <button
                      type="button"
                      onClick={swapLocations}
                      aria-label="Swap pickup and drop locations"
                      title="Swap locations"
                      className="@lg:hidden inline-flex items-center gap-1 nk-mono text-[10px] uppercase tracking-wider text-[#881337] font-semibold hover:underline cursor-pointer"
                    >
                      <ArrowUpDown size={11} /> Swap
                    </button>
                  </div>
                  <div className="relative">
                    <MapPin
                      size={15}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9f1239] pointer-events-none"
                    />
                    <input
                      id={pickupId}
                      aria-label="Pickup Location"
                      type="text"
                      placeholder="City, area or airport"
                      value={form.from}
                      onChange={(e) => setForm({ ...form, from: e.target.value })}
                      required
                      list={fromListId}
                      autoComplete="off"
                      className={`${inputClass} bg-white`}
                    />
                    <datalist id={fromListId}>
                      {allCities.map((c) => (
                        <option key={c.slug} value={`${c.name}, ${c.stateName}`} />
                      ))}
                    </datalist>
                  </div>
                </div>

                <div className="hidden @lg:flex justify-center pb-1">
                  <button
                    type="button"
                    onClick={swapLocations}
                    aria-label="Swap pickup and drop locations"
                    title="Swap locations"
                    className="w-8 h-8 rounded-full bg-white border border-[rgba(16,28,36,0.18)] text-[#101c24] hover:bg-[#101c24] hover:text-white hover:border-[#101c24] flex items-center justify-center transition-colors shadow-xs cursor-pointer"
                  >
                    <ArrowLeftRight size={13} />
                  </button>
                </div>

                <div className="min-w-0">
                  <label htmlFor={dropId} className={labelClass}>
                    Drop location
                  </label>
                  <div className="relative">
                    <MapPin
                      size={15}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-[#1f8a54] pointer-events-none"
                    />
                    <input
                      id={dropId}
                      aria-label="Drop Location"
                      type="text"
                      placeholder="Destination city or area"
                      value={form.to}
                      onChange={(e) => setForm({ ...form, to: e.target.value })}
                      required
                      list={toListId}
                      autoComplete="off"
                      className={`${inputClass} bg-white`}
                    />
                    <datalist id={toListId}>
                      {allCities.map((c) => (
                        <option key={c.slug} value={`${c.name}, ${c.stateName}`} />
                      ))}
                    </datalist>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Date & Time */}
          <div className="grid grid-cols-1 @sm:grid-cols-2 gap-3">
            <div className="min-w-0">
              <div className="flex items-center justify-between gap-1 mb-1">
                <label htmlFor={dateId} className={`${labelClass} mb-0`}>
                  Pickup date
                </label>
                <span className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setForm((p) => ({ ...p, date: getLocalOffsetDate(0) }))}
                    className={`nk-mono text-[9px] uppercase px-1.5 py-0.5 rounded border cursor-pointer transition-colors ${
                      form.date === minDate
                        ? 'bg-[#101c24] text-white border-[#101c24]'
                        : 'bg-white text-[#881337] border-[rgba(159,18,57,0.25)] hover:border-[#9f1239]'
                    }`}
                  >
                    Today
                  </button>
                  <button
                    type="button"
                    onClick={() => setForm((p) => ({ ...p, date: getLocalOffsetDate(1) }))}
                    className={`nk-mono text-[9px] uppercase px-1.5 py-0.5 rounded border cursor-pointer transition-colors ${
                      form.date === getLocalOffsetDate(1)
                        ? 'bg-[#101c24] text-white border-[#101c24]'
                        : 'bg-white text-[#881337] border-[rgba(159,18,57,0.25)] hover:border-[#9f1239]'
                    }`}
                  >
                    Tomorrow
                  </button>
                </span>
              </div>
              <div className="relative">
                <Calendar
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#14202b]/45 pointer-events-none"
                />
                <input
                  id={dateId}
                  aria-label="Pickup Date"
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  required
                  min={minDate}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="min-w-0">
              <div className="flex items-center justify-between gap-1 mb-1">
                <label htmlFor={timeId} className={`${labelClass} mb-0`}>
                  Pickup time
                </label>
                <span className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() =>
                      setForm((p) => ({
                        ...p,
                        date: p.date || getLocalOffsetDate(0),
                        time: getOneHourLaterTime(),
                      }))
                    }
                    className="nk-mono text-[9px] uppercase px-1.5 py-0.5 rounded border bg-white text-[#881337] border-[rgba(159,18,57,0.25)] hover:border-[#9f1239] cursor-pointer transition-colors"
                  >
                    In 1 hr
                  </button>
                  <button
                    type="button"
                    onClick={() => setForm((p) => ({ ...p, time: '06:00' }))}
                    className={`nk-mono text-[9px] uppercase px-1.5 py-0.5 rounded border cursor-pointer transition-colors ${
                      form.time === '06:00'
                        ? 'bg-[#101c24] text-white border-[#101c24]'
                        : 'bg-white text-[#14202b]/70 border-[rgba(16,28,36,0.18)] hover:border-[#9f1239]'
                    }`}
                  >
                    6 AM
                  </button>
                </span>
              </div>
              <div className="relative">
                <Clock
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#14202b]/45 pointer-events-none"
                />
                <input
                  id={timeId}
                  aria-label="Pickup Time"
                  type="time"
                  value={form.time}
                  onChange={(e) => setForm({ ...form, time: e.target.value })}
                  required
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          {/* Preferred Vehicle Selector */}
          <div>
            <span className={labelClass}>Preferred vehicle</span>
            <div className="grid grid-cols-2 @md:grid-cols-3 gap-2" role="group" aria-label="Preferred Vehicle">
              {VEHICLES.map((v) => {
                const active = form.vehicle === v.value;
                return (
                  <button
                    key={v.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setForm({ ...form, vehicle: v.value })}
                    className={`flex flex-col items-start gap-0.5 px-2.5 py-1.5 rounded-lg border text-left transition-all cursor-pointer min-w-0 ${
                      active
                        ? 'bg-[#9f1239]/10 border-[#9f1239] text-[#101c24] shadow-[2px_2px_0_#9f1239]'
                        : 'bg-[#fbf8f1] border-[rgba(16,28,36,0.14)] text-[#14202b] hover:border-[rgba(16,28,36,0.35)] hover:bg-white'
                    }`}
                  >
                    <span className="flex items-center gap-1.5 w-full min-w-0">
                      <Car
                        size={13}
                        className={`shrink-0 ${active ? 'text-[#9f1239]' : 'text-[#14202b]/45'}`}
                      />
                      <span className="text-xs font-semibold leading-tight">{v.label}</span>
                    </span>
                    <span
                      className={`nk-mono text-[9px] uppercase tracking-wider pl-[19px] ${
                        active ? 'text-[#881337] font-bold' : 'text-[#14202b]/50'
                      }`}
                    >
                      {v.hint}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="mt-2 px-2.5 py-1.5 rounded bg-[#f4efe6] border border-[rgba(16,28,36,0.08)] text-[11px] text-[#14202b]/80 flex items-center gap-1.5">
              <ShieldCheck size={13} className="text-[#1f8a54] shrink-0" />
              <span>{TRIP_REASSURANCE[form.tripType]}</span>
            </p>
          </div>

          {/* Name & Phone */}
          <div className="grid grid-cols-1 @sm:grid-cols-2 gap-3">
            <div className="min-w-0">
              <label htmlFor={nameId} className={labelClass}>
                Full name
              </label>
              <div className="relative">
                <User
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#14202b]/45 pointer-events-none"
                />
                <input
                  id={nameId}
                  aria-label="Full Name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your full name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  className={inputClass}
                />
              </div>
            </div>

            <div className="min-w-0">
              <label htmlFor={phoneId} className={labelClass}>
                Mobile / WhatsApp
              </label>
              <div className="relative">
                <Phone
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#14202b]/45 pointer-events-none"
                />
                <input
                  id={phoneId}
                  aria-label="Mobile WhatsApp Number"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="9876543210"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  required
                  pattern="[\+\d][\d\s\-]{9,18}"
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          {/* Submit CTA */}
          <div className="pt-0.5">
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="nk-mono w-full py-3.5 text-xs @sm:text-sm uppercase tracking-wider bg-[#9f1239] text-white font-bold rounded-lg border border-[#881337] hover:bg-[#881337] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#101c24] active:translate-x-0 active:translate-y-0 active:shadow-none transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
            >
              {status === 'submitting' ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Sending request…
                </>
              ) : (
                <>
                  <Send size={16} />{' '}
                  {form.vehicle !== 'any'
                    ? `Get ${VEHICLE_LABELS[form.vehicle] || 'Cab'} Quote in 2 Min`
                    : isLocal
                      ? `Book ${LOCAL_PACKAGE_LABELS[form.localPackage] || 'Local'} Quote`
                      : form.from.trim() && form.to.trim()
                        ? `Get ${form.from.trim().split(',')[0]}–${form.to.trim().split(',')[0]} Quote`
                        : 'Get Instant Quote in 2 Min'}
                </>
              )}
            </button>

            <a
              href={buildWhatsAppUrl(
                {
                  ...form,
                  name: form.name.trim() || 'Guest',
                  phone: form.phone.trim() || 'Shared on WhatsApp',
                  date: form.date || getLocalOffsetDate(0),
                  time: form.time || 'Flexible',
                },
                'WA-QUICK'
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackAiEvent('sxo_whatsapp_quick_escape', {
                  trip_type: form.tripType,
                  vehicle: form.vehicle,
                  from_city: form.from.trim(),
                })
              }
              className="mt-2 nk-mono w-full py-2.5 text-[11px] uppercase tracking-wider bg-[#1f8a54]/10 hover:bg-[#1f8a54] text-[#14532d] hover:text-white font-bold rounded-lg border border-[#1f8a54]/30 transition-colors flex items-center justify-center gap-1.5"
            >
              <MessageCircle size={14} /> Skip form — instant quote on WhatsApp
            </a>

            {status === 'error' && (
              <div className="mt-3 p-3.5 bg-[#fff1f2] border border-[#9f1239]/40 rounded-lg text-center animate-fadeIn">
                <AlertCircle size={20} className="text-[#881337] mx-auto mb-1" />
                <p className="text-[#881337] font-semibold text-xs @sm:text-sm">{errorMsg}</p>
                <div className="mt-3 flex flex-col @sm:flex-row gap-2 justify-center text-xs">
                  <a
                    href={buildWhatsAppUrl(form, makeBookingId())}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nk-mono inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-[#1f8a54] text-white font-bold uppercase tracking-wider rounded hover:bg-[#177045] transition-colors"
                  >
                    Request via WhatsApp
                  </a>
                  <a
                    href={`tel:${BUSINESS.phone}`}
                    className="nk-mono inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-[#101c24] text-white font-bold uppercase tracking-wider rounded hover:bg-[#14312c] transition-colors"
                  >
                    Call {BUSINESS.phoneDisplay}
                  </a>
                </div>
              </div>
            )}

            <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/65">
              <span className="inline-flex items-center gap-1 font-semibold text-[#881337]">
                <ShieldCheck size={12} className="text-[#9f1239]" /> Token advance needed to confirm
              </span>
              <span>
                Need urgent cab?{' '}
                <a href={`tel:${BUSINESS.phone}`} className="text-[#881337] font-bold hover:underline">
                  {BUSINESS.phoneDisplay}
                </a>
              </span>
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
