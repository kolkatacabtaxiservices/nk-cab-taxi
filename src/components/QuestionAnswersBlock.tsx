import Link from 'next/link';
import { ArrowRight, MessageCircleQuestion } from 'lucide-react';
import type { QAItem } from '@/lib/aeoQuestions';

interface QuestionAnswersBlockProps {
  items: QAItem[];
  eyebrow?: string;
  heading?: string;
  bgClass?: string;
}

export default function QuestionAnswersBlock({
  items,
  eyebrow = 'Key questions answered',
  heading = 'Direct answers before you book',
  bgClass = 'bg-white',
}: QuestionAnswersBlockProps) {
  if (!items || items.length === 0) return null;

  return (
    <section
      className={`py-12 lg:py-14 ${bgClass} border-t border-[rgba(16,28,36,0.08)]`}
      aria-label={heading}
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="max-w-2xl mb-7">
          <span className="nk-eyebrow mb-2 inline-flex items-center gap-1.5">
            <MessageCircleQuestion size={12} className="text-[#9f1239]" /> {eyebrow}
          </span>
          <h2 className="nk-display text-2xl md:text-3xl text-[#101c24]">{heading}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((item, idx) => (
            <article
              key={item.question}
              className="nk-ticket p-5 sm:p-6 bg-[#fbf8f1] flex flex-col justify-between"
              style={{ borderTop: idx % 2 === 0 ? '3px solid #9f1239' : '3px solid #f59e0b' }}
            >
              <div>
                <h3 className="nk-display text-lg text-[#101c24] mb-2 leading-snug">
                  {item.question}
                </h3>
                <p className="aeo-answer text-sm text-[#14202b]/75 leading-relaxed">
                  {item.answer}
                </p>
              </div>
              {item.href && item.linkLabel && (
                <Link
                  href={item.href}
                  className="nk-mono inline-flex items-center gap-1.5 text-[#881337] text-[11px] uppercase tracking-wider font-bold mt-4 pt-3 border-t border-dashed border-[rgba(16,28,36,0.14)] hover:gap-2.5 transition-all"
                >
                  {item.linkLabel} <ArrowRight size={13} />
                </Link>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
