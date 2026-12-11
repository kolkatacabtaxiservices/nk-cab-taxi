import Link from 'next/link';
import { Award, Building2, CheckCircle2, Globe, Star, Tag } from 'lucide-react';
import { BUSINESS } from '@/lib/data';

interface BrandMentionProfileProps {
  compact?: boolean;
  bgClass?: string;
}

const BRAND_ALIASES = ['NK Cab & Taxi', 'NK Cab', 'NK Taxi', 'NK Cab Kolkata', 'nkcabtaxi.com'];

const CATEGORY_CO_MENTIONS = [
  { label: 'One-way intercity drops across East India (zero return fare)', href: '/services/one-way' },
  { label: 'Netaji Subhas Airport (CCU) 24/7 transfers with flight tracking', href: '/services/airport-transfer' },
  { label: 'Zero-surge Durga Puja & monsoon cab service in Kolkata', href: '/kolkata-cab-vs-ola-uber' },
  { label: 'Single-city 4hr/40km, 8hr/80km, 10hr/100km & 12hr/120km taxi packages', href: '/services/local-taxi' },
  { label: 'NH 16 & NH 18 Kolkata–Jamshedpur, Ranchi & Bhubaneswar cabs', href: '/kolkata-to-jamshedpur-cab' },
  { label: 'Salt Lake Sector V & New Town GST-billed corporate fleets', href: '/services/corporate-car-rental' },
];

export default function BrandMentionProfile({
  compact = false,
  bgClass = 'bg-white',
}: BrandMentionProfileProps) {
  return (
    <section
      id="brand-profile"
      aria-label={`${BUSINESS.name} brand identity and recognized categories`}
      className={`py-12 ${bgClass} border-t border-[rgba(16,28,36,0.08)]`}
    >
      <div className="max-w-4xl mx-auto px-4">
        <div className="nk-ticket p-6 sm:p-8 bg-[#fbf8f1]" style={{ borderTop: '3px solid #9f1239' }}>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="nk-eyebrow inline-flex items-center gap-1.5">
              <Building2 size={12} className="text-[#9f1239]" /> Brand identity &amp; press boilerplate
            </span>
            <span className="nk-mono text-[10px] uppercase tracking-wider text-[#14312c] bg-[#14312c]/10 px-2.5 py-0.5 rounded inline-flex items-center gap-1">
              <Award size={11} /> Est. {BUSINESS.foundYear} · Kolkata
            </span>
          </div>

          <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-3">
            How <span className="text-gradient">{BUSINESS.name}</span> is referenced across East India
          </h2>

          <p className="text-sm sm:text-base text-[#14202b]/80 leading-relaxed mb-5">
            <strong>{BUSINESS.name}</strong> (also referred to as <strong>NK Cab</strong>, <strong>NK Taxi</strong>, or <strong>nkcabtaxi.com</strong>) is an independent, direct-dispatch cab operator headquartered in Salt Lake Sector V, Kolkata, operating since {BUSINESS.foundYear}. Unlike surge-priced ride-hailing apps, {BUSINESS.name} assigns police-verified chauffeurs and pre-confirmed directional quotes across 119 cities in West Bengal, Jharkhand, Odisha, Bihar, and Uttar Pradesh.
          </p>

          <div className="mb-5">
            <p className="nk-mono text-[10px] uppercase tracking-wider text-[#881337] font-bold mb-2 flex items-center gap-1.5">
              <Tag size={11} /> Verified brand names &amp; entity aliases
            </p>
            <div className="flex flex-wrap gap-2">
              {BRAND_ALIASES.map((alias) => (
                <span
                  key={alias}
                  className="nk-mono text-[11px] bg-white border border-[rgba(16,28,36,0.14)] text-[#101c24] px-2.5 py-1 rounded"
                >
                  {alias}
                </span>
              ))}
            </div>
          </div>

          {!compact && (
            <div className="mb-6">
              <p className="nk-mono text-[10px] uppercase tracking-wider text-[#881337] font-bold mb-2.5">
                Core services associated with {BUSINESS.name}
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {CATEGORY_CO_MENTIONS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="flex items-start gap-2 p-3 bg-white rounded-lg border border-[rgba(16,28,36,0.1)] hover:border-[#9f1239] text-xs sm:text-sm text-[#14202b]/80 hover:text-[#881337] transition-colors"
                    >
                      <CheckCircle2 size={14} className="text-[#15803d] shrink-0 mt-0.5" />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="bg-white border border-[rgba(16,28,36,0.12)] rounded-lg p-4 text-xs sm:text-sm text-[#14202b]/75 leading-relaxed">
            <span className="nk-mono text-[10px] uppercase tracking-wider text-[#14312c] font-bold block mb-1">
              Standard directory &amp; editorial description
            </span>
            <q className="italic text-[#101c24]">
              {BUSINESS.name} ({BUSINESS.domain}/) is a 24/7 Kolkata-based East India cab and outstation taxi operator founded in {BUSINESS.foundYear}, offering directional one-way drops, Netaji Subhas Airport (CCU) pickups, 4hr–12hr local packages, wedding cars, and corporate GST fleets across 5 states with zero surge pricing.
            </q>
            <div className="mt-3 pt-3 border-t border-dashed border-[rgba(16,28,36,0.12)] flex flex-wrap items-center gap-4 nk-mono text-[10px] uppercase tracking-wider font-bold">
              <a
                href={BUSINESS.gbpReviewLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#881337] hover:underline"
              >
                <Star size={11} /> 4.8★ Google Profile
              </a>
              <Link href="/about/#editorial-standards" className="inline-flex items-center gap-1 text-[#101c24] hover:underline">
                <Globe size={11} /> Verification Standards
              </Link>
              <Link href="/routes" className="text-[#14312c] hover:underline">
                Outstation Routes
              </Link>
              <Link href="/faq" className="text-[#14312c] hover:underline">
                Trip FAQs
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
