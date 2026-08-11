import React from 'react';
import { Heart, Users, CheckCircle2 } from 'lucide-react';
import { COMMUNITY_EVENTS } from '../data/evansData';

export default function CommunitySection() {
  return (
    <section className="py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-800 border border-sky-500/30 mb-4">
            <Heart className="w-4 h-4 text-evans-accent" />
            <span className="text-xs font-bold text-sky-300 uppercase tracking-widest">
              Community Leadership
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Built to Give Back.
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Preserving our commitment to local Florida communities through active partnerships, mentorship, and donated roofing craftsmanship.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {COMMUNITY_EVENTS.map((event, idx) => (
            <div key={idx} className="glass-card rounded-3xl p-8 border border-white/10 hover:border-sky-500/30 transition-all flex flex-col justify-between">
              <div>
                <span className="px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 font-bold text-xs uppercase tracking-wider mb-4 inline-block">
                  {event.category}
                </span>
                <h3 className="text-2xl font-extrabold text-white mb-3">{event.title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed mb-6">{event.description}</p>
              </div>

              <div className="pt-6 border-t border-white/10 flex items-center space-x-2 text-xs font-bold text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
                <span>Verified Community Partner</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
