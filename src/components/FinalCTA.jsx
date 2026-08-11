import React from 'react';
import { ArrowRight, Phone, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO } from '../data/evansData';

export default function FinalCTA({ onOpenQuote }) {
  return (
    <section className="relative py-24 bg-evans-midnight overflow-hidden">
      {/* Background Photography Parallax */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/images/hero-roof.jpg" 
          alt="Evans Roofing Florida Roof" 
          className="w-full h-full object-cover filter brightness-[0.3]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-evans-midnight via-evans-navy/80 to-evans-midnight" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <span className="px-4 py-1.5 rounded-full bg-slate-800/80 border border-sky-500/30 text-sky-300 font-bold text-xs uppercase tracking-widest inline-block mb-6 backdrop-blur-md">
          Florida's Roofing Leader • Est. {COMPANY_INFO.foundingYear}
        </span>

        <h2 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight mb-6">
          Your Roof Protects Everything Beneath It.
        </h2>

        <p className="text-slate-300 text-lg sm:text-xl max-w-2xl mx-auto mb-10">
          Let's make sure it's built for Florida weather. Speak with our master craftsman team or request a detailed zero-obligation roof assessment today.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-5">
          <button
            onClick={onOpenQuote}
            className="w-full sm:w-auto px-10 py-5 rounded-xl bg-gradient-to-r from-evans-blue via-sky-500 to-evans-accent text-white font-extrabold text-base shadow-glow-blue flex items-center justify-center space-x-2 uppercase tracking-wider group"
          >
            <span>Get a Free Quote</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <a
            href={`tel:${COMPANY_INFO.phoneMain.replace(/[^0-9]/g, '')}`}
            className="w-full sm:w-auto px-8 py-5 rounded-xl bg-slate-900/90 border border-white/20 text-white font-bold text-base backdrop-blur-md flex items-center justify-center space-x-2 hover:border-sky-400"
          >
            <Phone className="w-5 h-5 text-sky-400" />
            <span>Call {COMPANY_INFO.phoneMain}</span>
          </a>
        </div>

        <div className="flex items-center justify-center space-x-2 text-xs font-semibold text-slate-400 mt-8">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Licensed & Insured Florida Roofing Contractor #{COMPANY_INFO.licenseNumber}</span>
        </div>

      </div>
    </section>
  );
}
