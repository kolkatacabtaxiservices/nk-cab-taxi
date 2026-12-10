'use client';

import { useId, useState } from 'react';
import { Plus, Minus, Phone, ArrowRight } from 'lucide-react';
import { BUSINESS } from '@/lib/data';

interface FAQ {
  question: string;
  answer: string;
  lang?: string; // e.g. 'hi' for Hindi FAQs — renders with lang="hi" to avoid mixed-language duplicate content signals
}

interface FAQSectionProps {
  faqs: FAQ[];
  title?: string;
}

export default function FAQSection({ faqs, title = 'Common Questions & Answers' }: FAQSectionProps) {
  const uid = useId();
  const [openIndices, setOpenIndices] = useState<Set<number>>(
    () => new Set(faqs.length > 1 ? [0, 1] : [0])
  );

  const allOpen = faqs.length > 0 && openIndices.size >= faqs.length;

  const toggleItem = (index: number) => {
    setOpenIndices((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  const toggleAll = () => {
    if (allOpen) {
      setOpenIndices(new Set());
    } else {
      setOpenIndices(new Set(faqs.map((_, idx) => idx)));
    }
  };

  return (
    <section className="py-10 md:py-14" id="faq-section" aria-label={title}>
      <div className="mb-8 md:mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="nk-eyebrow mb-3">Q &amp; A</span>
          <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] text-balance">{title}</h2>
        </div>
        {faqs.length > 2 && (
          <button
            type="button"
            onClick={toggleAll}
            className="nk-mono self-start sm:self-auto px-3.5 py-2 rounded-lg border border-[rgba(16,28,36,0.18)] bg-white hover:border-[#9f1239] text-[10px] uppercase tracking-wider font-semibold text-[#101c24] hover:text-[#881337] transition-colors cursor-pointer"
          >
            {allOpen ? 'Collapse all' : `Expand all (${faqs.length})`}
          </button>
        )}
      </div>

      <div className="max-w-3xl mx-auto space-y-2.5">
        {faqs.map((faq, i) => {
          const open = openIndices.has(i);
          const triggerId = `${uid}-q-${i}`;
          const panelId = `${uid}-a-${i}`;
          return (
            <div
              key={i}
              className={`rounded-xl border transition-colors ${
                open
                  ? 'border-[#9f1239]/35 bg-[#fff1f2]/50 shadow-[3px_3px_0_rgba(159,18,57,0.12)]'
                  : 'border-[rgba(16,28,36,0.12)] bg-white hover:border-[#9f1239]/25'
              }`}
            >
              <button
                id={triggerId}
                type="button"
                onClick={() => toggleItem(i)}
                aria-expanded={open}
                aria-controls={panelId}
                className="w-full flex items-center justify-between gap-3 sm:gap-4 px-4 py-3.5 sm:px-5 sm:py-4 text-left group cursor-pointer"
              >
                <span className="flex items-start gap-3 flex-1 min-w-0">
                  <span className={`nk-mono text-[11px] font-semibold shrink-0 mt-1 transition-colors ${open ? 'text-[#9f1239]' : 'text-[#14202b]/75'}`}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3
                    className={`m-0 font-semibold text-[15px] md:text-base leading-snug transition-colors ${open ? 'text-[#881337]' : 'text-[#14202b] group-hover:text-[#881337]'}`}
                    lang={faq.lang === 'hi' ? 'hi' : undefined}
                  >
                    {faq.question}
                  </h3>
                </span>
                <span className={`shrink-0 w-7 h-7 flex items-center justify-center rounded border transition-colors ${
                  open ? 'bg-[#9f1239] border-[#9f1239] text-white' : 'bg-[#fbf8f1] border-[rgba(16,28,36,0.2)] text-[#14202b]/75 group-hover:border-[#9f1239]'
                }`}>
                  {open ? <Minus size={14} /> : <Plus size={14} />}
                </span>
              </button>
              <div
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                className={`grid transition-all duration-300 ease-in-out ${
                  open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="pb-4 px-4 sm:px-5 pl-11 sm:pl-12">
                    <p
                      className="text-[#14202b]/75 text-sm leading-relaxed whitespace-pre-line"
                      lang={faq.lang === 'hi' ? 'hi' : undefined}
                    >
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Post-FAQ Conversion Bridge */}
      <div className="max-w-3xl mx-auto mt-8 nk-ticket p-4 sm:p-5 bg-[#fbf8f1] flex flex-col sm:flex-row sm:items-center justify-between gap-4" style={{ borderLeft: '4px solid #9f1239' }}>
        <div>
          <p className="nk-display text-base sm:text-lg text-[#101c24]">
            Need a confirmed fare or driver availability check?
          </p>
          <p className="text-xs text-[#14202b]/65 mt-0.5">
            Share your route and travel date for a 2-minute WhatsApp quote with zero surge.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 shrink-0">
          <a
            href="#booking-form"
            className="nk-mono inline-flex items-center gap-1.5 px-4 py-2.5 btn-primary text-[11px] uppercase tracking-wider"
          >
            Get 2-Min Quote <ArrowRight size={12} />
          </a>
          <a
            href={`tel:${BUSINESS.phone}`}
            className="nk-mono inline-flex items-center gap-1.5 px-3.5 py-2.5 bg-[#101c24] hover:bg-[#14312c] text-white rounded-lg text-[11px] font-bold uppercase tracking-wider transition-colors"
          >
            <Phone size={12} /> Call 24/7
          </a>
        </div>
      </div>
    </section>
  );
}
