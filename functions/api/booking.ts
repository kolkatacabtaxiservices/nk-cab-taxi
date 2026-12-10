/**
 * functions/api/booking.ts
 *
 * Cloudflare Pages Function — POST /api/booking
 *
 * Handles quote requests from the website booking form:
 *  - Validates and rate-limits incoming requests.
 *  - Generates a unique Booking ID (NK-YYMMDD-XXXX).
 *  - Sends a formatted booking notification email via Resend API to nkcabtaxi@gmail.com.
 *  - Optionally forwards the booking record to Google Apps Script (if configured).
 */

interface Env {
  RESEND_API_KEY?: string;
  RESEND_FROM_EMAIL?: string;
  BOOKING_NOTIFY_EMAIL?: string;
  GOOGLE_SCRIPT_URL?: string;
  ADMIN_API_TOKEN?: string;
}

interface BookingBody {
  name?: string;
  phone?: string;
  from?: string;
  to?: string;
  date?: string;
  time?: string;
  tripType?: string;
  localPackage?: string;
  vehicle?: string;
  carType?: string;
  passengers?: string;
  requirements?: string;
}

const LOCAL_PACKAGE_LABELS: Record<string, string> = {
  '4hrs-40km': '4 Hrs / 40 Km',
  '8hrs-80km': '8 Hrs / 80 Km',
  '10hrs-100km': '10 Hrs / 100 Km',
  '12hrs-120km': '12 Hrs / 120 Km',
};

const TRIP_TYPE_LABELS: Record<string, string> = {
  'one-way': 'One Way',
  'round-trip': 'Round Trip',
  airport: 'Airport Transfer',
  local: 'Local Hourly Rental',
  outstation: 'Outstation',
};

const VEHICLE_LABELS: Record<string, string> = {
  any: 'Any Available Vehicle',
  sedan: 'Sedan (Dzire / Amaze)',
  ertiga: 'Ertiga (6-Seater SUV)',
  innova: 'Innova Crysta (7-Seater)',
  suv: 'SUV (6–7 Seater)',
  tempo: 'Tempo Traveller (12-Seater)',
};

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;

interface RateEntry {
  count: number;
  windowStart: number;
}

const rateLimitMap = new Map<string, RateEntry>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now - entry.windowStart > RATE_LIMIT_WINDOW_MS) {
    rateLimitMap.set(ip, { count: 1, windowStart: now });
    return false;
  }

  entry.count += 1;
  if (entry.count > RATE_LIMIT_MAX) {
    return true;
  }

  return false;
}

const MAX_LENGTHS: Record<string, number> = {
  name: 100,
  phone: 20,
  from: 150,
  to: 150,
  date: 20,
  time: 10,
  tripType: 40,
  localPackage: 40,
  vehicle: 40,
  carType: 40,
  passengers: 5,
  requirements: 800,
};

