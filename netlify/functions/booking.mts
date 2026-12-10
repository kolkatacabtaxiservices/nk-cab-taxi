/**
 * netlify/functions/booking.mts
 *
 * Netlify Function — replaces functions/api/booking.ts (Cloudflare Pages Function)
 *
 * POST /api/booking → this file handles booking form submissions
 *
 * Security features (same as CF version):
 *  - In-memory IP-based rate limiting (max 5 requests per IP per 60s window).
 *  - Input length validation on all user-supplied fields.
 *  - Phone validation: strips non-digits, enforces 10–13 digit range.
 *
 * Netlify Functions use Node.js runtime — no Cloudflare Workers APIs.
 * CORS headers added so the static site can POST to this endpoint.
 */

import type { Context } from "@netlify/functions";

interface BookingBody {
  tripType?: string;
  localPackage?: string;
  from?: string;
  to?: string;
  date?: string;
  time?: string;
  vehicle?: string;
  carType?: string;
  name?: string;
  phone?: string;
}

const LOCAL_PACKAGE_LABELS: Record<string, string> = {
  "4hrs-40km": "4 Hrs / 40 Km",
  "8hrs-80km": "8 Hrs / 80 Km",
  "10hrs-100km": "10 Hrs / 100 Km",
  "12hrs-120km": "12 Hrs / 120 Km",
};

// ─────────────────────────────────────────────────────────────────
// In-memory rate limiter
// Netlify Functions are stateless per invocation — this Map resets
// on each cold start. For production distributed rate limiting,
// add Netlify Edge Middleware or use an external KV store.
// ─────────────────────────────────────────────────────────────────
const RATE_LIMIT_WINDOW_MS = 60_000; // 60 seconds
const RATE_LIMIT_MAX = 5;            // max 5 requests per IP per window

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
  return entry.count > RATE_LIMIT_MAX;
}

