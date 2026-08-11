import React from 'react';
import { ShieldCheck, Award, Users, HardHat, DollarSign, Clock, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO } from '../data/evansData';

export default function WhyEvansSection() {
  const differentiators = [
    {
      icon: Award,
      title: "40+ Years Florida Proven",
      desc: "Founded in 1986, we have weathered every major Florida hurricane season for four decades with uncompromised roof performance."
    },
    {
      icon: HardHat,
      title: "European Master Craftsmanship",
      desc: "Led by President Thierry Devove, combining traditional European building principles with advanced sub-tropical engineering."
    },
    {
      icon: ShieldCheck,
      title: "Factory-Certified Installers",
      desc: "Certified by GAF, Ludowici, Brava, Velux, CertainTeed, and Carlisle, unlocking maximum manufacturer lifetime warranties."
    },
    {
      icon: Users,
      title: "Multilingual Service Team",
      desc: "Our project managers and crews speak English, Spanish, French, and Creole to serve all Florida property owners comfortably."
    },
    {
      icon: Clock,
      title: "6 Florida Branch Locations",
      desc: "Local presence in Oakland Park (HQ), Boynton Beach, Longwood/Orlando, Tampa, Cape Coral, and Bradenton for rapid response."
    },
    {
      icon: DollarSign,
      title: "Transparent Honest Pricing",
      desc: "Detailed line-item proposals with no hidden fees, plus flexible residential and commercial financing solutions."
    }
  ];

  return (
    <section className="py-24 bg-evans-midnight relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-sky-400 uppercase tracking-widest block mb-2">
            Verified Excellence
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Why Florida Property Owners Choose Evans Roofing
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            We don't chase storms or cut corners. We build permanent roofing systems backed by 40 years of local reputation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {differentiators.map((diff, idx) => {
            const Icon = diff.icon;
            return (
              <div 
                key={idx} 
                className="glass-card rounded-2xl p-8 border border-white/10 hover:border-sky-500/30 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-slate-800 border border-sky-500/20 flex items-center justify-center text-sky-400 mb-6">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-extrabold text-white mb-3">{diff.title}</h3>
                  <p className="text-slate-300 text-sm leading-relaxed">{diff.desc}</p>
                </div>

                <div className="pt-6 mt-6 border-t border-white/10 flex items-center space-x-2 text-xs font-bold text-sky-400">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Verified Evans Guarantee</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
