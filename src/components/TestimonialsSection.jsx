import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote, ShieldCheck } from 'lucide-react';
import { TESTIMONIALS } from '../data/evansData';

export default function TestimonialsSection() {
  const [currentIdx, setCurrentIdx] = useState(0);

  const prevTestimonial = () => {
    setCurrentIdx((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const nextTestimonial = () => {
    setCurrentIdx((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const activeTest = TESTIMONIALS[currentIdx];

  return (
    <section className="py-24 bg-slate-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-sky-400 uppercase tracking-widest block mb-2">
            Client Reputation
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Trusted Across Florida Since 1986.
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Real feedback from Florida homeowners, estate managers, and HOA board leaders.
          </p>
        </div>

        {/* Carousel Showcase */}
        <div className="max-w-4xl mx-auto glass-card rounded-3xl p-8 sm:p-12 border border-sky-500/20 bg-slate-900/90 relative">
          <Quote className="w-16 h-16 text-sky-500/20 absolute top-8 left-8" />
          
          <div className="relative z-10">
            {/* Stars */}
            <div className="flex items-center space-x-1 mb-6">
              {[...Array(activeTest.rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-amber-400 fill-current" />
              ))}
              <span className="text-xs font-bold text-slate-400 ml-2">Verified Client Review</span>
            </div>

            {/* Quote */}
            <p className="text-lg sm:text-2xl font-medium text-white leading-relaxed mb-8 italic">
              "{activeTest.quote}"
            </p>

            {/* Author & Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-6 border-t border-white/10">
              <div>
                <h4 className="text-lg font-bold text-white">{activeTest.author}</h4>
                <p className="text-xs text-sky-400 font-semibold">{activeTest.location} • {activeTest.project}</p>
              </div>

              <div className="flex items-center space-x-3 mt-4 sm:mt-0">
                <button
                  onClick={prevTestimonial}
                  className="p-3 rounded-xl bg-slate-800 border border-white/10 hover:border-sky-400 text-white transition-colors"
                  aria-label="Previous Testimonial"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="text-xs text-slate-400 font-bold">
                  {currentIdx + 1} / {TESTIMONIALS.length}
                </span>
                <button
                  onClick={nextTestimonial}
                  className="p-3 rounded-xl bg-slate-800 border border-white/10 hover:border-sky-400 text-white transition-colors"
                  aria-label="Next Testimonial"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
