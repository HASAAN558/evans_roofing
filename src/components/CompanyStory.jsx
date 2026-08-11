import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, Globe, HeartHandshake } from 'lucide-react';
import { COMPANY_INFO } from '../data/evansData';

export default function CompanyStory() {
  const milestones = [
    { year: "1986", title: "Company Founded", desc: "Thierry Devove established Evans Roofing in Oakland Park, FL bringing European roof principles to Florida." },
    { year: "1998", title: "Regional Expansion", desc: "Opened branch locations across Palm Beach and Central Florida to serve growing residential developments." },
    { year: "2012", title: "Commercial Division", desc: "Expanded single-ply TPO, PVC, and HOA community multi-family roofing capabilities." },
    { year: "2026", title: "40 Years & 6 Branches", desc: "Recognized as one of Florida's premier architectural roofing contractors with over 40 years of service." }
  ];

  return (
    <section id="story" className="py-24 bg-slate-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          
          {/* Left Column: Authentic Team Leader Photograph */}
          <div className="lg:col-span-5 relative rounded-3xl overflow-hidden glass-card border border-white/10 p-2">
            <img 
              src="/images/thierry-team.jpg" 
              alt="Thierry Devove - Evans Roofing President" 
              className="w-full h-[520px] object-cover object-center rounded-2xl filter brightness-95"
            />
            <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-slate-900/90 border border-white/15 backdrop-blur-md">
              <h4 className="text-lg font-extrabold text-white">Thierry Devove</h4>
              <p className="text-xs font-bold text-sky-400 uppercase tracking-wider mb-2">President & Founder</p>
              <p className="text-xs text-slate-300">
                Master craftsman uniting European architectural traditions with Florida hurricane engineering since 1986.
              </p>
            </div>
          </div>

          {/* Right Column: Editorial Story Content */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-800 border border-sky-500/30 mb-4">
              <Award className="w-4 h-4 text-sky-400" />
              <span className="text-xs font-bold text-sky-300 uppercase tracking-widest">
                Our Heritage & Values
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-6 leading-tight">
              More Than Roofing. <br />
              <span className="text-gradient-blue">A Craft.</span>
            </h2>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-6">
              {COMPANY_INFO.presidentBio}
            </p>

            <p className="text-slate-400 text-sm leading-relaxed mb-8">
              At Evans Roofing, we believe every roof is a critical architectural shelter. We don't view roofing as mere assembly line work—we treat it as a disciplined craft requiring continuous education, strict safety adherence, and uncompromising material quality.
            </p>

            {/* Multilingual & Value Pills */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="glass-card rounded-2xl p-4 border border-white/10 flex items-center space-x-3">
                <Globe className="w-6 h-6 text-sky-400 shrink-0" />
                <div>
                  <span className="text-xs font-bold text-white block">Multilingual Support</span>
                  <span className="text-[11px] text-slate-400">English, Spanish, French & Creole</span>
                </div>
              </div>

              <div className="glass-card rounded-2xl p-4 border border-white/10 flex items-center space-x-3">
                <HeartHandshake className="w-6 h-6 text-evans-accent shrink-0" />
                <div>
                  <span className="text-xs font-bold text-white block">Client-Centric Honesty</span>
                  <span className="text-[11px] text-slate-400">Transparent line-item estimates</span>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Milestone Timeline (Section 17 Prompt) */}
        <div className="pt-12 border-t border-white/10">
          <h3 className="text-xl font-bold text-white text-center mb-10">Our 40-Year Journey Across Florida</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {milestones.map((ms, idx) => (
              <div key={idx} className="glass-card rounded-2xl p-6 border border-white/10 relative">
                <span className="text-3xl font-extrabold text-gradient-blue block mb-2">{ms.year}</span>
                <h4 className="text-base font-bold text-white mb-2">{ms.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{ms.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
