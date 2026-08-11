import React from 'react';
import { Award, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { CERTIFICATIONS } from '../data/evansData';

export default function CertificationsSection() {
  return (
    <section className="py-20 bg-evans-midnight border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-sky-400 uppercase tracking-widest block mb-2">
            Manufacturer Approvals
          </span>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            Certified to Install. Trusted to Protect.
          </h2>
          <p className="text-slate-400 text-sm mt-2">
            Evans Roofing maintains direct factory certification credentials with North America's leading roofing manufacturers.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CERTIFICATIONS.map((cert, idx) => (
            <div key={idx} className="glass-card rounded-2xl p-6 border border-white/10 hover:border-sky-500/30 transition-all">
              <div className="w-10 h-10 rounded-xl bg-slate-800 border border-sky-500/20 flex items-center justify-center text-sky-400 mb-4">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white mb-2">{cert.name}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{cert.detail}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