// ─────────────────────────────────────────────────────────────────
// Input length limits
// ─────────────────────────────────────────────────────────────────
const MAX_LENGTHS: Record<string, number> = {
  tripType: 30,
  localPackage: 40,
  from: 150,
  to: 150,
  date: 20,
  time: 10,
  vehicle: 40,
  carType: 30,
  name: 100,
  phone: 20,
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

// ─────────────────────────────────────────────────────────────────
// CORS headers — allow the static site to call this function
// ─────────────────────────────────────────────────────────────────
const CORS_HEADERS = {
  "Access-Control-Allow-Origin": process.env.NEXT_PUBLIC_SITE_URL || "https://www.nkcabtaxi.com",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export default async function handler(req: Request, context: Context) {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  if (req.method !== "POST") {
    return new Response(JSON.stringify({ success: false, error: "Method Not Allowed" }), {
      status: 405,
      headers: { ...CORS_HEADERS, "Content-Type": "application/json" },
    });
  }

  try {
    // Rate limiting — get client IP from Netlify context or standard header
    const clientIp =
      context.ip ||
      req.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
      "unknown";

    if (isRateLimited(clientIp)) {
      return new Response(
        JSON.stringify({ success: false, error: "Too many requests. Please wait a minute before trying again." }),
        {
          status: 429,
          headers: {
            ...CORS_HEADERS,
            "Content-Type": "application/json",
            "Retry-After": "60",
            "X-RateLimit-Limit": String(RATE_LIMIT_MAX),
          },
        }
      );
    }

    let body: BookingBody;
    try {
      body = (await req.json()) as BookingBody;
    } catch {
      return new Response(JSON.stringify({ success: false, error: "Invalid JSON body" }), {
        status: 400,
        headers: { ...CORS_HEADERS, "Content-Type": "application/json" },
      });
    }

    // Input length validation
    const lengthError = exceedsMaxLength(body);
    if (lengthError) {
      return new Response(JSON.stringify({ success: false, error: lengthError }), {
        status: 400,
        headers: { ...CORS_HEADERS, "Content-Type": "application/json" },
      });
    }

    const name = (body.name || "").trim();
    const phone = (body.phone || "").trim();
    const from = (body.from || "").trim();
    const to = (body.to || "").trim();
    const date = (body.date || "").trim();
    const time = (body.time || "").trim();
    const tripType = (body.tripType || "one-way").trim();
    const localPackage = (body.localPackage || "").trim();
    const vehicle = (body.vehicle || body.carType || "any").trim();

    const pkgLabel = localPackage ? (LOCAL_PACKAGE_LABELS[localPackage] || localPackage) : "";
    const isLocalTrip = tripType === "local";
    const tripLabel = isLocalTrip ? (pkgLabel ? `Local (${pkgLabel})` : "Local Hourly Rental") : tripType;
    const dropDisplay = isLocalTrip ? (pkgLabel ? `Local · ${pkgLabel}` : "Local (Same City)") : (to || "N/A");

    // Validate required fields
    if (!from || !date || !name || !phone) {
      return new Response(
        JSON.stringify({ success: false, error: "Missing required fields" }),
        {
          status: 400,
          headers: { ...CORS_HEADERS, "Content-Type": "application/json" },
        }
      );
    }

    // Phone validation — strip non-digits, require 10–13 digits (Indian numbers)
    const cleanPhone = phone.replace(/\D/g, "");
    if (cleanPhone.length < 10 || cleanPhone.length > 13) {
      return new Response(
        JSON.stringify({
          success: false,
          error: "Enter a valid 10-digit Indian mobile number (with or without +91).",
        }),
        {
          status: 400,
          headers: { ...CORS_HEADERS, "Content-Type": "application/json" },
        }
      );
    }

    const now = new Date();
    const bookingId = `NK-${String(now.getFullYear()).slice(-2)}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}-${Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, "0")}`;

    const RESEND_API_KEY = (process.env.RESEND_API_KEY || "").replace(/[\r\n]/g, "").trim();
    const RESEND_FROM_EMAIL = (process.env.RESEND_FROM_EMAIL || "NK Cab & Taxi <onboarding@resend.dev>").replace(/[\r\n]/g, "").trim();
    const BOOKING_NOTIFY_EMAIL = (process.env.BOOKING_NOTIFY_EMAIL || "nkcabtaxi@gmail.com").replace(/[\r\n]/g, "").trim();
    const GOOGLE_SCRIPT_URL = (process.env.GOOGLE_SCRIPT_URL || "").replace(/[\r\n]/g, "").trim();

    if (!RESEND_API_KEY && !GOOGLE_SCRIPT_URL) {
      console.error("Neither RESEND_API_KEY nor GOOGLE_SCRIPT_URL env variable is set!");
      return new Response(
        JSON.stringify({ success: false, error: "Booking service not configured. Please call us directly." }),
        {
          status: 500,
          headers: { ...CORS_HEADERS, "Content-Type": "application/json" },
        }
      );
    }

    const esc = (s: string) =>
      s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
    const waDigits = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;

    const emailPromise = RESEND_API_KEY
      ? fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${RESEND_API_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: RESEND_FROM_EMAIL,
            to: [BOOKING_NOTIFY_EMAIL],
            subject: isLocalTrip
              ? `[${bookingId}] Local Cab (${pkgLabel || "Hourly"}) · ${from} · ${name}`
              : `[${bookingId}] ${tripLabel} Cab · ${from} → ${dropDisplay} · ${name}`,
            html: `<div style="font-family:Arial,sans-serif;max-width:580px;border:1px solid #e5e7eb;border-radius:8px;padding:20px;"><h2 style="margin-top:0;color:#9f1239;">New Booking ${esc(bookingId)}</h2><p><strong>Name:</strong> ${esc(name)}<br/><strong>Mobile:</strong> <a href="tel:+${esc(waDigits)}">${esc(phone)}</a><br/><strong>Trip Type:</strong> ${esc(tripLabel)}<br/><strong>Pickup:</strong> ${esc(from)}<br/><strong>${isLocalTrip ? "Package" : "Drop"}:</strong> ${esc(dropDisplay)}<br/><strong>Date &amp; Time:</strong> ${esc(date)} ${esc(time)}<br/><strong>Vehicle:</strong> ${esc(vehicle)}</p><p><a href="https://wa.me/${esc(waDigits)}" style="display:inline-block;background:#1f8a54;color:#fff;padding:10px 14px;border-radius:6px;text-decoration:none;font-weight:bold;">Reply on WhatsApp</a></p></div>`,
            text: `New Booking ${bookingId}\nName: ${name}\nMobile: ${phone}\nTrip: ${tripLabel}\nPickup: ${from}\n${isLocalTrip ? "Package" : "Drop"}: ${dropDisplay}\nDate/Time: ${date} ${time}\nVehicle: ${vehicle}`,
          }),
        })
      : Promise.resolve(null);

    const sheetPromise = GOOGLE_SCRIPT_URL
      ? fetch(GOOGLE_SCRIPT_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            bookingId,
            tripType: tripLabel,
            pickupCity: from,
            dropCity: dropDisplay,
            travelDate: date,
            time,
            carType: vehicle,
            name,
            phone,
            timestamp: now.toISOString(),
            source: "website",
          }),
          redirect: "follow",
        })
      : Promise.resolve(null);

    const [emailRes, sheetRes] = await Promise.allSettled([emailPromise, sheetPromise]);
    const emailOk = emailRes.status === "fulfilled" && emailRes.value !== null && emailRes.value.ok;
    const sheetOk = sheetRes.status === "fulfilled" && sheetRes.value !== null && sheetRes.value.ok;

    if (emailOk || sheetOk) {
      return new Response(
        JSON.stringify({
          success: true,
          bookingId,
          emailSent: emailOk,
          message: "Booking submitted successfully! We will contact you shortly.",
        }),
        { status: 200, headers: { ...CORS_HEADERS, "Content-Type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({ success: false, error: "Unable to submit booking. Please call us directly." }),
      { status: 502, headers: { ...CORS_HEADERS, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Booking API error:", error);
    return new Response(
      JSON.stringify({ success: false, error: "Server error. Please try again." }),
      { status: 500, headers: { ...CORS_HEADERS, "Content-Type": "application/json" } }
    );
  }
}

export const config = {
  path: "/api/booking",
};
