import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Clock, ChevronRight, Navigation, CheckCircle2 } from 'lucide-react';
import { LOCATIONS } from '../data/evansData';

export default function FloridaLocationsMap({ onOpenQuote }) {
  const [activeLocId, setActiveLocId] = useState("broward-miami");
  const activeLoc = LOCATIONS.find(l => l.id === activeLocId) || LOCATIONS[0];

  return (
    <section id="locations" className="py-24 bg-evans-midnight relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-800 border border-sky-500/30 mb-4">
            <MapPin className="w-4 h-4 text-sky-400" />
            <span className="text-xs font-bold text-sky-300 uppercase tracking-widest">
              Florida Network
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Roofing Across Florida.
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            6 fully staffed regional branch facilities delivering local response and dedicated project managers throughout Florida.
          </p>
        </div>

        {/* Desktop Interactive SVG Map + Branch Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Custom Florida Map Graphic with Interactive Pins */}
          <div className="lg:col-span-7 relative glass-card rounded-3xl p-8 border border-white/10 min-h-[460px] flex items-center justify-center overflow-hidden">
            
            {/* Background Grid Pattern */}
            <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:24px_24px] opacity-15" />
            
            {/* Florida Silhouette Graphic Container */}
            <div className="relative w-full max-w-md h-[400px]">
              
              {/* Stylized Florida Peninsula SVG Outline */}
              <svg viewBox="0 0 400 450" className="w-full h-full filter drop-shadow-2xl opacity-40">
                <path
                  d="M 50,40 L 220,40 L 260,110 L 330,130 L 350,220 L 320,320 L 260,420 L 210,410 L 190,340 L 160,250 L 130,220 L 70,120 Z"
                  fill="#0F172A"
                  stroke="#0284C7"
                  strokeWidth="3"
                  strokeDasharray="6 4"
                />
              </svg>

              {/* Interactive Location Pins */}
              {LOCATIONS.map((loc) => {
                const isActive = loc.id === activeLocId;
                return (
                  <button
                    key={loc.id}
                    onClick={() => setActiveLocId(loc.id)}
                    style={{ left: `${loc.coords.x}%`, top: `${loc.coords.y}%` }}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 group focus:outline-none z-20"
                  >
                    <div className={`relative flex items-center justify-center transition-transform ${
                      isActive ? 'scale-125' : 'hover:scale-110'
                    }`}>
                      {isActive && (
                        <span className="absolute w-8 h-8 rounded-full bg-sky-400/40 animate-ping" />
                      )}
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center shadow-2xl transition-colors ${
                        isActive 
                          ? 'bg-gradient-to-r from-evans-accent to-amber-500 text-white shadow-glow-copper' 
                          : 'bg-slate-900 border border-sky-400 text-sky-400'
                      }`}>
                        <MapPin className="w-4 h-4 fill-current" />
                      </div>
                      
                      {/* Pin Label Tooltip */}
                      <span className={`absolute left-10 top-0 whitespace-nowrap px-2.5 py-1 rounded-md text-xs font-bold transition-all ${
                        isActive ? 'bg-sky-500 text-white shadow-lg' : 'bg-slate-900/90 text-slate-300 border border-white/10 hidden group-hover:block'
                      }`}>
                        {loc.city}
                      </span>
                    </div>
                  </button>
                );
              })}

            </div>

          </div>

          {/* Right Column: Active Branch Card */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeLoc.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="glass-card rounded-3xl p-8 border border-sky-500/30 bg-slate-900/90 shadow-2xl relative"
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 font-bold text-xs uppercase tracking-wider">
                    Regional Office
                  </span>
                  <span className="text-xs text-slate-400 font-semibold">
                    FL License Verified
                  </span>
                </div>

                <h3 className="text-2xl font-extrabold text-white mb-2">
                  {activeLoc.region}
                </h3>
                
                <p className="text-xs text-sky-400 font-semibold mb-6">
                  {activeLoc.highlights}
                </p>

                <div className="space-y-4 mb-8 text-sm">
                  <div className="flex items-start space-x-3 text-slate-200">
                    <Navigation className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-bold block">Facility Address</span>
                      <span className="font-semibold">{activeLoc.address}</span>
                      <span className="block text-slate-400 text-xs">{activeLoc.stateZip}</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 text-slate-200">
                    <Phone className="w-5 h-5 text-emerald-400 shrink-0" />
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-bold block">Direct Phone</span>
                      <a href={`tel:${activeLoc.phone.replace(/[^0-9]/g, '')}`} className="font-bold text-white hover:text-sky-400">
                        {activeLoc.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 text-slate-200">
                    <Clock className="w-5 h-5 text-amber-400 shrink-0" />
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-bold block">Operating Hours</span>
                      <span className="text-xs">{activeLoc.hours}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col space-y-3">
                  <button
                    onClick={onOpenQuote}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-evans-blue to-sky-500 text-white font-bold text-sm shadow-glow-blue flex items-center justify-center space-x-2 uppercase tracking-wider group"
                  >
                    <span>Request Quote for {activeLoc.city}</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

        {/* Mobile Swipeable Cards (Section 23 Prompt) */}
        <div className="lg:hidden mt-12 flex overflow-x-auto space-x-4 pb-4 no-scrollbar">
          {LOCATIONS.map((loc) => (
            <div 
              key={loc.id}
              onClick={() => setActiveLocId(loc.id)}
              className={`shrink-0 w-80 glass-card p-6 rounded-2xl border transition-all ${
                activeLocId === loc.id ? 'border-sky-400 bg-slate-900' : 'border-white/10'
              }`}
            >
              <h4 className="text-lg font-bold text-white mb-1">{loc.region}</h4>
              <p className="text-xs text-sky-400 mb-3">{loc.address}, {loc.city}</p>
              <a href={`tel:${loc.phone.replace(/[^0-9]/g, '')}`} className="text-sm font-bold text-emerald-400 block mb-4">
                Call: {loc.phone}
              </a>
              <button
                onClick={onOpenQuote}
                className="w-full py-2.5 rounded-lg bg-evans-blue text-white font-bold text-xs uppercase"
              >
                Get Quote
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
