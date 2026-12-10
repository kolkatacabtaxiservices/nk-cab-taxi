import { Mic, Sparkles } from 'lucide-react';

interface QuickAnswerBoxProps {
  question: string;
  answer: string;
  facts?: { label: string; value: string }[];
  voiceQuery?: string;
  asSubheading?: boolean;
}

export default function QuickAnswerBox({
  question,
  answer,
  facts,
  voiceQuery,
  asSubheading = false,
}: QuickAnswerBoxProps) {
  return (
    <div
      className="nk-ticket p-5 sm:p-6 bg-[#fbf8f1] border border-[rgba(159,18,57,0.2)]"
      style={{ borderLeft: '4px solid #9f1239' }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
        <span className="nk-mono text-[10px] uppercase tracking-wider text-[#881337] font-bold inline-flex items-center gap-1.5">
          <Sparkles size={12} /> Quick answer
        </span>
        {voiceQuery && (
          <span className="nk-mono text-[10px] text-[#14202b]/60 bg-white border border-[rgba(16,28,36,0.12)] px-2.5 py-0.5 rounded-full inline-flex items-center gap-1.5">
            <Mic size={11} className="text-[#9f1239]" /> {voiceQuery}
          </span>
        )}
      </div>
      {asSubheading ? (
        <h3 className="nk-display text-lg sm:text-xl text-[#101c24] mb-2">{question}</h3>
      ) : (
        <h2 className="nk-display text-lg sm:text-xl text-[#101c24] mb-2">{question}</h2>
      )}
      <p className="aeo-answer voice-summary text-sm sm:text-base text-[#14202b]/80 leading-relaxed">
        {answer}
      </p>
      {facts && facts.length > 0 && (
        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-4 pt-3.5 border-t border-dashed border-[rgba(16,28,36,0.16)]">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="nk-mono text-[9px] uppercase tracking-wider text-[#14202b]/75">{fact.label}</dt>
              <dd className="nk-mono text-xs font-bold text-[#101c24] mt-0.5">{fact.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}