function exceedsMaxLength(body: BookingBody): string | null {
  for (const [key, maxLen] of Object.entries(MAX_LENGTHS)) {
    const val = body[key as keyof BookingBody];
    if (val && val.length > maxLen) {
      return `Field '${key}' exceeds maximum length of ${maxLen} characters.`;
    }
  }
  return null;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function toWhatsAppDigits(cleanDigits: string): string {
  if (cleanDigits.length === 10) return `91${cleanDigits}`;
  if (cleanDigits.length === 11 && cleanDigits.startsWith('0')) return `91${cleanDigits.slice(1)}`;
  return cleanDigits;
}

function generateBookingId(): string {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');

  const bytes = new Uint8Array(2);
  crypto.getRandomValues(bytes);
  const suffix = Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('').slice(0, 4).toUpperCase();

  return `NK-${yy}${mm}${dd}-${suffix}`;
}

async function sendResendEmail(params: {
  apiKey: string;
  fromEmail: string;
  toEmail: string;
  bookingId: string;
  name: string;
  phone: string;
  cleanPhone: string;
  pickup: string;
  drop: string;
  date: string;
  time: string;
  tripLabel: string;
  vehicleLabel: string;
  isLocal: boolean;
  pkgLabel: string;
  requirements: string;
}): Promise<{ ok: boolean; status: number; detail: string }> {
  const waDigits = toWhatsAppDigits(params.cleanPhone);
  const replyText = `Hi ${params.name}! Thanks for contacting NK Cab & Taxi (Ref: ${params.bookingId}). Here is your ${params.tripLabel} quotation for ${params.pickup}${params.isLocal ? ` (${params.pkgLabel || 'Local'})` : ` to ${params.drop}`} on ${params.date} at ${params.time}:`;
  const waReplyUrl = `https://wa.me/${waDigits}?text=${encodeURIComponent(replyText)}`;
  const istTime = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const subject = params.isLocal
    ? `[${params.bookingId}] Local Cab (${params.pkgLabel || 'Hourly'}) · ${params.pickup} · ${params.name}`
    : `[${params.bookingId}] ${params.tripLabel} Cab · ${params.pickup} → ${params.drop} · ${params.name}`;

  const textBody = [
    `New Cab Booking Request — NK Cab & Taxi`,
    `Booking ID: ${params.bookingId}`,
    `Submitted (IST): ${istTime}`,
    ``,
    `Customer Name: ${params.name}`,
    `Mobile / WhatsApp: ${params.phone}`,
    `Trip Type: ${params.tripLabel}`,
    params.isLocal ? `City / Pickup: ${params.pickup}` : `Pickup Location: ${params.pickup}`,
    params.isLocal ? `Local Package: ${params.pkgLabel || 'Local (Same City)'}` : `Drop Location: ${params.drop}`,
    `Pickup Date: ${params.date}`,
    `Pickup Time: ${params.time}`,
    `Preferred Vehicle: ${params.vehicleLabel}`,
    params.requirements ? `Notes: ${params.requirements}` : '',
    ``,
    `Quick WhatsApp Quote: ${waReplyUrl}`,
  ]
    .filter(Boolean)
    .join('\n');

  const htmlBody = `
  <div style="font-family:Arial,Helvetica,sans-serif;max-width:600px;margin:0 auto;border:1px solid #e5e7eb;border-radius:10px;overflow:hidden;background:#ffffff;">
    <div style="background:#101c24;color:#ffffff;padding:18px 24px;border-bottom:4px solid #9f1239;">
      <div style="font-size:11px;letter-spacing:1.4px;text-transform:uppercase;color:#fcd34d;font-weight:bold;">New Website Booking Request</div>
      <h2 style="margin:6px 0 0;font-size:20px;line-height:1.3;">${escapeHtml(params.bookingId)} — ${escapeHtml(params.tripLabel)}</h2>
    </div>
    <div style="padding:20px 24px;">
      <table style="width:100%;border-collapse:collapse;font-size:14px;color:#14202b;">
        <tr><td style="padding:8px 0;border-bottom:1px solid #f1f5f9;color:#64748b;width:150px;">Customer Name</td><td style="padding:8px 0;border-bottom:1px solid #f1f5f9;font-weight:600;">${escapeHtml(params.name)}</td></tr>
        <tr><td style="padding:8px 0;border-bottom:1px solid #f1f5f9;color:#64748b;">Mobile / WhatsApp</td><td style="padding:8px 0;border-bottom:1px solid #f1f5f9;font-weight:700;"><a href="tel:+${escapeHtml(waDigits)}" style="color:#9f1239;text-decoration:none;">${escapeHtml(params.phone)}</a></td></tr>
        <tr><td style="padding:8px 0;border-bottom:1px solid #f1f5f9;color:#64748b;">Trip Type</td><td style="padding:8px 0;border-bottom:1px solid #f1f5f9;font-weight:600;">${escapeHtml(params.tripLabel)}</td></tr>
        <tr><td style="padding:8px 0;border-bottom:1px solid #f1f5f9;color:#64748b;">${params.isLocal ? 'City / Pickup' : 'Pickup Location'}</td><td style="padding:8px 0;border-bottom:1px solid #f1f5f9;font-weight:600;">${escapeHtml(params.pickup)}</td></tr>
        <tr><td style="padding:8px 0;border-bottom:1px solid #f1f5f9;color:#64748b;">${params.isLocal ? 'Local Package' : 'Drop Location'}</td><td style="padding:8px 0;border-bottom:1px solid #f1f5f9;font-weight:600;">${escapeHtml(params.isLocal ? (params.pkgLabel || 'Local (Same City)') : params.drop)}</td></tr>
        <tr><td style="padding:8px 0;border-bottom:1px solid #f1f5f9;color:#64748b;">Pickup Date &amp; Time</td><td style="padding:8px 0;border-bottom:1px solid #f1f5f9;font-weight:600;">${escapeHtml(params.date)} at ${escapeHtml(params.time)}</td></tr>
        <tr><td style="padding:8px 0;border-bottom:1px solid #f1f5f9;color:#64748b;">Preferred Vehicle</td><td style="padding:8px 0;border-bottom:1px solid #f1f5f9;font-weight:600;">${escapeHtml(params.vehicleLabel)}</td></tr>
        ${params.requirements ? `<tr><td style="padding:8px 0;border-bottom:1px solid #f1f5f9;color:#64748b;">Notes</td><td style="padding:8px 0;border-bottom:1px solid #f1f5f9;">${escapeHtml(params.requirements)}</td></tr>` : ''}
        <tr><td style="padding:8px 0;color:#64748b;">Submitted (IST)</td><td style="padding:8px 0;color:#475569;font-size:13px;">${escapeHtml(istTime)}</td></tr>
      </table>
      <div style="margin-top:20px;">
        <a href="${escapeHtml(waReplyUrl)}" style="display:inline-block;background:#1f8a54;color:#ffffff;text-decoration:none;font-weight:700;font-size:13px;padding:10px 16px;border-radius:6px;margin-right:8px;">Reply on WhatsApp</a>
        <a href="tel:+${escapeHtml(waDigits)}" style="display:inline-block;background:#9f1239;color:#ffffff;text-decoration:none;font-weight:700;font-size:13px;padding:10px 16px;border-radius:6px;">Call Customer</a>
      </div>
    </div>
  </div>`;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${params.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: params.fromEmail,
        to: [params.toEmail],
        subject,
        html: htmlBody,
        text: textBody,
      }),
      signal: controller.signal,
    });
    const detail = await res.text().catch(() => '');
    return { ok: res.ok, status: res.status, detail: detail.slice(0, 300) };
  } finally {
    clearTimeout(timeoutId);
  }
}

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  try {
    const clientIp =
      request.headers.get('cf-connecting-ip') ||
      request.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
      'unknown';

    if (isRateLimited(clientIp)) {
      return Response.json(
        { success: false, error: 'Too many requests. Please wait a minute before trying again.' },
        {
          status: 429,
          headers: {
            'Retry-After': '60',
            'X-RateLimit-Limit': String(RATE_LIMIT_MAX),
          },
        }
      );
    }

    let body: BookingBody;
    try {
      body = (await request.json()) as BookingBody;
    } catch {
      return Response.json({ success: false, error: 'Invalid JSON body' }, { status: 400 });
    }

    const lengthError = exceedsMaxLength(body);
    if (lengthError) {
      return Response.json({ success: false, error: lengthError }, { status: 400 });
    }

    const name = (body.name || '').trim();
    const phone = (body.phone || '').trim();
    const from = (body.from || '').trim();
    const to = (body.to || '').trim();
    const date = (body.date || '').trim();
    const time = (body.time || '').trim();
    const tripType = (body.tripType || 'one-way').trim();
    const localPackage = (body.localPackage || '').trim();
    const vehicle = (body.vehicle || body.carType || 'any').trim();
    const requirements = (body.requirements || '').trim();

    const pkgLabel = localPackage ? (LOCAL_PACKAGE_LABELS[localPackage] || localPackage) : '';
    const isLocalTrip = tripType === 'local';
    const tripLabel = isLocalTrip
      ? (pkgLabel ? `Local (${pkgLabel})` : 'Local Hourly Rental')
      : (TRIP_TYPE_LABELS[tripType] || tripType);
    const vehicleLabel = VEHICLE_LABELS[vehicle.toLowerCase()] || vehicle;

    if (!name || !phone || !from || !date || !time) {
      return Response.json({ success: false, error: 'Missing required fields' }, { status: 400 });
    }

    if (!isLocalTrip && !to) {
      return Response.json({ success: false, error: 'Please enter a drop location.' }, { status: 400 });
    }

    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length < 10 || cleanPhone.length > 13) {
      return Response.json(
        { success: false, error: 'Enter a valid 10-digit Indian mobile number (with or without +91).' },
        { status: 400 }
      );
    }

    const passengerCount = Number.parseInt(body.passengers || '1', 10);
    if (!Number.isFinite(passengerCount) || passengerCount < 1 || passengerCount > 30) {
      return Response.json(
        { success: false, error: 'Enter a passenger count between 1 and 30.' },
        { status: 400 }
      );
    }

    const bookingId = generateBookingId();
    const RESEND_API_KEY = (env.RESEND_API_KEY || '').replace(/[\r\n]/g, '').trim();
    const RESEND_FROM_EMAIL = (env.RESEND_FROM_EMAIL || 'NK Cab & Taxi <onboarding@resend.dev>').replace(/[\r\n]/g, '').trim();
    const BOOKING_NOTIFY_EMAIL = (env.BOOKING_NOTIFY_EMAIL || 'nkcabtaxi@gmail.com').replace(/[\r\n]/g, '').trim();
    const GOOGLE_SCRIPT_URL = (env.GOOGLE_SCRIPT_URL || '').replace(/[\r\n]/g, '').trim();

    if (!RESEND_API_KEY && !GOOGLE_SCRIPT_URL) {
      console.error('Neither RESEND_API_KEY nor GOOGLE_SCRIPT_URL is configured!');
      return Response.json(
        { success: false, error: 'Booking service not configured. Please call us directly.' },
        { status: 500 }
      );
    }

    const dropDisplay = isLocalTrip ? (pkgLabel ? `Local · ${pkgLabel}` : 'Local (Same City)') : (to || 'N/A');

    const emailPromise = RESEND_API_KEY
      ? sendResendEmail({
          apiKey: RESEND_API_KEY,
          fromEmail: RESEND_FROM_EMAIL,
          toEmail: BOOKING_NOTIFY_EMAIL,
          bookingId,
          name,
          phone,
          cleanPhone,
          pickup: from,
          drop: dropDisplay,
          date,
          time,
          tripLabel,
          vehicleLabel,
          isLocal: isLocalTrip,
          pkgLabel,
          requirements,
        })
      : Promise.resolve(null);

    const sheetPromise = GOOGLE_SCRIPT_URL
      ? (async () => {
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), 15000);
          try {
            const response = await fetch(GOOGLE_SCRIPT_URL, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                action: 'create',
                bookingId,
                name,
                phone,
                pickup: from,
                drop: dropDisplay,
                date,
                time,
                tripType: tripLabel,
                vehicle: vehicleLabel,
                passengers: String(passengerCount),
                requirements,
                timestamp: new Date().toISOString(),
                source: 'website',
              }),
              redirect: 'follow',
              signal: controller.signal,
            });
            const text = await response.text().catch(() => '');
            return { ok: response.ok, status: response.status, detail: text.slice(0, 200) };
          } finally {
            clearTimeout(timeoutId);
          }
        })()
      : Promise.resolve(null);

    const [emailSettled, sheetSettled] = await Promise.allSettled([emailPromise, sheetPromise]);

    const emailOk =
      emailSettled.status === 'fulfilled' && emailSettled.value !== null && emailSettled.value.ok;
    const sheetOk =
      sheetSettled.status === 'fulfilled' && sheetSettled.value !== null && sheetSettled.value.ok;

    if (emailSettled.status === 'rejected') {
      console.error('Resend send exception:', emailSettled.reason);
    } else if (emailSettled.value && !emailSettled.value.ok) {
      console.error('Resend HTTP error:', emailSettled.value.status, emailSettled.value.detail);
    }

    if (sheetSettled.status === 'rejected') {
      console.error('Google Script fetch error:', sheetSettled.reason);
    } else if (sheetSettled.value && !sheetSettled.value.ok) {
      console.error('Google Script HTTP error:', sheetSettled.value.status, sheetSettled.value.detail);
    }

    if (emailOk || sheetOk) {
      return Response.json({
        success: true,
        bookingId,
        emailSent: emailOk,
        message: 'Booking request submitted successfully. We will contact you on WhatsApp with a quotation.',
      });
    }

    return Response.json(
      { success: false, error: 'Unable to submit booking right now. Please call or WhatsApp +91 988-361-9471.' },
      { status: 502 }
    );
  } catch (error) {
    console.error('Booking API error:', error);
    return Response.json(
      { success: false, error: 'Server error. Please try again.' },
      { status: 500 }
    );
  }
};