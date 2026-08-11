import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sun, Flame, CloudRain, Wind, Waves, ShieldAlert } from 'lucide-react';

export default function FloridaWeatherSection() {
  const [activeFactor, setActiveFactor] = useState(0);

  const weatherFactors = [
    {
      id: "sun",
      icon: Sun,
      title: "Intense Solar UV Radiation",
      badge: "UV Degradation Defense",
      description: "Florida leads the nation in solar UV exposure. Standard roofing materials dry out, crack, and fail prematurely under sub-tropical sunlight. Evans Roofing installs UV-reflective coatings and copper-infused granules that maintain thermal stability.",
      impact: "Prevents roof embrittlement & surface cracking"
    },
    {
      id: "heat",
      icon: Flame,
      title: "Attic Thermal Heat Build-Up",
      badge: "Cool Roof Technology",
      description: "Attic temperatures in Florida summer can exceed 150°F, cooking roof decking from underneath. We engineer high-ventilation ridge systems, radiant barrier underlayments, and thermal mass tiles to lower indoor AC energy demand by up to 22%.",
      impact: "Lowers energy bills & attic thermal strain"
    },
    {
      id: "rain",
      icon: CloudRain,
      title: "Torrential Rain & Deluges",
      badge: "Secondary Water Barriers",
      description: "Tropical downpours dump inches of rain per hour. Water can back up under shingles and tile laps. Evans Roofing installs self-sealing ice & water membranes, custom copper/galvanized flashings, and high-capacity drainage systems.",
      impact: "100% leak-proof lap seal engineering"
    },
    {
      id: "wind",
      icon: Wind,
      title: "Category 5 Hurricane Winds",
      badge: "High-Velocity Uplift Protection",
      description: "High-velocity wind gusts lift shingles and strip roof tiles. All Evans Roofing systems meet or exceed Florida High-Velocity Hurricane Zone (HVHZ) building codes with mechanical perimeter fastening and hurricane clips.",
      impact: "Tested to resist 180+ MPH wind lift"
    },
    {
      id: "salt",
      icon: Waves,
      title: "Coastal Salt Air & Humidity",
      badge: "Corrosion-Proof Materials",
      description: "Coastal air carries corrosive salt mist that oxidizes steel fasteners and rots standard flashing. We utilize Kynar 500 aluminum, copper, and stainless steel hardware engineered for 50+ year saltwater longevity.",
      impact: "Zero salt spray rust or fast oxidation"
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-evans-midnight via-slate-900 to-evans-midnight relative overflow-hidden">
      
      {/* Background Subtle Gradient Blobs */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-evans-accent/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-800 border border-sky-500/30 mb-4">
            <ShieldAlert className="w-4 h-4 text-evans-accent" />
            <span className="text-xs font-bold text-sky-300 uppercase tracking-widest">Signature Storytelling</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Florida Doesn't Treat Every Roof the Same.
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Standard roofing solutions engineered for northern climates deteriorate quickly in Florida. Here is how Evans Roofing builds systems specifically for sub-tropical weather extremes.
          </p>
        </div>

        {/* Environmental Factors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-12">
          {weatherFactors.map((factor, idx) => {
            const Icon = factor.icon;
            const isSelected = activeFactor === idx;
            return (
              <motion.div
                key={factor.id}
                whileHover={{ y: -6 }}
                onClick={() => setActiveFactor(idx)}
                className={`cursor-pointer rounded-2xl p-6 transition-all duration-300 ${
                  isSelected 
                    ? 'bg-gradient-to-b from-slate-800 to-slate-900 border-2 border-sky-400 shadow-glow-blue' 
                    : 'glass-card hover:border-white/20'
                }`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors ${
                  isSelected ? 'bg-sky-500 text-white' : 'bg-slate-800 text-sky-400'
                }`}>
                  <Icon className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-extrabold tracking-widest text-sky-400 uppercase block mb-1">
                  {factor.badge}
                </span>
                <h3 className="text-lg font-bold text-white mb-2 leading-tight">
                  {factor.title.split(' ')[0]} {factor.title.split(' ')[1]}
                </h3>
                <p className="text-xs text-slate-400 font-medium">
                  {factor.impact}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Detailed Spotlight Box for Active Factor */}
        <motion.div 
          key={activeFactor}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="glass-card rounded-3xl p-8 border border-sky-500/20 bg-slate-900/80 backdrop-blur-xl relative overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-2">
              <div className="inline-block px-3 py-1 rounded-md bg-sky-500/20 text-sky-300 font-bold text-xs uppercase mb-3">
                Florida Climate Challenge #{activeFactor + 1}
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-4">
                {weatherFactors[activeFactor].title}
              </h3>
              <p className="text-slate-300 text-base leading-relaxed mb-6">
                {weatherFactors[activeFactor].description}
              </p>
              <div className="flex items-center space-x-3 text-sm font-semibold text-sky-400">
                <span className="w-2 h-2 rounded-full bg-evans-accent animate-ping" />
                <span>Evans Engineering Solution: {weatherFactors[activeFactor].badge}</span>
              </div>
            </div>

            <div className="bg-slate-800/80 rounded-2xl p-6 border border-white/10 flex flex-col justify-center">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Verified Protection</span>
              <span className="text-xl font-extrabold text-white mb-1">
                {weatherFactors[activeFactor].impact}
              </span>
              <span className="text-xs text-slate-400">
                All materials tested under ASTM hurricane and UV chamber standards.
              </span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
