import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin, Clock, ArrowRight, ArrowUpRight } from 'lucide-react';
import { BUSINESS } from '@/lib/data';
import { getPopularRoutes } from '@/lib/routeData';

export default async function Footer() {
  const popularRoutes = await getPopularRoutes(10);

  const wbCities = [
    { name: 'Kolkata', href: '/west-bengal/kolkata' },
    { name: 'Siliguri', href: '/west-bengal/siliguri' },
    { name: 'Darjeeling', href: '/west-bengal/darjeeling' },
    { name: 'Durgapur', href: '/west-bengal/durgapur' },
    { name: 'Asansol', href: '/west-bengal/asansol' },
    { name: 'Kharagpur', href: '/west-bengal/kharagpur' },
    { name: 'Haldia', href: '/west-bengal/haldia' },
    { name: 'Malda', href: '/west-bengal/malda' },
    { name: 'Bardhaman', href: '/west-bengal/bardhaman' },
    { name: 'Kalyani', href: '/west-bengal/kalyani' },
    { name: 'Shantiniketan', href: '/west-bengal/bolpur-shantiniketan' },
    { name: 'Digha', href: '/west-bengal/digha' },
    { name: 'Cooch Behar', href: '/west-bengal/cooch-behar' },
    { name: 'Murshidabad', href: '/west-bengal/murshidabad' },
    { name: 'Bankura', href: '/west-bengal/bankura' },
    { name: 'Midnapore', href: '/west-bengal/midnapore' },
    { name: 'Barasat', href: '/west-bengal/barasat' },
    { name: 'Jalpaiguri', href: '/west-bengal/jalpaiguri' },
    { name: 'Krishnanagar', href: '/west-bengal/krishnanagar' },
  ];

  const kolkataAreas = [
    { name: 'Salt Lake Cab', href: '/kolkata/salt-lake' },
    { name: 'New Town Cab', href: '/kolkata/new-town' },
    { name: 'Howrah Cab', href: '/west-bengal/howrah' },
    { name: 'Dum Dum Airport Cab', href: '/kolkata/dum-dum' },
    { name: 'Park Street Cab', href: '/kolkata/park-street' },
    { name: 'Ballygunge Cab', href: '/kolkata/ballygunge' },
    { name: 'Esplanade Cab', href: '/kolkata/esplanade' },
    { name: 'Gariahat Cab', href: '/kolkata/gariahat' },
    { name: 'Barasat Cab', href: '/west-bengal/barasat' },
    { name: 'Tollygunge Cab', href: '/kolkata/tollygunge' },
    { name: 'Jadavpur Cab', href: '/kolkata/jadavpur' },
    { name: 'Behala Cab', href: '/kolkata/behala' },
  ];

  const otherStateCities = [
    { name: 'Ranchi', href: '/jharkhand/ranchi' },
    { name: 'Jamshedpur', href: '/jharkhand/jamshedpur' },
    { name: 'Dhanbad', href: '/jharkhand/dhanbad' },
    { name: 'Deoghar', href: '/jharkhand/deoghar' },
    { name: 'Bhubaneswar', href: '/odisha/bhubaneswar' },
    { name: 'Puri', href: '/odisha/puri' },
    { name: 'Cuttack', href: '/odisha/cuttack' },
    { name: 'Rourkela', href: '/odisha/rourkela' },
    { name: 'Patna', href: '/bihar/patna' },
    { name: 'Gaya', href: '/bihar/gaya' },
    { name: 'Varanasi', href: '/uttar-pradesh/varanasi' },
    { name: 'Prayagraj', href: '/uttar-pradesh/prayagraj' },
  ];

  const states = [
    { name: 'West Bengal', href: '/west-bengal' },
    { name: 'Jharkhand', href: '/jharkhand' },
    { name: 'Odisha', href: '/odisha' },
    { name: 'Bihar', href: '/bihar' },
    { name: 'UP', href: '/uttar-pradesh' },
  ];

  const footerColTitle = 'nk-mono text-[10px] uppercase tracking-[0.22em] text-[#fcd34d] mb-4 flex items-center gap-2';
  const footerLink = 'py-2 sm:py-1.5 text-sm sm:text-xs text-white/75 hover:text-[#fcd34d] transition-colors flex items-center gap-1.5';

  return (
    <footer className="bg-ink text-white/70">
      {/* Route-line top */}
      <div className="h-1 bg-gradient-to-r from-[#9f1239] via-[#f59e0b] to-[#9f1239]" />

      {/* Ticket CTA strip */}
      <div className="bg-pine border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="nk-eyebrow nk-eyebrow-light mb-2">Open 24 / 7 / 365</span>
              <p className="nk-display text-white text-2xl md:text-3xl">Ready to travel?</p>
              <p className="text-white/75 text-sm mt-1">Confirmation within 2 minutes · No app required · No surge</p>
            </div>
            <div className="flex gap-3 w-full md:w-auto">
              <a href={`tel:${BUSINESS.phone}`} className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3.5 btn-primary text-sm">
                <Phone size={16} /> {BUSINESS.phoneDisplay}
              </a>
              <a href={`${BUSINESS.whatsappLink}?text=${encodeURIComponent('Hi! I would like to book a cab.')}`} className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3.5 bg-[#15803d] hover:bg-[#166534] text-white rounded-lg font-bold text-sm transition-colors">
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand column */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <Image
                src="/logo-nav.webp"
                alt="NK Cab & Taxi — Kolkata Outstation, Airport & Local Cab Service"
                width={46}
                height={46}
                className="nk-logo-ring object-contain p-1"
              />
              <div>
                <span className="nk-monogram text-white text-lg block leading-none">
                  NK Cab <span className="text-[#fb7185]">&amp;</span> Taxi
                </span>
                <span className="nk-mono text-[#fcd34d] text-[9px] font-semibold uppercase tracking-[0.22em] block mt-1.5">
                  Taxi · Cab Service
                </span>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-6">
              East India&apos;s one-way drop specialist since {BUSINESS.foundYear}. You pay only for your direction. Police-verified drivers, AC fleet, quotations that never surge. Salt Lake Sector V, Kolkata.
            </p>
            <div className="space-y-3">
              <a href={`tel:${BUSINESS.phone}`} className="flex items-center gap-3 text-white/80 hover:text-[#fcd34d] transition-colors text-sm">
                <span className="w-8 h-8 bg-[#9f1239]/20 rounded flex items-center justify-center shrink-0"><Phone size={13} className="text-[#fb7185]" /></span>
                {BUSINESS.phoneDisplay}
              </a>
              <a href={`mailto:${BUSINESS.email}`} className="flex items-center gap-3 text-white/80 hover:text-[#fcd34d] transition-colors text-sm">
                <span className="w-8 h-8 bg-[#9f1239]/20 rounded flex items-center justify-center shrink-0"><Mail size={13} className="text-[#fb7185]" /></span>
                {BUSINESS.email}
              </a>
              <div className="flex items-start gap-3 text-white/70 text-sm">
                <span className="w-8 h-8 bg-[#9f1239]/20 rounded flex items-center justify-center shrink-0 mt-0.5"><MapPin size={13} className="text-[#fb7185]" /></span>
                <span>Salt Lake Sector V, Kolkata<br />West Bengal — 700091</span>
              </div>
              <div className="flex items-center gap-3 text-white/70 text-sm">
                <span className="w-8 h-8 bg-[#9f1239]/20 rounded flex items-center justify-center shrink-0"><Clock size={13} className="text-[#fb7185]" /></span>
                24/7, 365 Days a Year
              </div>
              <a href={BUSINESS.gbpReviewLink} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded text-xs font-semibold transition-all group">
                <span className="nk-mono text-[#f59e0b] font-bold">★ 4.8</span>
                <span>Review us on Google</span>
                <ArrowUpRight size={12} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>

            <div className="flex flex-wrap gap-1.5 mt-6">
              {states.map((s) => (
                <Link key={s.name} href={s.href} prefetch={false}
                  className="nk-mono px-2.5 py-1 bg-[#9f1239]/10 text-[#fcd34d] hover:bg-[#9f1239] hover:text-white transition-colors text-[10px] uppercase tracking-wider rounded border border-[#9f1239]/25">
                  {s.name}
                </Link>
              ))}
            </div>
          </div>

          {/* West Bengal Cities */}
          <div>
            <h3 className={footerColTitle}>
              <span className="w-4 h-[2px] bg-[#9f1239] inline-block" />
              West Bengal
            </h3>
            <div className="grid grid-cols-2 gap-x-3">
              {wbCities.map((city) => (
                <Link key={city.href} href={city.href} className={footerLink} prefetch={false}>
                  <ArrowRight size={10} className="shrink-0 text-[#fb7185]/70" />
                  {city.name}
                </Link>
              ))}
            </div>
            <Link href="/west-bengal" prefetch={false} className="inline-flex items-center gap-1 text-[#fcd34d] text-xs font-semibold mt-4 hover:gap-2 transition-all">
              View all WB cities <ArrowRight size={12} />
            </Link>
          </div>

          {/* Kolkata Areas + Other States */}
          <div>
            <h3 className={footerColTitle}>
              <span className="w-4 h-[2px] bg-[#9f1239] inline-block" />
              Kolkata Zones
            </h3>
            <div className="space-y-0.5 mb-3">
              {kolkataAreas.slice(0, 6).map((area) => (
                <Link key={area.href} href={area.href} className={footerLink} prefetch={false}>
                  <ArrowRight size={10} className="shrink-0 text-[#fb7185]/70" />
                  {area.name}
                </Link>
              ))}
            </div>
            <Link href="/kolkata" prefetch={false} className="inline-flex items-center gap-1 text-[#fcd34d] text-xs font-semibold mb-6 hover:gap-2 transition-all">
              All 12 Kolkata zones <ArrowRight size={12} />
            </Link>
            <h3 className={footerColTitle}>
              <span className="w-4 h-[2px] bg-[#f59e0b] inline-block" />
              Jharkhand · Odisha · Bihar · UP
            </h3>
            <div className="grid grid-cols-2 gap-x-3">
              {otherStateCities.map((city) => (
                <Link key={city.href} href={city.href} className={footerLink} prefetch={false}>
                  <ArrowRight size={10} className="shrink-0 text-[#fb7185]/70" />
                  {city.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Routes + Services */}
          <div>
            <h3 className={footerColTitle}>
              <span className="w-4 h-[2px] bg-[#9f1239] inline-block" />
              Top Routes
            </h3>
            <div className="space-y-0.5 mb-3">
              {popularRoutes.map((r) => {
                const href = r.slug === 'kolkata-to-jamshedpur'
                  ? '/kolkata-to-jamshedpur-cab'
                  : r.slug === 'jamshedpur-to-kolkata'
                    ? '/jamshedpur-to-kolkata-cab'
                    : `/routes/${r.slug}`;
                return (
                  <Link key={r.slug} href={href} className={footerLink} prefetch={false}>
                    <ArrowRight size={10} className="shrink-0 text-[#fb7185]/70" />
                    {r.fromName} → {r.toName}
                  </Link>
                );
              })}
            </div>
            <Link href="/routes" prefetch={false} className="inline-flex items-center gap-1 text-[#fcd34d] text-xs font-semibold mb-6 hover:gap-2 transition-all">
              Browse all outstation routes <ArrowRight size={12} />
            </Link>
            <h3 className={footerColTitle}>
              <span className="w-4 h-[2px] bg-[#f59e0b] inline-block" />
              Our Services
            </h3>
            <div className="space-y-0.5">
              {[
                ['Airport Transfer', '/services/airport-transfer'],
                ['Outstation Cab', '/services/outstation'],
                ['One-Way Cab', '/services/one-way'],
                ['Kolkata Local Taxi', '/services/local-taxi'],
                ['Wedding Car Rental', '/services/wedding-car-rental'],
                ['Corporate Cabs', '/services/corporate-car-rental'],
                ['Request a Quote', '/fare-chart'],
                ['FAQs', '/faq'],
                ['NK Cab vs Ola & Uber', '/kolkata-cab-vs-ola-uber'],
                ['About Us', '/about'],
                ['Contact', '/contact'],
              ].map(([name, href]) => (
                <Link key={href} href={href} className={footerLink} prefetch={false}>
                  <ArrowRight size={10} className="shrink-0 text-[#fb7185]/70" />
                  {name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 py-5">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
            <p className="nk-mono text-white/75 text-[11px] text-center tracking-wide">
              © {new Date().getFullYear()} NK Cab &amp; Taxi · Kolkata, West Bengal, India
            </p>
            <div className="nk-mono flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11px] uppercase tracking-wider text-white/75">
              <Link href="/about/#brand-profile" prefetch={false} className="hover:text-[#fcd34d] transition-colors">Brand Profile</Link>
              <a href="/llms.txt" className="hover:text-[#fcd34d] transition-colors">llms.txt</a>
              <a href="/facts.json" className="hover:text-[#fcd34d] transition-colors">facts.json</a>
              <Link href="/privacy-policy" prefetch={false} className="hover:text-[#fcd34d] transition-colors">Privacy</Link>
              <Link href="/terms" prefetch={false} className="hover:text-[#fcd34d] transition-colors">Terms</Link>
              <Link href="/sitemap.xml" prefetch={false} className="hover:text-[#fcd34d] transition-colors">Sitemap</Link>
              <a href="https://www.basant.me" target="_blank" rel="noopener noreferrer" className="hover:text-[#fcd34d] transition-colors">
                Crafted by Basant Kumar
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}