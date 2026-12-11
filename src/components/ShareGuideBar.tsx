'use client';

import { useState } from 'react';
import { Check, Copy, Share2 } from 'lucide-react';

interface ShareGuideBarProps {
  shareUrl: string;
  title: string;
}

export default function ShareGuideBar({ shareUrl, title }: ShareGuideBarProps) {
  const [copied, setCopied] = useState(false);
  const shareText = `${title} — ${shareUrl}`;

  const openShare = (targetUrl: string) => {
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="nk-ticket p-4 mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div className="flex items-center gap-2">
        <Share2 size={15} className="text-[#9f1239] shrink-0" />
        <span className="nk-mono text-[11px] uppercase tracking-wider text-[#101c24] font-bold">
          Share this travel guide
        </span>
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => openShare(`https://wa.me/?text=${encodeURIComponent(shareText)}`)}
          className="nk-mono px-3 py-1.5 rounded bg-[#1f8a54]/10 text-[#1f8a54] border border-[#1f8a54]/25 text-[10px] font-bold uppercase tracking-wider hover:bg-[#1f8a54] hover:text-white transition-colors cursor-pointer"
        >
          WhatsApp
        </button>
        <button
          type="button"
          onClick={() => openShare(`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(shareUrl)}`)}
          className="nk-mono px-3 py-1.5 rounded bg-[#101c24]/5 text-[#101c24] border border-[rgba(16,28,36,0.15)] text-[10px] font-bold uppercase tracking-wider hover:bg-[#101c24] hover:text-white transition-colors cursor-pointer"
        >
          X / Twitter
        </button>
        <button
          type="button"
          onClick={() => openShare(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`)}
          className="nk-mono px-3 py-1.5 rounded bg-[#9f1239]/10 text-[#881337] border border-[#9f1239]/25 text-[10px] font-bold uppercase tracking-wider hover:bg-[#9f1239] hover:text-white transition-colors cursor-pointer"
        >
          LinkedIn
        </button>
        <button
          type="button"
          onClick={handleCopy}
          className="nk-mono inline-flex items-center gap-1 px-3 py-1.5 rounded bg-[#fbf8f1] text-[#101c24] border border-[rgba(16,28,36,0.15)] text-[10px] font-bold uppercase tracking-wider hover:border-[#9f1239] transition-colors cursor-pointer"
        >
          {copied ? <><Check size={11} /> Copied</> : <><Copy size={11} /> Copy link</>}
        </button>
      </div>
    </div>
  );
}
