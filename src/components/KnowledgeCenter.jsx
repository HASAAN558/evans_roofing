import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, ChevronDown, BookOpen, ArrowRight } from 'lucide-react';
import { FAQS } from '../data/evansData';

export default function KnowledgeCenter({ onOpenQuote }) {
  const [openFaq, setOpenFaq] = useState(0);

  const guides = [
    { title: "Florida Tile Roof Lifespan Guide 2026", cat: "Material Guides", time: "5 min read" },
    { title: "Understanding HVHZ Hurricane Roof Building Codes", cat: "Storm Defense", time: "7 min read" },
    { title: "Commercial TPO vs. PVC: Which Membrane Fits Your HOA?", cat: "Commercial Roofing", time: "6 min read" }
  ];

  return (
    <section id="faq" className="py-24 bg-evans-midnight relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: FAQ Accordion */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-800 border border-sky-500/30 mb-4">
              <HelpCircle className="w-4 h-4 text-sky-400" />
              <span className="text-xs font-bold text-sky-300 uppercase tracking-widest">
                Verified Answers
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-8">
              Frequently Asked Questions.
            </h2>

            <div className="space-y-4">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div 
                    key={idx} 
                    className={`rounded-2xl border transition-all ${
                      isOpen ? 'bg-slate-900 border-sky-500/40 shadow-glow-blue' : 'glass-card border-white/10'
                    }`}
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full p-6 text-left flex justify-between items-center space-x-4 focus:outline-none"
                    >
                      <span className="text-base font-bold text-white">{faq.q}</span>
                      <ChevronDown className={`w-5 h-5 text-sky-400 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`} />
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden px-6 pb-6"
                        >
                          <p className="text-slate-300 text-sm leading-relaxed pt-2 border-t border-white/10">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Educational Articles Showcase */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-800 border border-sky-500/30 mb-4">
              <BookOpen className="w-4 h-4 text-sky-400" />
              <span className="text-xs font-bold text-sky-300 uppercase tracking-widest">
                Knowledge Center
              </span>
            </div>

            <h3 className="text-2xl font-extrabold text-white mb-6">Educational Roofing Guides</h3>

            <div className="space-y-4">
              {guides.map((g, idx) => (
                <div key={idx} className="glass-card rounded-2xl p-6 border border-white/10 hover:border-sky-500/30 transition-all cursor-pointer group">
                  <div className="flex justify-between items-center text-xs text-slate-400 mb-2">
                    <span className="font-bold text-sky-400 uppercase">{g.cat}</span>
                    <span>{g.time}</span>
                  </div>
                  <h4 className="text-base font-bold text-white group-hover:text-sky-300 transition-colors mb-2">
                    {g.title}
                  </h4>
                  <div className="flex items-center space-x-1 text-xs font-bold text-sky-400">
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 glass-card p-6 rounded-2xl border border-sky-500/20 text-center">
              <h4 className="text-lg font-bold text-white mb-2">Have a specific roof question?</h4>
              <p className="text-xs text-slate-400 mb-4">Speak directly with an Evans Roofing master craftsman.</p>
              <button
                onClick={onOpenQuote}
                className="w-full py-3 rounded-xl bg-evans-blue text-white font-bold text-xs uppercase tracking-wider"
              >
                Ask Our Technical Team
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
