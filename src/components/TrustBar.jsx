import React from 'react';
import { Award, ShieldCheck, DollarSign, Clock, FileCheck, HardHat } from 'lucide-react';
import { COMPANY_INFO } from '../data/evansData';

export default function TrustBar() {
  const trustItems = [
    { icon: Clock, title: "Since 1986", desc: `${COMPANY_INFO.yearsInBusiness}+ Years Florida Leadership` },
    { icon: Award, title: "Dual Warranties", desc: "Manufacturer & Workmanship Covered" },
    { icon: HardHat, title: "OSHA Professionals", desc: "100% Certified Safety Compliance" },
    { icon: DollarSign, title: "Flexible Financing", desc: "Low Monthly Payment Options" },
    { icon: ShieldCheck, title: "Licensed & Insured", desc: `FL License #${COMPANY_INFO.licenseNumber}` },
    { icon: FileCheck, title: "Free Honest Quotes", desc: "No-Hassle Detailed Assessment" },
  ];

  return (
    <section className="relative z-30 bg-evans-navy/90 border-y border-white/10 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Desktop Horizontal Strip */}
        <div className="hidden lg:grid grid-cols-6 gap-6 divide-x divide-white/10">
          {trustItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className={`flex items-center space-x-3 ${idx !== 0 ? 'pl-6' : ''}`}>
                <div className="w-10 h-10 rounded-xl bg-slate-800/80 border border-sky-500/20 flex items-center justify-center text-sky-400 shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white tracking-wide">{item.title}</h4>
                  <p className="text-[11px] text-slate-400 font-normal leading-tight">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile / Tablet Horizontal Swipeable Cards */}
        <div className="lg:hidden flex overflow-x-auto space-x-4 pb-2 pt-1 no-scrollbar">
          {trustItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx} 
                className="shrink-0 w-64 glass-card p-4 rounded-xl flex items-center space-x-3 border border-white/10"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-800 border border-sky-500/20 flex items-center justify-center text-sky-400 shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">{item.title}</h4>
                  <p className="text-xs text-slate-400">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
