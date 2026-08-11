import React from 'react';
import { ShieldAlert, Wind, CloudLightning, PhoneCall, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO } from '../data/evansData';

export default function StormMitigation({ onOpenQuote }) {
  const stormSteps = [
    { title: "24/7 Emergency Tarping", desc: "Rapid deployment of heavy-duty waterproof shrink wrap and tarps to stop structural water ingress." },
    { title: "Insurance Claim Documentation", desc: "Thermal imaging leak scans and photographic damage reports for straightforward insurance processing." },
    { title: "Permanent HVHZ Roof Restoration", desc: "Complete structural repair using hurricane-rated fasteners and secondary water barriers." }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-slate-900 to-evans-midnight relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="glass-card rounded-3xl p-8 lg:p-12 border border-amber-500/30 bg-slate-900/90 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 font-bold text-xs uppercase mb-4">
                <ShieldAlert className="w-4 h-4" />
                <span>Florida Emergency Response</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
                When Florida Weather Hits Hard.
              </h2>

              <p className="text-slate-300 text-base leading-relaxed mb-8">
                After a hurricane, severe wind storm, or hail event, rapid response is crucial to prevent secondary water damage to interior ceilings and walls. Evans Roofing mobilizes emergency repair teams across all 6 Florida branch regions.
              </p>

              <div className="space-y-4 mb-8">
                {stormSteps.map((step, idx) => (
                  <div key={idx} className="flex items-start space-x-3">
                    <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-white">{step.title}</h4>
                      <p className="text-xs text-slate-400">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
                <button
                  onClick={onOpenQuote}
                  className="px-8 py-4 rounded-xl bg-gradient-to-r from-amber-600 to-evans-accent text-white font-bold text-sm shadow-glow-copper uppercase tracking-wider"
                >
                  Request Emergency Storm Help
                </button>
                <a
                  href={`tel:${COMPANY_INFO.phoneMain.replace(/[^0-9]/g, '')}`}
                  className="px-8 py-4 rounded-xl bg-slate-800 border border-white/15 text-white font-bold text-sm flex items-center justify-center space-x-2"
                >
                  <PhoneCall className="w-4 h-4 text-sky-400" />
                  <span>Call {COMPANY_INFO.phoneMain}</span>
                </a>
              </div>

            </div>

            {/* Right Graphic Box */}
            <div className="lg:col-span-5 bg-slate-950/80 rounded-2xl p-8 border border-white/10 text-center">
              <CloudLightning className="w-16 h-16 text-amber-400 mx-auto mb-4 animate-bounce" />
              <h3 className="text-2xl font-extrabold text-white mb-2">HVHZ Wind Rated</h3>
              <p className="text-xs text-slate-400 mb-6">
                All Evans Roofing emergency repairs utilize Florida High-Velocity Hurricane Zone approved materials.
              </p>
              <div className="p-4 rounded-xl bg-slate-900 border border-white/10 text-left">
                <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">State License Verified</span>
                <span className="text-sm font-bold text-white block">FL Contractor #{COMPANY_INFO.licenseNumber}</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
