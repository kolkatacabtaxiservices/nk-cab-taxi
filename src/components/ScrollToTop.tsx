'use client';

import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      className={`fixed bottom-4 sm:bottom-6 left-4 sm:left-6 z-40 w-12 h-12 sm:w-14 sm:h-14 bg-[#101c24] text-white rounded-full flex items-center justify-center shadow-[3px_3px_0_#9f1239] hover:bg-[#9f1239] hover:shadow-[5px_5px_0_#101c24] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
      aria-label="Scroll to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      id="scroll-to-top"
    >
      <ArrowUp size={24} className="sm:w-7 sm:h-7" aria-hidden="true" />
    </button>
  );
}