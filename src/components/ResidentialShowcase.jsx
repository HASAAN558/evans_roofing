import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Wind, Clock, CheckCircle2, ChevronRight } from 'lucide-react';
import { MATERIALS } from '../data/evansData';

export default function ResidentialShowcase({ onOpenQuote }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeMat = MATERIALS[selectedIdx];

  return (
    <section id="residential" className="py-16 sm:py-24 bg-slate-950 relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <span className="text-xs font-bold text-sky-400 uppercase tracking-widest block mb-2">
            Residential Experience
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Protect What Matters Most.
          </h2>
          <p className="text-slate-300 text-sm sm:text-lg">
            Choose from Florida's finest roofing material engineering—customized for estate architecture and storm resistance.
          </p>
        </div>

        {/* Tab Selector Buttons */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-12">
          {MATERIALS.map((mat, idx) => (
            <button
              key={mat.id}
              onClick={() => setSelectedIdx(idx)}
              className={`px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl font-bold text-xs sm:text-sm transition-all duration-300 ${
                selectedIdx === idx
                  ? 'bg-gradient-to-r from-evans-blue to-sky-500 text-white shadow-glow-blue scale-105'
                  : 'bg-slate-900 text-slate-400 border border-white/10 hover:text-white hover:border-white/20'
              }`}
            >
              {mat.name.split('/')[0]}
            </button>
          ))}
        </div>

        {/* Selected Material Showcase Box */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeMat.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
            className="glass-card rounded-3xl p-5 sm:p-8 lg:p-12 border border-sky-500/20 bg-slate-900/90 relative overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              
              {/* Left Column: Visual Details & Specs */}
              <div>
                <span className="px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 font-bold text-[11px] sm:text-xs uppercase tracking-wider mb-3 sm:mb-4 inline-block">
                  Verified Roofing Material
                </span>
                
                <h3 className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-white mb-2 sm:mb-3">
                  {activeMat.name}
                </h3>
                
                <p className="text-sky-400 font-semibold text-xs sm:text-sm mb-4 sm:mb-6 leading-snug">
                  {activeMat.tagline}
                </p>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 sm:mb-8">
                  {activeMat.description}
                </p>

                {/* Responsive Spec Pills (Fixed grid-cols-1 sm:grid-cols-2 for mobile) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-8">
                  <div className="bg-slate-800/80 rounded-2xl p-3.5 sm:p-4 border border-white/10 flex items-center space-x-3 min-w-0">
                    <Wind className="w-5 h-5 sm:w-6 sm:h-6 text-sky-400 shrink-0" />
                    <div className="min-w-0">
                      <span className="text-[10px] text-slate-400 uppercase font-bold block tracking-wider">Wind Rating</span>
                      <span className="text-xs sm:text-sm font-bold text-white leading-tight block break-words">{activeMat.windRating}</span>
                    </div>
                  </div>

                  <div className="bg-slate-800/80 rounded-2xl p-3.5 sm:p-4 border border-white/10 flex items-center space-x-3 min-w-0">
                    <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-evans-accent shrink-0" />
                    <div className="min-w-0">
                      <span className="text-[10px] text-slate-400 uppercase font-bold block tracking-wider">Expected Lifespan</span>
                      <span className="text-xs sm:text-sm font-bold text-white leading-tight block break-words">{activeMat.lifespan}</span>
                    </div>
                  </div>
                </div>

                {/* Key Points */}
                <div className="space-y-2.5 sm:space-y-3 mb-6 sm:mb-8">
                  {activeMat.bulletPoints.map((pt, pIdx) => (
                    <div key={pIdx} className="flex items-start space-x-2.5 text-xs sm:text-sm text-slate-200">
                      <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={onOpenQuote}
                  className="w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl bg-gradient-to-r from-evans-blue to-sky-500 text-white font-bold text-xs sm:text-sm shadow-glow-blue flex items-center justify-center space-x-2 uppercase tracking-wider group"
                >
                  <span>Request {activeMat.name.split(' ')[0]} Quote</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

              </div>

              {/* Right Column: Visual Image Showcase & Partners */}
              <div className="relative rounded-2xl overflow-hidden min-h-[260px] sm:min-h-[380px] bg-slate-800 border border-white/10 flex flex-col justify-between p-4 sm:p-6">
                <img 
                  src="/images/hero-roof.jpg" 
                  alt={activeMat.name} 
                  className="absolute inset-0 w-full h-full object-cover filter brightness-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
                
                <div className="relative z-10 flex justify-end">
                  <span className="px-2.5 py-1 rounded-full bg-slate-900/80 border border-white/10 text-white text-[10px] sm:text-xs font-bold backdrop-blur-md">
                    Florida HVHZ Certified
                  </span>
                </div>

                <div className="relative z-10 pt-20 sm:pt-32">
                  <span className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-widest block mb-2">
                    Verified Manufacturer Partners
                  </span>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {activeMat.partners.map((partner, pIdx) => (
                      <span 
                        key={pIdx} 
                        className="px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg bg-slate-900/90 border border-white/15 text-white font-semibold text-[11px] sm:text-xs backdrop-blur-md"
                      >
                        {partner}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
