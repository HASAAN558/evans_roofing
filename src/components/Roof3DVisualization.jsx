import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Layers, ShieldCheck, Info, CheckCircle2, ChevronRight, Wind, Sun } from 'lucide-react';

export default function Roof3DVisualization() {
  const [activeLayer, setActiveLayer] = useState(0);
  const [expanded, setExpanded] = useState(true);

  const layers = [
    {
      id: "surface",
      name: "1. Primary Architectural Surface",
      sub: "Ludowici / Brava Tile / Standing Seam Metal / Shingle",
      color: "from-amber-500/80 to-amber-700/80",
      borderColor: "border-amber-400/50",
      description: "The visible outer shield that deflects UV radiation, sheds torrential rain, and withstands wind uplift forces up to 180+ MPH.",
      spec: "Class A Fire Rating & HVHZ Hurricane Wind Approved"
    },
    {
      id: "underlayment",
      name: "2. Secondary Waterproof Barrier",
      sub: "Self-Adhering Polymer Modified Synthetic Membrane",
      color: "from-sky-600/80 to-blue-800/80",
      borderColor: "border-sky-400/50",
      description: "Critical waterproofing membrane that seals around every nail penetration. If wind tears away surface tiles in a storm, this layer guarantees zero water intrusion into your home.",
      spec: "100% Leak Sealing ASTM D1970 Certified"
    },
    {
      id: "flashing",
      name: "3. Corrosion-Proof Perimeter Flashing",
      sub: "Kynar 500 Coated Metal & Drip Edge",
      color: "from-slate-600/80 to-slate-800/80",
      borderColor: "border-slate-400/50",
      description: "Custom-bent metal flashing along eaves, valleys, chimneys, and walls that directs rushing water away from vulnerable joints into gutters.",
      spec: "Zero Rust Coastal Salt Spray Guarantee"
    },
    {
      id: "decking",
      name: "4. Structural Deck Sheathing",
      sub: "5/8-inch Exterior Grade CDX Plywood",
      color: "from-yellow-700/80 to-amber-900/80",
      borderColor: "border-amber-600/50",
      description: "The solid wooden substrate attached to trusses. Evans Roofing inspects and replaces all rotted decking using ring-shank hurricane nails spaced every 4 inches.",
      spec: "Fastened with High-Capacity Hurricane Ring-Shank Nails"
    },
    {
      id: "trusses",
      name: "5. Heavy-Duty Structural Trusses",
      sub: "Engineered Wood Roof Framing & Hurricane Straps",
      color: "from-stone-700/80 to-stone-900/80",
      borderColor: "border-stone-500/50",
      description: "The core load-bearing skeleton of the roof system anchored directly to reinforced concrete tie-beams with galvanized steel hurricane ties.",
      spec: "Meets 2026 Florida High-Velocity Building Code"
    }
  ];

  return (
    <section id="3d-roof" className="py-16 sm:py-24 bg-gradient-to-b from-evans-midnight via-slate-900 to-evans-midnight relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-800 border border-sky-500/30 mb-4">
            <Layers className="w-4 h-4 text-sky-400" />
            <span className="text-xs font-bold text-sky-300 uppercase tracking-widest">
              Signature Portfolio Interaction
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            What Protects Your Home Is More Than What You See.
          </h2>
          <p className="text-slate-300 text-sm sm:text-lg">
            Explore our engineered 5-layer roof cross-section built to withstand Florida's most severe weather events.
          </p>
        </div>

        {/* 3D Layer Visualizer Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left: Interactive 3D Stacked Roof Diagram */}
          <div className="lg:col-span-7 relative min-h-[380px] sm:min-h-[460px] flex items-center justify-center p-2 sm:p-6">
            
            {/* Control Toggle */}
            <div className="absolute top-0 left-0 right-0 flex justify-between items-center px-2 sm:px-4 z-20">
              <span className="text-[10px] sm:text-xs text-slate-400 font-bold uppercase tracking-wider">
                Click layer to inspect
              </span>
              <button
                onClick={() => setExpanded(!expanded)}
                className="px-2.5 py-1 rounded-lg bg-slate-800 border border-white/10 text-[11px] sm:text-xs font-semibold text-sky-400 hover:text-white"
              >
                {expanded ? "Collapse Layers" : "Explode 3D View"}
              </button>
            </div>

            {/* Stacked Layer Cards in 3D Perspective */}
            <div className="w-full max-w-md space-y-2.5 sm:space-y-3 pt-8">
              {layers.map((layer, idx) => {
                const isActive = activeLayer === idx;
                const offset = expanded ? (4 - idx) * 6 : 0; // Layer separation vertical offset
                return (
                  <motion.div
                    key={layer.id}
                    onClick={() => setActiveLayer(idx)}
                    animate={{
                      y: expanded ? -offset * 2 : 0,
                      scale: isActive ? 1.02 : 1 - idx * 0.02,
                      opacity: isActive ? 1 : 0.8
                    }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                    className={`cursor-pointer rounded-2xl p-3.5 sm:p-4 border ${layer.borderColor} bg-gradient-to-r ${layer.color} shadow-2xl backdrop-blur-md transition-all duration-300 flex items-center justify-between`}
                  >
                    <div>
                      <h4 className="text-xs sm:text-sm font-extrabold text-white">{layer.name}</h4>
                      <p className="text-[11px] sm:text-xs text-slate-200 font-medium leading-tight">{layer.sub}</p>
                    </div>
                    {isActive && (
                      <span className="w-2.5 h-2.5 rounded-full bg-sky-400 animate-ping shrink-0 ml-2" />
                    )}
                  </motion.div>
                );
              })}
            </div>

          </div>

          {/* Right: Layer Educational Spec Breakdown */}
          <div className="lg:col-span-5">
            <motion.div 
              key={activeLayer}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="glass-card rounded-3xl p-5 sm:p-8 border border-sky-500/30 bg-slate-900/90 relative"
            >
              <div className="inline-block px-2.5 py-1 rounded-md bg-sky-500/20 text-sky-300 font-bold text-[11px] uppercase mb-3">
                Layer Inspection #{activeLayer + 1}
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-1.5">
                {layers[activeLayer].name}
              </h3>
              
              <p className="text-xs text-sky-400 font-semibold mb-4">
                {layers[activeLayer].sub}
              </p>

              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6">
                {layers[activeLayer].description}
              </p>

              <div className="bg-slate-800/80 rounded-2xl p-3.5 sm:p-4 border border-white/10 flex items-start space-x-3 mb-6">
                <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">Evans Quality Standard</span>
                  <span className="text-xs font-bold text-white leading-tight block">{layers[activeLayer].spec}</span>
                </div>
              </div>

              <div className="flex justify-between items-center text-[11px] text-slate-400 font-medium">
                <span>Select layers 1-5 to explore</span>
                <span className="text-sky-400 font-bold">5-Layer System</span>
              </div>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
