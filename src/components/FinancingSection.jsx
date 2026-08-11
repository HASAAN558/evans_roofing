import React from 'react';
import { DollarSign, ShieldCheck, CheckCircle2, ChevronRight } from 'lucide-react';

export default function FinancingSection({ onOpenQuote }) {
  const perks = [
    "Flexible 12 to 120-month financing terms available",
    "Zero penalty for early loan payoff or principal reduction",
    "Fast 5-minute digital pre-qualification process",
    "Available for both residential estates and commercial HOA properties"
  ];

  return (
    <section className="py-20 bg-slate-950 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="glass-card rounded-3xl p-8 lg:p-12 border border-sky-500/20 bg-slate-900/90 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-800 border border-sky-500/30 mb-4">
                <DollarSign className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-bold text-sky-300 uppercase tracking-widest">
                  Flexible Payment Options
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
                Make Your Roofing Project More Manageable.
              </h2>

              <p className="text-slate-300 text-base leading-relaxed mb-6">
                Investing in a high-wind hurricane-rated roof is a critical step for your property. Evans Roofing partners with top financial institutions to provide affordable payment plans tailored to your budget.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {perks.map((perk, idx) => (
                  <div key={idx} className="flex items-center space-x-2.5 text-xs text-slate-200 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{perk}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={onOpenQuote}
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 text-white font-bold text-sm shadow-lg flex items-center space-x-2 uppercase tracking-wider group"
              >
                <span>Explore Financing Pre-Qualification</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className="lg:col-span-4 bg-slate-950 p-6 rounded-2xl border border-white/10 text-center">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">No Hidden Fees</span>
              <span className="text-4xl font-extrabold text-gradient-gold block mb-2">0% Options</span>
              <p className="text-xs text-slate-400">Qualifying promotional financing plans available for approved Florida property owners.</p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
