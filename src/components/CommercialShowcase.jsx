import React from 'react';
import { motion } from 'framer-motion';
import { Building2, ShieldCheck, CheckCircle2, ChevronRight, Zap } from 'lucide-react';

export default function CommercialShowcase({ onOpenQuote }) {
  const commercialServices = [
    { title: "TPO & PVC Single-Ply Membranes", desc: "Energy Star certified solar reflective heat-welded lap seam systems." },
    { title: "HOA & Multi-Family Roofing", desc: "Large-scale tile and shingle replacements with minimal resident disruption." },
    { title: "Restaurant & Commercial Flat", desc: "Chemical and animal fat resistant roofing built for kitchen exhaust hoods." },
    { title: "Fluid-Applied Waterproofing", desc: "Seamless liquid elastomeric barrier coatings extending roof life by 15+ years." }
  ];

  return (
    <section id="commercial" className="py-24 bg-evans-midnight relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="glass-card rounded-3xl overflow-hidden border border-white/10 p-8 lg:p-12 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Image Showcase */}
            <div className="lg:col-span-6 relative rounded-2xl overflow-hidden min-h-[420px] group">
              <img 
                src="/images/commercial-roof.jpg" 
                alt="Evans Commercial Roofing Project" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-evans-navy via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-slate-900/80 border border-white/15 backdrop-blur-md">
                <span className="text-xs font-bold text-sky-400 uppercase tracking-widest block mb-1">
                  Commercial Engineering Standard
                </span>
                <p className="text-white text-sm font-semibold">
                  Carlisle SynTec & Firestone Certified Commercial Roofing Installer
                </p>
              </div>
            </div>

            {/* Right Text Content */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-800 border border-sky-500/30 mb-4">
                <Building2 className="w-4 h-4 text-sky-400" />
                <span className="text-xs font-bold text-sky-300 uppercase tracking-widest">
                  Commercial Architecture
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
                Roofing That Works as Hard as Your Business.
              </h2>

              <p className="text-slate-300 text-base leading-relaxed mb-8">
                From high-occupancy HOA communities to commercial industrial centers, Evans Roofing manages commercial projects with strict safety protocols, dedicated project managers, and 20-30 year NDL (No Dollar Limit) manufacturer warranties.
              </p>

              <div className="space-y-4 mb-8">
                {commercialServices.map((item, idx) => (
                  <div key={idx} className="flex items-start space-x-3">
                    <CheckCircle2 className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-white">{item.title}</h4>
                      <p className="text-xs text-slate-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
                <button
                  onClick={onOpenQuote}
                  className="px-8 py-4 rounded-xl bg-gradient-to-r from-evans-blue to-sky-500 text-white font-bold text-sm shadow-glow-blue flex items-center justify-center space-x-2 uppercase tracking-wider group"
                >
                  <span>Explore Commercial Roofing</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
