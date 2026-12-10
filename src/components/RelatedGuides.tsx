import Link from 'next/link';
import { ArrowRight, BookOpen, Clock } from 'lucide-react';
import type { BlogEntry } from '@/lib/topicalClusters';

interface RelatedGuidesProps {
  guides: BlogEntry[];
  eyebrow?: string;
  heading?: string;
  bgClass?: string;
}

export default function RelatedGuides({
  guides,
  eyebrow = 'Travel guides',
  heading = 'In-depth route & booking guides',
  bgClass = 'bg-[#f4efe6]',
}: RelatedGuidesProps) {
  if (!guides || guides.length === 0) return null;

  return (
    <section className={`py-12 lg:py-16 ${bgClass} border-t border-[rgba(16,28,36,0.08)]`} aria-label={heading}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="nk-eyebrow mb-2">{eyebrow}</span>
            <h2 className="nk-display text-2xl md:text-3xl text-[#101c24]">{heading}</h2>
          </div>
          <Link
            href="/blog"
            className="nk-mono inline-flex items-center gap-1.5 text-[#881337] text-xs uppercase tracking-wider font-bold hover:gap-2.5 transition-all"
          >
            All travel guides <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {guides.map((guide) => (
            <Link
              key={guide.slug}
              href={`/blog/${guide.slug}`}
              prefetch={false}
              className="nk-ticket group p-5 flex flex-col justify-between hover:-translate-y-0.5 hover:shadow-[5px_5px_0_rgba(16,28,36,0.12)] transition-all"
              style={{ borderTop: '3px solid #9f1239' }}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="nk-mono text-[10px] uppercase tracking-wider text-[#881337] bg-[#9f1239]/10 border border-[#9f1239]/25 px-2 py-0.5 rounded inline-flex items-center gap-1">
                    <BookOpen size={10} /> {guide.category}
                  </span>
                  <span className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/75 inline-flex items-center gap-1">
                    <Clock size={10} /> {guide.readTime}
                  </span>
                </div>
                <h3 className="nk-display text-lg text-[#101c24] mb-2 group-hover:text-[#881337] transition-colors line-clamp-2">
                  {guide.title}
                </h3>
                <p className="text-sm text-[#14202b]/65 line-clamp-2">{guide.description}</p>
              </div>
              <span className="nk-mono inline-flex items-center gap-1.5 text-[#881337] text-[11px] uppercase tracking-wider font-bold mt-4 pt-3 border-t border-dashed border-[rgba(16,28,36,0.16)] group-hover:gap-2 transition-all">
                Read guide <ArrowRight size={13} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
