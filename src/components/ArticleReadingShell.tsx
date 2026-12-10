'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Copy, ListFilter, Sparkles } from 'lucide-react';
import { trackAiEvent } from '@/lib/aiAnalytics';

export interface TocItem {
  id: string;
  text: string;
}

interface ArticleReadingShellProps {
  tocItems: TocItem[];
  shareUrl: string;
  articleTitle: string;
  wordCount: number;
  readTime: string;
  children: React.ReactNode;
}

export default function ArticleReadingShell({
  tocItems,
  shareUrl,
  articleTitle,
  wordCount,
  readTime,
  children,
}: ArticleReadingShellProps) {
  const articleRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState<string>(tocItems[0]?.id || '');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const updateProgress = () => {
      const el = articleRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(el.offsetHeight - window.innerHeight * 0.65, 1);
      const scrolled = Math.min(Math.max(-rect.top + 120, 0), total);
      setProgress(Math.round((scrolled / total) * 100));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  useEffect(() => {
    if (tocItems.length === 0 || typeof IntersectionObserver === 'undefined') return;
    const headings = tocItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-18% 0px -65% 0px', threshold: 0 }
    );

    for (const h of headings) observer.observe(h);
    return () => observer.disconnect();
  }, [tocItems]);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard?.writeText(shareUrl);
      setCopied(true);
      trackAiEvent('sxo_guide_copy_link', { title: articleTitle.slice(0, 80) });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable
    }
  };

  return (
    <>
      {/* Top fixed reading progress bar */}
      <div
        role="progressbar"
        aria-label="Article reading progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
        className="fixed top-0 left-0 right-0 h-[3px] bg-transparent z-[60] pointer-events-none"
      >
        <div
          className="h-full bg-gradient-to-r from-[#9f1239] via-[#f59e0b] to-[#9f1239] transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div ref={articleRef} className="grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] gap-8 lg:gap-12 items-start">
        {/* Sticky Desktop Content Rail */}
        <aside className="hidden lg:block lg:sticky lg:top-24 space-y-4">
          <div className="nk-ticket p-4 bg-[#fbf8f1]" style={{ borderTop: '3px solid #9f1239' }}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="nk-mono text-[10px] uppercase tracking-wider text-[#881337] font-bold inline-flex items-center gap-1.5">
                <ListFilter size={12} /> In this guide
              </span>
              <span className="nk-mono text-[10px] text-[#14202b]/55 font-semibold">
                {progress}%
              </span>
            </div>
            <div className="w-full h-1.5 bg-[rgba(16,28,36,0.08)] rounded-full overflow-hidden mb-3">
              <div
                className="h-full bg-[#9f1239] transition-[width] duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>

            {tocItems.length > 0 && (
              <nav aria-label="In this guide">
                <ol className="space-y-1 text-xs">
                  {tocItems.map((item, idx) => {
                    const isCurrent = activeId === item.id;
                    return (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className={`flex items-baseline gap-2 px-2 py-1.5 rounded transition-colors ${
                            isCurrent
                              ? 'bg-[#9f1239]/10 text-[#881337] font-bold border-l-2 border-[#9f1239]'
                              : 'text-[#14202b]/70 hover:text-[#101c24] hover:bg-white'
                          }`}
                        >
                          <span className="nk-mono text-[10px] text-[#9f1239] shrink-0">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="leading-snug">{item.text.replace(/\*\*/g, '')}</span>
                        </a>
                      </li>
                    );
                  })}
                </ol>
              </nav>
            )}

            <div className="mt-4 pt-3 border-t border-dashed border-[rgba(16,28,36,0.14)] flex items-center justify-between text-[10px] nk-mono text-[#14202b]/55">
              <span>{wordCount.toLocaleString()} words</span>
              <span>{readTime}</span>
            </div>
          </div>

          <div className="nk-ticket p-4 bg-white space-y-2.5">
            <p className="nk-mono text-[10px] uppercase tracking-wider text-[#881337] font-bold flex items-center gap-1.5">
              <Sparkles size={12} /> Quick actions
            </p>
            <a
              href="#booking-form"
              className="nk-mono w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 btn-primary text-[11px] uppercase tracking-wider"
            >
              Get 2-Min Quote <ArrowRight size={12} />
            </a>
            <button
              type="button"
              onClick={handleCopyUrl}
              className="nk-mono w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-[#fbf8f1] hover:bg-white border border-[rgba(16,28,36,0.16)] rounded-lg text-[10px] uppercase tracking-wider font-semibold text-[#101c24] transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check size={12} className="text-[#1f8a54]" /> Link copied
                </>
              ) : (
                <>
                  <Copy size={12} /> Copy guide link
                </>
              )}
            </button>
          </div>
        </aside>

        {/* Main Content Column */}
        <div className="min-w-0">{children}</div>
      </div>
    </>
  );
}
