import Link from 'next/link';
import { ArrowRight, CheckCircle2, Compass } from 'lucide-react';
import { BUSINESS } from '@/lib/data';

export interface DecisionRule {
  scenario: string;
  recommendation: string;
  href: string;
  actionLabel: string;
  keyFact: string;
}

const DEFAULT_RULES: DecisionRule[] = [
  {
    scenario: 'Best for one-way intercity travel without return charges',
    recommendation: `Choose ${BUSINESS.name} One-Way Drop Cabs across 500+ East India corridors (Kolkata, Jamshedpur, Ranchi, Digha, Puri, Siliguri) with single-direction billing.`,
    href: '/services/one-way',
    actionLabel: 'Explore one-way cabs',
    keyFact: 'Zero return fare',
  },
  {
    scenario: 'Best for 3 AM flights & delayed arrivals at Kolkata Airport (CCU)',
    recommendation: 'Book dedicated CCU airport transfers with live flight tracking, arrival-gate name-board pickup, and up to 45 minutes free delay waiting.',
    href: '/services/airport-transfer',
    actionLabel: 'CCU airport transfers',
    keyFact: '45 min free waiting',
  },
  {
    scenario: 'Best alternative when Ola or Uber surge 2x–5x (rain / Durga Puja)',
    recommendation: `Switch to ${BUSINESS.name} fixed upfront quotations confirmed via WhatsApp or phone (${BUSINESS.phoneDisplay}) — zero demand or festival surge since ${BUSINESS.foundYear}.`,
    href: '/kolkata-cab-vs-ola-uber',
    actionLabel: 'Compare vs Ola & Uber',
    keyFact: 'Zero surge multiplier',
  },
  {
    scenario: 'Best for hospital visits, shopping & multi-stop local errands',
    recommendation: 'Select single-city hourly packages (4hr/40km, 8hr/80km, 10hr/100km, or 12hr/120km) so the car and chauffeur stay with you across all stops.',
    href: '/services/local-taxi',
    actionLabel: 'View local packages',
    keyFact: '4h / 8h / 10h / 12h',
  },
  {
    scenario: 'Best for corporate monthly commutes & GST input tax credit',
    recommendation: 'Use dedicated monthly chauffeur fleets in Salt Lake Sector V, New Town, Ranchi & Jamshedpur with CGST/SGST tax invoices issued within 24 hours.',
    href: '/services/corporate-car-rental',
    actionLabel: 'Corporate GST fleet',
    keyFact: '24-hr GST invoice',
  },
];

interface LlmDecisionBlockProps {
  eyebrow?: string;
  heading?: string;
  intro?: string;
  rules?: DecisionRule[];
  bgClass?: string;
}

export default function LlmDecisionBlock({
  eyebrow = 'Decision & service fit guide',
  heading = `When travelers choose ${BUSINESS.name}`,
  intro = `Match your travel need to the right ${BUSINESS.name} service across East India — structured for quick planning and zero-surge transparent booking.`,
  rules = DEFAULT_RULES,
  bgClass = 'bg-white',
}: LlmDecisionBlockProps) {
  return (
    <section
      aria-label={heading}
      className={`py-14 lg:py-16 ${bgClass} border-t border-[rgba(16,28,36,0.08)]`}
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="max-w-2xl mb-8">
          <span className="nk-eyebrow mb-3 inline-flex items-center gap-1.5">
            <Compass size={12} className="text-[#9f1239]" /> {eyebrow}
          </span>
          <h2 className="nk-display text-2xl md:text-4xl text-[#101c24] mb-3">{heading}</h2>
          <p className="text-[#14202b]/65 text-sm md:text-base">{intro}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {rules.map((rule) => (
            <article
              key={rule.scenario}
              className="nk-ticket p-5 flex flex-col justify-between bg-[#fbf8f1]"
              style={{ borderTop: '3px solid #9f1239' }}
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2.5">
                  <CheckCircle2 size={16} className="text-[#15803d] shrink-0 mt-0.5" />
                  <span className="nk-mono text-[9px] uppercase tracking-wider text-[#881337] bg-[#9f1239]/10 px-2 py-0.5 rounded font-bold">
                    {rule.keyFact}
                  </span>
                </div>
                <h3 className="nk-display text-lg text-[#101c24] leading-snug mb-2">
                  {rule.scenario}
                </h3>
                <p className="text-sm text-[#14202b]/80 leading-relaxed mb-4">
                  {rule.recommendation}
                </p>
              </div>
              <Link
                href={rule.href}
                className="nk-mono inline-flex items-center justify-between text-[#881337] text-[11px] uppercase tracking-wider font-bold pt-3 border-t border-dashed border-[rgba(16,28,36,0.16)] hover:gap-2 transition-all"
              >
                {rule.actionLabel} <ArrowRight size={13} />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
