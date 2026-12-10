'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone, ChevronDown, ArrowUpRight } from 'lucide-react';
import { BUSINESS } from '@/lib/data';

const navigation = [
  { name: 'Home', href: '/' },
  {
    name: 'Services', href: '/services',
    children: [
      { name: 'Local Taxi', href: '/services/local-taxi' },
      { name: 'Outstation Cab', href: '/services/outstation' },
      { name: 'One-Way Taxi', href: '/services/one-way' },
      { name: 'Round Trip', href: '/services/round-trip' },
      { name: 'Airport Transfer', href: '/services/airport-transfer' },
      { name: 'Wedding Car Rental', href: '/services/wedding-car-rental' },
      { name: 'Corporate Car Rental', href: '/services/corporate-car-rental' },
    ],
  },
  {
    name: 'Tours', href: '/tours',
    children: [
      { name: 'Darjeeling Tour', href: '/tours/darjeeling-tour' },
      { name: 'Puri & Konark Tour', href: '/tours/puri-konark-tour' },
      { name: 'Sundarbans Safari', href: '/tours/sundarbans-tour' },
      { name: 'Varanasi & Ayodhya', href: '/tours/varanasi-ayodhya-tour' },
      { name: 'Bodh Gaya & Rajgir', href: '/tours/bodh-gaya-rajgir-tour' },
      { name: 'North Bengal Tour', href: '/tours/north-bengal-tour' },
      { name: 'Kolkata City Tour', href: '/tours/kolkata-city-tour' },
      { name: 'All Tours', href: '/tours' },
    ],
  },
  {
    name: 'Cities', href: '/west-bengal',
    children: [
      { name: 'Kolkata', href: '/west-bengal/kolkata' },
      { name: 'Howrah', href: '/west-bengal/howrah' },
      { name: 'Darjeeling', href: '/west-bengal/darjeeling' },
      { name: 'Siliguri', href: '/west-bengal/siliguri' },
      { name: 'Durgapur', href: '/west-bengal/durgapur' },
      { name: 'Ranchi', href: '/jharkhand/ranchi' },
      { name: 'Jamshedpur', href: '/jharkhand/jamshedpur' },
      { name: 'Bhubaneswar', href: '/odisha/bhubaneswar' },
      { name: 'Kolkata Zones', href: '/kolkata' },
      { name: 'Outstation Routes', href: '/routes' },
      { name: 'Browse All Cities', href: '/west-bengal' },
    ],
  },
  { name: 'Fleet', href: '/fleet' },
  { name: 'Fare', href: '/fare-chart' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
];

export default function Header() {
  const pathname = usePathname() || '/';
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const isActivePath = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      {/* ── Utility strip — ink, mono, wayfinding topline ── */}
      <div className="bg-ink text-white/75 text-[11px] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 h-8 flex items-center justify-between">
          <span className="nk-mono hidden sm:flex items-center gap-2 tracking-wider uppercase">
            <span className="inline-block w-1.5 h-1.5 bg-[#9f1239] animate-pulse" />
            Est. 2019 &nbsp;·&nbsp; Kolkata &nbsp;·&nbsp; {BUSINESS.hours}
          </span>
          <span className="nk-mono sm:hidden tracking-wider uppercase text-[10px]">NK Cab · 24/7</span>
          <span className="flex items-center gap-3">
            <span className="nk-mono hidden md:inline tracking-wider uppercase text-[#fcd34d]">No surge · ever</span>
            <a href={`tel:${BUSINESS.phone}`} className="nk-mono flex items-center gap-1.5 text-white hover:text-[#fcd34d] transition-colors">
              <Phone size={11} />
              <span className="tracking-wider">{BUSINESS.phoneDisplay}</span>
            </a>
          </span>
        </div>
      </div>

      {/* ── Main header — paper ── */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 border-b overflow-x-clip ${
          scrolled
            ? 'bg-[#f4efe6]/95 backdrop-blur-md border-[rgba(16,28,36,0.12)] shadow-[0_2px_0_rgba(16,28,36,0.06)]'
            : 'bg-[#f4efe6] border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-16 lg:h-[74px]">

            {/* Wordmark */}
            <Link href="/" prefetch={false} className="flex items-center gap-3 shrink-0 group">
              <Image
                src="/logo-nav.webp"
                alt="NK Cab & Taxi — Kolkata Outstation, Airport & Local Cab Service"
                width={46}
                height={46}
                className="nk-logo-ring object-contain p-1 group-hover:rotate-[-4px] transition-transform"
                priority
              />
              <span className="leading-none">
                <span className="nk-monogram block text-[#101c24] text-lg lg:text-xl">
                  NK Cab <span className="text-[#9f1239]">&amp;</span> Taxi
                </span>
                <span className="nk-mono block text-[#881337] text-[9px] font-semibold uppercase tracking-[0.22em] mt-1">
                  Outstation · Airport · Local
                </span>
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main navigation">
              {navigation.map((item) => {
                const active = isActivePath(item.href);
                const dropdownOpen = openDropdown === item.name;
                return (
                  <div
                    key={item.name}
                    className="relative"
                    onMouseEnter={() => item.children && setOpenDropdown(item.name)}
                    onMouseLeave={() => setOpenDropdown(null)}
                    onFocus={() => item.children && setOpenDropdown(item.name)}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                        setOpenDropdown(null);
                      }
                    }}
                  >
                    <Link
                      href={item.href}
                      prefetch={false}
                      aria-current={active ? 'page' : undefined}
                      aria-expanded={item.children ? dropdownOpen : undefined}
                      aria-haspopup={item.children ? 'true' : undefined}
                      className={`flex items-center gap-1 px-3 py-2 text-[13px] font-semibold relative group transition-colors uppercase tracking-wide ${
                        active ? 'text-[#881337]' : 'text-[#14202b] hover:text-[#881337]'
                      }`}
                    >
                      {item.name}
                      {item.children && (
                        <ChevronDown
                          size={12}
                          className={`transition-transform duration-200 ${dropdownOpen ? 'rotate-180 text-[#9f1239]' : 'text-[#14202b]/70'}`}
                        />
                      )}
                      <span
                        className={`absolute -bottom-0.5 left-3 right-3 h-[2px] bg-[#9f1239] transition-transform origin-left ${
                          active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                        }`}
                      />
                    </Link>

                    {item.children && dropdownOpen && (
                      <div className="absolute top-full left-0 pt-2 w-60 animate-fadeIn">
                        <div className="bg-white border border-[rgba(16,28,36,0.14)] rounded-xl shadow-[6px_6px_0_rgba(16,28,36,0.12)] overflow-hidden" style={{ borderTop: '3px solid #9f1239' }}>
                          <div className="nk-mono px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-[#14202b]/75 border-b border-[rgba(16,28,36,0.08)]">
                            {item.name}
                          </div>
                          <div className="py-1.5">
                            {item.children.map((child) => (
                              <Link
                                key={child.name}
                                href={child.href}
                                prefetch={false}
                                onClick={() => setOpenDropdown(null)}
                                aria-current={pathname === child.href ? 'page' : undefined}
                                className="flex items-center justify-between px-4 py-2 text-sm text-[#14202b] hover:text-[#881337] hover:bg-[#f4efe6] transition-colors font-medium"
                              >
                                {child.name}
                                <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100" />
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* CTA — desktop */}
            <div className="hidden lg:flex items-center gap-2.5">
              <a
                href={`${BUSINESS.whatsappLink}?text=${encodeURIComponent('Hi! I would like to book a cab.')}`}
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#14312c]/25 text-[#14312c] hover:bg-[#14312c] hover:text-white transition-all text-[13px] font-semibold"
              >
                WhatsApp
              </a>
              <a
                href={`tel:${BUSINESS.phone}`}
                className="flex items-center gap-2 px-5 py-2.5 btn-primary text-[13px]"
              >
                <Phone size={14} />
                Call Now
              </a>
            </div>

            {/* Mobile hamburger */}
            <button
              type="button"
              className="lg:hidden p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-md border border-[rgba(16,28,36,0.2)] text-[#101c24] hover:bg-white transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-[#f4efe6] border-t border-[rgba(16,28,36,0.12)] animate-slideDown max-h-[78vh] overflow-y-auto shadow-xl">
            <div className="max-w-7xl mx-auto px-4 py-3">
              {navigation.map((item) => (
                <div key={item.name} className="border-b border-[rgba(16,28,36,0.08)]">
                  <div className="flex items-center justify-between w-full">
                    <Link
                      href={item.href}
                      prefetch={false}
                      className="flex-1 px-2 py-3.5 text-[#101c24] font-semibold hover:text-[#881337] transition-colors text-sm uppercase tracking-wide"
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.name}
                    </Link>
                    {item.children && (
                      <button
                        type="button"
                        className="px-3 py-3.5 text-[#101c24] hover:text-[#881337] transition-colors"
                        onClick={() => setOpenDropdown(openDropdown === item.name ? null : item.name)}
                        aria-label={`Toggle ${item.name} submenu`}
                      >
                        <ChevronDown
                          size={16}
                          className={`transition-transform text-[#9f1239] ${openDropdown === item.name ? 'rotate-180' : ''}`}
                        />
                      </button>
                    )}
                  </div>
                  {item.children && openDropdown === item.name && (
                    <div className="pb-2 pl-4 space-y-0.5 border-l-2 border-[#9f1239]/40 ml-2">
                      {item.children.map((child) => (
                        <Link
                          key={child.name}
                          href={child.href}
                          prefetch={false}
                          onClick={() => setMobileOpen(false)}
                          className="block px-3 py-2 text-sm text-[#14202b]/70 hover:text-[#881337] hover:bg-white rounded transition-colors"
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {/* Mobile CTA */}
              <div className="pt-4 flex gap-2.5 pb-2">
                <a
                  href={`tel:${BUSINESS.phone}`}
                  className="flex-1 flex items-center justify-center gap-2 py-3 btn-primary text-sm"
                >
                  <Phone size={15} /> Call Now
                </a>
                <a
                  href={`${BUSINESS.whatsappLink}?text=${encodeURIComponent('Hi! I would like to book a cab.')}`}
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#14312c] text-white font-bold rounded-lg text-sm hover:bg-[#0b1216] transition-colors"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}