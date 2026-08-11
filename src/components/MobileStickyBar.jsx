import React from 'react';
import { Phone, ChevronRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/evansData';

export default function MobileStickyBar({ onOpenQuote }) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 sm:hidden glass-header border-t border-white/10 p-3 flex items-center space-x-3 shadow-2xl">
      <a
        href={`tel:${COMPANY_INFO.phoneMain.replace(/[^0-9]/g, '')}`}
        className="flex-1 py-3 rounded-xl bg-slate-800 text-white font-bold text-xs flex items-center justify-center space-x-2 border border-white/15"
      >
        <Phone className="w-4 h-4 text-sky-400" />
        <span>CALL NOW</span>
      </a>

      <button
        onClick={onOpenQuote}
        className="flex-1 py-3 rounded-xl bg-gradient-to-r from-evans-blue to-sky-500 text-white font-bold text-xs flex items-center justify-center space-x-1 shadow-glow-blue uppercase tracking-wider"
      >
        <span>FREE QUOTE</span>
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}
