import { CheckCircle2, ShieldCheck } from 'lucide-react';

export interface TakeawayItem {
  label: string;
  value: string;
}

interface AioKeyTakeawaysProps {
  title?: string;
  items: TakeawayItem[];
  verifiedDate?: string;
}

export default function AioKeyTakeaways({
  title = 'Key takeaways at a glance',
  items,
  verifiedDate,
}: AioKeyTakeawaysProps) {
  if (!items || items.length === 0) return null;

  return (
    <aside
      aria-label={title}
      className="nk-ticket p-5 bg-white border border-[rgba(16,28,36,0.12)] mb-8"
      style={{ borderTop: '3px solid #9f1239' }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <h2 className="nk-display text-lg sm:text-xl text-[#101c24]">{title}</h2>
        <span className="nk-mono text-[10px] uppercase tracking-wider text-[#1f8a54] bg-[#1f8a54]/10 border border-[#1f8a54]/25 px-2.5 py-0.5 rounded inline-flex items-center gap-1">
          <ShieldCheck size={11} />
          Verified operations data
          {verifiedDate && (
            <>
              {' · '}
              <time dateTime={verifiedDate}>{verifiedDate}</time>
            </>
          )}
        </span>
      </div>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {items.map((item) => (
          <li
            key={item.label}
            className="flex items-start gap-2.5 p-3 rounded-lg bg-[#fbf8f1] border border-[rgba(16,28,36,0.08)] text-sm text-[#14202b]/80 leading-relaxed"
          >
            <CheckCircle2 size={15} className="text-[#9f1239] shrink-0 mt-0.5" />
            <span className="min-w-0">
              <strong className="text-[#101c24] block text-xs uppercase tracking-wide nk-mono mb-0.5">
                {item.label}
              </strong>
              <span>{item.value}</span>
            </span>
          </li>
        ))}
      </ul>
    </aside>
  );
}
