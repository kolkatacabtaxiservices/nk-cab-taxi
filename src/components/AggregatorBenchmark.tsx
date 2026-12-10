import { CheckCircle, ShieldAlert } from 'lucide-react';
import { BUSINESS } from '@/lib/data';

interface AggregatorBenchmarkProps {
  heading?: string;
  subheading?: string;
}

const BENCHMARK_ROWS = [
  {
    factor: 'Garage-to-Garage Extra KM',
    nk: 'Point-to-point pickup billing — you never pay from an external depot',
    aggregators: 'Frequently charges garage-to-garage km on local & round-trip slabs',
    apps: 'Not applicable (limited outstation support)',
  },
  {
    factor: 'Last-Minute Driver Cancellation',
    nk: 'Token-locked operator dispatch — zero cancellation once car is assigned',
    aggregators: 'Open marketplace brokers occasionally cancel 1–2 hrs before pickup',
    apps: 'High cancellation rate during rain, midnight & long-distance drops',
  },
  {
    factor: 'Mid-Trip Toll & Border Cash Disputes',
    nk: 'FASTag tolls & state border permits flagged cleanly before ignition',
    aggregators: 'Drivers sometimes dispute toll/state-tax exclusions mid-journey',
    apps: 'Variable toll estimation + peak demand surges mid-route',
  },
  {
    factor: 'Vehicle Class Guarantee',
    nk: 'Locked model tier (Dzire, Ertiga, Innova Crysta, Tempo) — zero downgrades',
    aggregators: 'Partner fleet age & AC quality can vary across unvetted vendors',
    apps: 'Smaller hatchbacks / aged fleet often substituted',
  },
  {
    factor: 'Escalation & Refund Support',
    nk: `Direct human dispatch (${BUSINESS.phoneDisplay}) — zero bots or voucher traps`,
    aggregators: 'Multi-level ticket queues; cancellations often return app vouchers',
    apps: 'Automated chat support with delayed human escalation',
  },
];

export default function AggregatorBenchmark({
  heading = 'NK Cab & Taxi vs Outstation Aggregators & Ride Apps',
  subheading = 'How direct Kolkata operator dispatch avoids the common billing disputes and cancellations reported on mass aggregator marketplaces.',
}: AggregatorBenchmarkProps) {
  return (
    <div className="nk-ticket p-5 sm:p-6 bg-white" style={{ borderTop: '3px solid #9f1239' }}>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
        <span className="nk-eyebrow">
          <ShieldAlert size={12} className="inline mr-1" /> Competitor Reality Check
        </span>
        <span className="nk-mono text-[10px] uppercase tracking-wider text-[#881337] font-bold">
          Direct Operator Advantage
        </span>
      </div>

      <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-2">{heading}</h2>
      <p className="text-sm text-[#14202b]/70 mb-5">{subheading}</p>

      <div className="overflow-x-auto nk-ticket">
        <table className="w-full min-w-[600px] border-collapse text-sm">
          <thead>
            <tr className="bg-[#101c24] text-white">
              <th className="px-4 py-3 text-left nk-mono text-[10px] uppercase tracking-wider font-semibold">
                Travel Pain Point
              </th>
              <th className="px-4 py-3 text-left nk-mono text-[10px] uppercase tracking-wider font-semibold bg-[#9f1239]">
                {BUSINESS.name} (Direct)
              </th>
              <th className="px-4 py-3 text-left nk-mono text-[10px] uppercase tracking-wider font-semibold">
                Outstation Brokers (Savaari / Gozo / CabBazar)
              </th>
              <th className="px-4 py-3 text-left nk-mono text-[10px] uppercase tracking-wider font-semibold">
                App Cabs (Ola / Uber)
              </th>
            </tr>
          </thead>
          <tbody>
            {BENCHMARK_ROWS.map((row, idx) => (
              <tr key={row.factor} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#fbf8f1]'}>
                <td className="px-4 py-3 font-semibold text-[#101c24] border-t border-[rgba(16,28,36,0.08)]">
                  {row.factor}
                </td>
                <td className="px-4 py-3 bg-[#1f8a54]/10 text-[#101c24] border-t border-[rgba(16,28,36,0.08)]">
                  <span className="flex items-start gap-1.5 text-xs sm:text-sm font-medium">
                    <CheckCircle size={14} className="text-[#1f8a54] shrink-0 mt-0.5" />
                    <span>{row.nk}</span>
                  </span>
                </td>
                <td className="px-4 py-3 text-xs sm:text-sm text-[#14202b]/70 border-t border-[rgba(16,28,36,0.08)]">
                  {row.aggregators}
                </td>
                <td className="px-4 py-3 text-xs sm:text-sm text-[#14202b]/60 border-t border-[rgba(16,28,36,0.08)]">
                  {row.apps}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
