import { Metadata } from 'next';
import Link from 'next/link';
import { Home, Phone, Route, Car, ArrowRight } from 'lucide-react';
import { BUSINESS } from '@/lib/data';

export const metadata: Metadata = {
  title: `Page Not Found | ${BUSINESS.name}`,
  description: `The page you wanted is not available right now. Explore our cab services and popular routes, or get in touch with us at ${BUSINESS.phone} for help.`,
  robots: { index: false, follow: true },
};

export default function NotFound() {
  const links = [
    { href: '/', icon: <Home size={20} />, title: 'Go to homepage', sub: 'Return to the main page' },
    { href: '/contact', icon: <Phone size={20} />, title: 'Get in touch', sub: 'Book a cab or ask a question' },
    { href: '/services/outstation', icon: <Route size={20} />, title: 'View services', sub: 'See all available cab services' },
    { href: '/fleet', icon: <Car size={20} />, title: 'Explore fleet', sub: 'Look at our car options' },
  ];

  return (
    <section className="min-h-[75vh] flex items-center justify-center py-20 bg-[#f4efe6]">
      <div className="max-w-2xl mx-auto px-4 text-center">
        <span className="nk-eyebrow mb-4">Error 404</span>
        <p className="nk-display text-[7rem] md:text-[9rem] leading-none text-[#101c24] mb-2">404</p>
        <div className="nk-rule max-w-xs mx-auto mb-6" />
        <h1 className="nk-display text-2xl md:text-4xl text-[#101c24] mb-4">This page could not be found</h1>
        <p className="text-[#14202b]/60 mb-8 text-base max-w-md mx-auto">
          The page you requested has likely moved or no longer exists. No worries — our team is still ready to arrange your cab booking right away.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 text-left">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="nk-ticket group p-4 flex items-center gap-3 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_rgba(16,28,36,0.1)] transition-all">
              <span className="w-10 h-10 bg-[#101c24] text-white rounded grid place-items-center shrink-0 group-hover:bg-[#9f1239] transition-colors">{l.icon}</span>
              <span className="flex-1">
                <span className="nk-display block text-[#101c24] text-base group-hover:text-[#881337] transition-colors">{l.title}</span>
                <span className="nk-mono block text-[10px] uppercase tracking-wider text-[#14202b]/45 mt-0.5">{l.sub}</span>
              </span>
              <ArrowRight size={15} className="text-[#9f1239] group-hover:translate-x-1 transition-transform" />
            </Link>
          ))}
        </div>

        <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center gap-2 px-7 py-4 btn-primary text-sm uppercase tracking-wider">
          <Phone size={18} /> Call {BUSINESS.phoneDisplay} to book
        </a>
      </div>
    </section>
  );
}