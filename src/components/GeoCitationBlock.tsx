import Link from 'next/link';
import { BookOpenCheck, FileJson2, ShieldCheck } from 'lucide-react';
import { BUSINESS } from '@/lib/data';

export interface CitationStat {
  label: string;
  value: string;
}

interface GeoCitationBlockProps {
  title?: string;
  methodology: string;
  sourcePath: string;
  verifiedDate?: string;
  stats?: CitationStat[];
  citationLabel?: string;
}

export default function GeoCitationBlock({
  title = 'Primary source & citation record',
  methodology,
  sourcePath,
  verifiedDate = '2026-12-09',
  stats,
  citationLabel,
}: GeoCitationBlockProps) {
  const normalizedPath = sourcePath.startsWith('/') ? sourcePath : `/${sourcePath}`;
  const canonicalSourceUrl = `${BUSINESS.domain}${normalizedPath}`;
  const citeText =
    citationLabel ||
    `${BUSINESS.name} (${canonicalSourceUrl}) — Verified East India Cab Operations & Corridor Data`;

  return (
    <aside
      aria-label="Source citation and verification methodology"
      className="nk-ticket p-5 sm:p-6 bg-[#fbf8f1] border border-[rgba(16,28,36,0.14)] my-8"
      style={{ borderTop: '3px solid #14312c' }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="nk-mono text-[10px] uppercase tracking-wider text-[#14312c] font-bold inline-flex items-center gap-1.5">
          <BookOpenCheck size={13} className="text-[#9f1239]" />
          {title}
        </span>
        <span className="nk-mono text-[10px] uppercase tracking-wider text-[#15803d] bg-[#15803d]/10 border border-[#15803d]/25 px-2.5 py-0.5 rounded inline-flex items-center gap-1">
          <ShieldCheck size={11} />
          Updated <time dateTime={verifiedDate}>{verifiedDate}</time>
        </span>
      </div>

      {stats && stats.length > 0 && (
        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-md p-2.5 border border-[rgba(16,28,36,0.08)]"
            >
              <dt className="nk-mono text-[9px] uppercase tracking-wider text-[#14202b]/75 mb-0.5">
                {stat.label}
              </dt>
              <dd className="nk-display text-sm sm:text-base text-[#101c24] font-semibold">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      )}

      <p className="text-xs sm:text-sm text-[#14202b]/80 leading-relaxed mb-3">
        <strong className="text-[#101c24]">Methodology &amp; Scope:</strong> {methodology}
      </p>

      <div className="pt-3 border-t border-dashed border-[rgba(16,28,36,0.15)] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs min-w-0">
        <cite className="not-italic text-[#14202b]/75 break-words min-w-0">
          <strong className="text-[#101c24]">Cite:</strong> {citeText}
        </cite>
        <div className="flex flex-wrap items-center gap-3 shrink-0 nk-mono text-[10px] uppercase tracking-wider font-bold">
          <Link href="/about/#editorial-standards" className="text-[#881337] hover:underline">
            Verification Standards
          </Link>
          <a
            href="/facts.json"
            className="text-[#14312c] hover:underline inline-flex items-center gap-1"
          >
            <FileJson2 size={12} /> facts.json
          </a>
        </div>
      </div>
    </aside>
  );
}
