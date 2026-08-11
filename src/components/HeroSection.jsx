import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Calendar, Award, ArrowRight, Sparkles, CheckCircle2, Layers, Wind, Sun, Shield } from 'lucide-react';
import { COMPANY_INFO } from '../data/evansData';

export default function HeroSection({ onOpenQuote }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = (clientX / innerWidth - 0.5) * 24; // shift in px
    const y = (clientY / innerHeight - 0.5) * 24;
    setMousePos({ x, y });
  };

  return (
    <section 
      onMouseMove={handleMouseMove}
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden pt-28 pb-16 bg-evans-midnight perspective-1000"
    >
      {/* Background Hero Photography with Parallax Zoom */}
      <motion.div 
        initial={{ scale: 1.08, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 z-0 overflow-hidden"
      >
        <img 
          src="/images/hero-roof.jpg" 
          alt="Evans Roofing Florida Estate" 
          className="w-full h-full object-cover object-center filter brightness-90 saturate-[1.1]"
          style={{
            transform: `translate3d(${mousePos.x * -0.4}px, ${mousePos.y * -0.4}px, 0px)`
          }}
        />
        {/* Layered Architectural Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-evans-midnight via-evans-navy/95 to-evans-midnight/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-evans-midnight via-transparent to-evans-midnight/80" />
        
        {/* Architectural Grid Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:32px_32px] opacity-10" />
      </motion.div>

      {/* Main Grid Container */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Story & CTAs */}
          <div className="lg:col-span-7">
            
            {/* Eyebrow Pill */}
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-slate-800/80 border border-sky-500/30 backdrop-blur-md mb-6"
            >
              <Sparkles className="w-4 h-4 text-sky-400 animate-pulse" />
              <span className="text-xs font-semibold tracking-wide text-sky-200 uppercase">
                Florida's Architectural Roofing Leader Since {COMPANY_INFO.foundingYear}
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.08] mb-6"
            >
              Built for Florida. <br />
              <span className="text-gradient-blue">Built to Last.</span>
            </motion.h1>

            {/* Supporting Copy */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg sm:text-xl text-slate-300 leading-relaxed font-normal mb-8 max-w-2xl"
            >
              Florida weather demands more than standard roofing. Founded in 1986 by master craftsman Thierry Devove, Evans Roofing combines European architectural precision with high-velocity hurricane protection for residential estates and commercial properties.
            </motion.p>

            {/* CTAs */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-5 mb-12"
            >
              <button
                onClick={onOpenQuote}
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-evans-blue to-sky-500 hover:from-sky-500 hover:to-evans-blue text-white font-bold text-base shadow-glow-blue transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center space-x-2 group uppercase tracking-wider"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="#services"
                className="px-8 py-4 rounded-xl bg-slate-900/80 border border-white/15 hover:border-sky-400/50 text-slate-200 font-semibold text-base backdrop-blur-md transition-all duration-300 flex items-center justify-center space-x-2 hover:text-white"
              >
                <span>Explore Our Services</span>
              </a>
            </motion.div>

            {/* Trust Badges Bar Below Hero */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-white/10 text-slate-300 text-xs sm:text-sm font-medium"
            >
              <div className="flex items-center space-x-2.5">
                <CheckCircle2 className="w-5 h-5 text-sky-400 shrink-0" />
                <span>Residential & Commercial</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Calendar className="w-5 h-5 text-evans-accent shrink-0" />
                <span>{COMPANY_INFO.yearsInBusiness}+ Years (Since 1986)</span>
              </div>
              <div className="flex items-center space-x-2.5 col-span-2 sm:col-span-1">
                <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Licensed & Insured #{COMPANY_INFO.licenseNumber.split('/')[0]}</span>
              </div>
            </motion.div>

          </div>

          {/* Right Column: 3D Layered Architectural Roof Plane Showcase (Section 9 Prompt) */}
          <div className="lg:col-span-5 hidden lg:block relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative w-full rounded-3xl p-6 glass-card border border-sky-500/30 bg-slate-900/80 shadow-2xl backdrop-blur-xl"
              style={{
                transform: `translate3d(${mousePos.x * 0.8}px, ${mousePos.y * 0.8}px, 0px) rotateX(${mousePos.y * -0.15}deg) rotateY(${mousePos.x * 0.15}deg)`
              }}
            >
              {/* Header Badge */}
              <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-xs font-extrabold text-white uppercase tracking-wider">
                    Architectural Roof Layering
                  </span>
                </div>
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-md bg-sky-500/20 text-sky-300 border border-sky-500/30">
                  HVHZ 180+ MPH
                </span>
              </div>

              {/* Architectural 3D Roof Plane Diagram Illustration */}
              <div className="relative h-64 rounded-2xl overflow-hidden bg-gradient-to-b from-slate-950 to-evans-navy border border-white/10 p-4 flex flex-col justify-between mb-6">
                
                {/* Background Isometric Wireframe Planes */}
                <div className="absolute inset-0 opacity-20 pointer-events-none flex items-center justify-center">
                  <svg width="320" height="200" viewBox="0 0 320 200" fill="none">
                    <polygon points="160,20 280,80 160,140 40,80" stroke="#38bdf8" strokeWidth="2" strokeDasharray="4 4" />
                    <polygon points="160,50 280,110 160,170 40,110" stroke="#ea580c" strokeWidth="1.5" />
                    <polygon points="160,80 280,140 160,200 40,140" stroke="#38bdf8" strokeWidth="2" />
                  </svg>
                </div>

                {/* Foreground Layer Cards */}
                <div className="relative z-10 space-y-2">
                  <motion.div 
                    animate={{ y: [0, -3, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="p-3 rounded-xl bg-slate-900/90 border border-amber-500/40 flex items-center justify-between shadow-lg"
                  >
                    <div className="flex items-center space-x-2.5">
                      <Layers className="w-4 h-4 text-amber-400" />
                      <span className="text-xs font-bold text-white">Ludowici / Brava Tile Surface</span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-bold">Layer 1</span>
                  </motion.div>

                  <motion.div 
                    animate={{ y: [0, 3, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                    className="p-3 rounded-xl bg-slate-900/90 border border-sky-500/40 flex items-center justify-between shadow-lg"
                  >
                    <div className="flex items-center space-x-2.5">
                      <Shield className="w-4 h-4 text-sky-400" />
                      <span className="text-xs font-bold text-white">Self-Adhering Underlayment</span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-bold">Layer 2</span>
                  </motion.div>

                  <motion.div 
                    className="p-3 rounded-xl bg-slate-900/90 border border-slate-700 flex items-center justify-between shadow-lg"
                  >
                    <div className="flex items-center space-x-2.5">
                      <Wind className="w-4 h-4 text-emerald-400" />
                      <span className="text-xs font-bold text-white">5/8" CDX Decking & Hurricane Straps</span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-bold">Layer 3</span>
                  </motion.div>
                </div>

                <div className="relative z-10 flex justify-between items-center text-[10px] text-slate-400 font-semibold pt-2 border-t border-white/10">
                  <span>Interactive Depth Perspective</span>
                  <span className="text-sky-400">Move Mouse To Shift Planes</span>
                </div>
              </div>

              {/* Floating Stat Badges */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-800/80 border border-white/10 flex items-center space-x-2.5">
                  <Sun className="w-4 h-4 text-amber-400 shrink-0" />
                  <div>
                    <span className="text-[10px] text-slate-400 block font-semibold">Solar Reflection</span>
                    <span className="font-bold text-white">85% Energy Cool</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-800/80 border border-white/10 flex items-center space-x-2.5">
                  <Wind className="w-4 h-4 text-sky-400 shrink-0" />
                  <div>
                    <span className="text-[10px] text-slate-400 block font-semibold">Wind Uplift</span>
                    <span className="font-bold text-white">180+ MPH Class A</span>
                  </div>
                </div>
              </div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
