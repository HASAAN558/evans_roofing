import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Home, Building2, Wrench, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { SERVICES } from '../data/evansData';

export default function ServicesSection({ onOpenQuote }) {
  const serviceImages = {
    residential: "/images/hero-roof.jpg",
    commercial: "/images/commercial-roof.jpg",
    repairs: "/images/thierry-team.jpg",
    maintenance: "/images/hero-roof.jpg"
  };

  const icons = {
    Residential: Home,
    Commercial: Building2,
    Repairs: Wrench,
    Maintenance: ShieldCheck
  };

  return (
    <section id="services" className="py-24 bg-evans-midnight relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="max-w-2xl">
            <span className="text-xs font-bold text-sky-400 uppercase tracking-widest block mb-2">
              Comprehensive Roofing Solutions
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Roofing Solutions for Every Property.
            </h2>
          </div>
          <p className="text-slate-400 text-sm sm:text-base max-w-md mt-4 md:mt-0 font-normal">
            Whether protecting a luxury residential home or managing a commercial portfolio across Florida, Evans Roofing delivers engineered perfection.
          </p>
        </div>

        {/* 4 Large Visual Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((service, idx) => {
            const Icon = icons[service.title.split(' ')[0]] || Home;
            const imgSrc = serviceImages[service.id] || "/images/hero-roof.jpg";
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative rounded-3xl overflow-hidden glass-card border border-white/10 hover:border-sky-500/40 transition-all duration-500 flex flex-col justify-end min-h-[440px] p-8"
              >
                {/* Background Image with Hover Zoom */}
                <div className="absolute inset-0 z-0 overflow-hidden">
                  <img 
                    src={imgSrc} 
                    alt={service.title} 
                    className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 filter brightness-75 group-hover:brightness-90"
                  />
                  {/* Dark Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-evans-midnight via-evans-navy/85 to-transparent group-hover:via-evans-navy/70 transition-colors" />
                </div>

                {/* Content Overlay */}
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-slate-900/80 border border-white/15 flex items-center justify-center text-sky-400 backdrop-blur-md">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 font-bold text-xs uppercase tracking-wider backdrop-blur-md">
                      {service.category}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3 group-hover:text-sky-300 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Features List */}
                  <div className="grid grid-cols-2 gap-2 mb-6 text-xs text-slate-200 font-medium">
                    {service.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-center space-x-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={onOpenQuote}
                    className="w-full py-3.5 rounded-xl bg-slate-900/90 border border-white/15 group-hover:bg-evans-blue group-hover:border-evans-blue text-white font-bold text-sm transition-all duration-300 flex items-center justify-center space-x-2"
                  >
                    <span>Request Service Consultation</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </button>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
