import React from 'react';
import { ShieldCheck, Search, Wrench, Lock, ArrowRight } from 'lucide-react';

export default function MaintenanceSection({ onOpenQuote }) {
  const steps = [
    { num: "01", icon: Search, title: "Thermal Inspection", desc: "Infrared thermal imaging to locate trapped moisture before visible leaks appear." },
    { num: "02", icon: ShieldCheck, title: "Drain & Gutter Clearing", desc: "Removing organic debris, clearing scuppers, and ensuring free water flow." },
    { num: "03", icon: Wrench, title: "Sealant & Flashing Care", desc: "Resealing expansion joints, pipe boots, and loose tile fastenings." },
    { num: "04", icon: Lock, title: "Warranty Protection", desc: "Documented maintenance logs extending manufacturer lifetime coverage." }
  ];

  return (
    <section className="py-24 bg-evans-midnight relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-sky-400 uppercase tracking-widest block mb-2">
            Preventive Roof Care
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Don't Wait for a Leak.
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Preventive roof maintenance doubles your roof's effective lifespan and saves thousands in premature replacement costs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={idx} className="glass-card rounded-2xl p-6 border border-white/10 relative flex flex-col justify-between">
                <div>
                  <span className="text-4xl font-extrabold text-slate-700 block mb-4">{step.num}</span>
                  <div className="w-10 h-10 rounded-xl bg-slate-800 border border-sky-500/20 flex items-center justify-center text-sky-400 mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <button
            onClick={onOpenQuote}
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-evans-blue to-sky-500 text-white font-bold text-sm shadow-glow-blue inline-flex items-center space-x-2 uppercase tracking-wider"
          >
            <span>Schedule Preventive Maintenance</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
