/**
 * functions/api/admin-bookings.ts
 *
 * Cloudflare Pages Function — /api/admin-bookings
 *
 * Admin-only proxy for the booking quotation dashboard.
 * GET  → list all booking requests
 * POST → update status / quotation / notes for one request
 *
 * Auth: Authorization: Bearer <ADMIN_API_TOKEN>
 */

interface Env {
  GOOGLE_SCRIPT_URL?: string;
  ADMIN_API_TOKEN?: string;
}

interface UpdateBody {
  bookingId?: string;
  status?: string;
  quotation?: string;
  notes?: string;
}

const STATUSES = [
  'New Request',
  'Contacted',
  'Quotation Sent',
  'Negotiation',
  'Confirmed',
  'Cancelled',
  'Completed',
];

function authorized(request: Request, env: Env): boolean {
  const expected = (env.ADMIN_API_TOKEN || '').replace(/[\r\n]/g, '').trim();
  if (!expected) return false;

  const header = request.headers.get('authorization') || request.headers.get('Authorization') || '';
  const match = /^Bearer\s+(.+)$/i.exec(header);
  const token = match ? match[1].trim() : '';
  return token === expected;
}

function unauthorized() {
  return Response.json({ success: false, error: 'Unauthorized' }, { status: 401 });
}

function scriptUrl(env: Env): string {
  return (env.GOOGLE_SCRIPT_URL || '').replace(/[\r\n]/g, '').trim();
}

async function callScript(env: Env, target: string, init: RequestInit): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 25000);

  try {
    const response = await fetch(target, { ...init, redirect: 'follow', signal: controller.signal });
    clearTimeout(timeoutId);
    return response;
  } catch (err) {
    clearTimeout(timeoutId);
    throw err;
  }
}

export const onRequest: PagesFunction<Env> = async ({ request, env }) => {
  if (!authorized(request, env)) {
    return unauthorized();
  }

  const base = scriptUrl(env);
  const token = (env.ADMIN_API_TOKEN || '').trim();

  if (!base) {
    return Response.json(
      { success: false, error: 'Booking service not configured. Please call us directly.' },
      { status: 500 }
    );
  }

  try {
    if (request.method === 'GET') {
      const target = `${base}?action=list&token=${encodeURIComponent(token)}`;
      const response = await callScript(env, target, { method: 'GET' });
      const text = await response.text().catch(() => '');

      if (!response.ok) {
        return Response.json(
          { success: false, error: `Booking service error (${response.status})` },
          { status: 502 }
        );
      }

      return new Response(text, {
        status: 200,
        headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
      });
    }

    if (request.method === 'POST') {
      let body: UpdateBody;
      try {
        body = await request.json() as UpdateBody;
      } catch {
        return Response.json({ success: false, error: 'Invalid JSON body' }, { status: 400 });
      }

      const { bookingId } = body;
      if (!bookingId || !bookingId.trim()) {
        return Response.json({ success: false, error: 'bookingId is required' }, { status: 400 });
      }

      if (body.status && STATUSES.indexOf(body.status) === -1) {
        return Response.json(
          { success: false, error: `Invalid status. Use one of: ${STATUSES.join(', ')}` },
          { status: 400 }
        );
      }

      const payload = {
        action: 'update',
        token,
        bookingId: bookingId.trim(),
        status: body.status || '',
        quotation: typeof body.quotation === 'string' ? body.quotation.slice(0, 800) : '',
        notes: typeof body.notes === 'string' ? body.notes.slice(0, 800) : '',
      };

      const response = await callScript(env, base, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const text = await response.text().catch(() => '');

      if (!response.ok) {
        return Response.json(
          { success: false, error: `Booking service error (${response.status})` },
          { status: 502 }
        );
      }

      return new Response(text, {
        status: 200,
        headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
      });
    }

    return Response.json(
      { success: false, error: 'Method not allowed' },
      { status: 405, headers: { Allow: 'GET, POST' } }
    );
  } catch (err: unknown) {
    if (err instanceof Error && err.name === 'AbortError') {
      return Response.json({ success: false, error: 'Request timed out' }, { status: 504 });
    }
    console.error('Admin bookings API error:', err);
    return Response.json({ success: false, error: 'Server error. Please try again.' }, { status: 500 });
  }
};