'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { Copy, ExternalLink, Lock, RefreshCw, Search } from 'lucide-react';

type Booking = Record<string, string>;
const STATUSES = ['New Request', 'Contacted', 'Quotation Sent', 'Negotiation', 'Confirmed', 'Cancelled', 'Completed'];

function phoneDigits(value: string) {
  const digits = (value || '').replace(/\D/g, '');
  return digits.startsWith('91') ? digits : `91${digits}`;
}

export default function AdminDashboard() {
  const [token, setToken] = useState('');
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState<Booking | null>(null);
  const [authed, setAuthed] = useState(false);

  const load = useCallback(async (value: string) => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/admin-bookings', { headers: { Authorization: `Bearer ${value}` } });
      const data = await response.json();
      if (!response.ok || !data.success) throw new Error(data.error || 'Unable to load requests.');
      setBookings(Array.isArray(data.bookings) ? data.bookings : []);
      setAuthed(true);
      sessionStorage.setItem('nk_admin_token', value);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load requests.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const saved = sessionStorage.getItem('nk_admin_token');
    if (saved) {
      setToken(saved);
      void load(saved);
    }
  }, [load]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return bookings.filter(item => (status === 'All' || item.Status === status)).filter(item => {
      if (!query) return true;
      return Object.values(item).some(value => String(value || '').toLowerCase().includes(query));
    });
  }, [bookings, search, status]);

  if (!authed) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <form onSubmit={event => { event.preventDefault(); if (token.trim()) void load(token.trim()); }} className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
          <div className="flex items-center gap-2 mb-5"><Lock size={22} className="text-primary" /><h1 className="text-xl font-bold">Admin Access</h1></div>
          <p className="text-sm text-gray-600 mb-5">Manage quotation requests privately.</p>
          <input type="password" value={token} onChange={event => setToken(event.target.value)} placeholder="Admin token" required className="w-full px-4 py-3 border rounded-xl mb-4" />
          {error && <p className="text-sm text-red-600 mb-3">{error}</p>}
          <button disabled={loading} className="w-full py-3 bg-primary text-white rounded-xl font-bold">{loading ? 'Checking...' : 'Sign In'}</button>
        </form>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-white border-b px-4 py-4"><div className="max-w-7xl mx-auto flex justify-between items-center"><h1 className="text-xl font-bold">Quotation Requests</h1><div className="flex gap-2"><button onClick={() => void load(token)} className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg"><RefreshCw size={16} /> Refresh</button><button onClick={() => { sessionStorage.removeItem('nk_admin_token'); setAuthed(false); setToken(''); setBookings([]); }} className="inline-flex items-center gap-2 px-4 py-2 bg-red-100 text-red-700 rounded-lg text-sm font-semibold">Sign Out</button></div></div></header>
      <section className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row gap-3 mb-5">
          <div className="relative flex-1"><Search size={17} className="absolute left-3 top-3 text-gray-400" /><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search name, phone, route or request ID" className="w-full pl-10 px-4 py-2.5 border rounded-xl" /></div>
          <select value={status} onChange={event => setStatus(event.target.value)} className="px-4 py-2.5 border rounded-xl"><option>All</option>{STATUSES.map(item => <option key={item}>{item}</option>)}</select>
        </div>
        {error && <p className="mb-4 text-red-600">{error}</p>}
        <div className="space-y-4">{filtered.map(item => {
          const id = item['Booking ID'] || '';
          const phone = phoneDigits(item['Mobile No'] || '');
          const whatsapp = `https://wa.me/${phone}?text=${encodeURIComponent(`Hi ${item.Name || ''}, your request ${id} is being reviewed. We will send your personalised quotation shortly.`)}`;
          return <article key={id} className="bg-white border rounded-2xl p-5">
            <div className="flex flex-wrap justify-between gap-3"><div><h2 className="font-bold">{item.Name || 'Unnamed customer'}</h2><p className="text-sm text-gray-500">{id} · {item.Status || 'New Request'}</p></div><div className="flex gap-2"><button onClick={() => navigator.clipboard.writeText(item['Mobile No'] || '')} className="p-2 bg-gray-100 rounded-lg" title="Copy WhatsApp number"><Copy size={16} /></button><a href={whatsapp} target="_blank" rel="noopener noreferrer" className="p-2 bg-green-100 text-green-700 rounded-lg" title="Open WhatsApp"><ExternalLink size={16} /></a></div></div>
            <div className="grid md:grid-cols-2 gap-2 mt-4 text-sm"><p><b>Route:</b> {item.Pickup} → {item.Drop}</p><p><b>Date:</b> {item['Travel Date']} at {item['Pickup Time']}</p><p><b>Trip:</b> {item['Trip Type']}</p><p><b>Vehicle:</b> {item['Preferred Vehicle']} · {item.Passengers} passengers</p><p className="md:col-span-2"><b>Requirements:</b> {item['Special Requirements'] || 'None'}</p></div>
            <button onClick={() => setEditing(item)} className="mt-4 px-4 py-2 bg-primary text-white rounded-lg text-sm font-semibold">Update Request</button>
          </article>;
        })}</div>
      </section>
      {editing && <EditRequest booking={editing} token={token} onClose={() => setEditing(null)} onSaved={updated => { setBookings(current => current.map(item => item['Booking ID'] === updated['Booking ID'] ? updated : item)); setEditing(null); }} />}
    </main>
  );
}

function EditRequest({ booking, token, onClose, onSaved }: { booking: Booking; token: string; onClose: () => void; onSaved: (booking: Booking) => void }) {
  const [status, setStatus] = useState(booking.Status || 'New Request');
  const [quotation, setQuotation] = useState(booking.Quotation || '');
  const [notes, setNotes] = useState(booking['Admin Notes'] || '');
  const [error, setError] = useState('');
  const save = async () => {
    const response = await fetch('/api/admin-bookings', { method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ bookingId: booking['Booking ID'], status, quotation, notes }) });
    const data = await response.json();
    if (!response.ok || !data.success) { setError(data.error || 'Unable to save.'); return; }
    onSaved({ ...booking, Status: status, Quotation: quotation, 'Admin Notes': notes });
  };
  return <div className="fixed inset-0 z-30 bg-black/40 flex items-center justify-center p-4"><div className="bg-white rounded-2xl p-6 w-full max-w-lg space-y-4"><h2 className="text-xl font-bold">Update {booking['Booking ID']}</h2><select value={status} onChange={event => setStatus(event.target.value)} className="w-full border rounded-lg p-3">{STATUSES.map(item => <option key={item}>{item}</option>)}</select><textarea value={quotation} onChange={event => setQuotation(event.target.value)} placeholder="Private quotation (not published)" rows={3} className="w-full border rounded-lg p-3" /><textarea value={notes} onChange={event => setNotes(event.target.value)} placeholder="Internal notes" rows={3} className="w-full border rounded-lg p-3" />{error && <p className="text-red-600 text-sm">{error}</p>}<div className="flex justify-end gap-2"><button onClick={onClose} className="px-4 py-2 bg-gray-100 rounded-lg">Cancel</button><button onClick={() => void save()} className="px-4 py-2 bg-primary text-white rounded-lg">Save</button></div></div></div>;
}
