import React from 'react';
import { Phone, MapPin, Award, ShieldCheck, Mail } from 'lucide-react';
import { COMPANY_INFO, LOCATIONS } from '../data/evansData';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-white/10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          
          {/* Column 1: Brand Info */}
          <div>
            <a href="#" className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-evans-blue to-blue-800 p-0.5 flex items-center justify-center">
                <div className="w-full h-full bg-evans-navy rounded-[10px] flex items-center justify-center font-extrabold text-white">
                  ER
                </div>
              </div>
              <span className="text-xl font-extrabold text-white uppercase tracking-tight">Evans Roofing</span>
            </a>

            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              Florida's trusted residential and commercial roofing contractor since 1986. Master craftsman quality engineered for sub-tropical climate extremes.
            </p>

            <div className="space-y-1 text-xs text-slate-300 font-semibold mb-4">
              <p>President: {COMPANY_INFO.president}</p>
              <p>License: #{COMPANY_INFO.licenseNumber}</p>
              <p>Languages: {COMPANY_INFO.languages.join(', ')}</p>
            </div>
          </div>

          {/* Column 2: Roofing Services */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Roofing Services</h4>
            <ul className="space-y-2.5 text-xs text-slate-400 font-medium">
              <li><a href="#residential" className="hover:text-sky-400 transition-colors">Residential Roof Replacement</a></li>
              <li><a href="#commercial" className="hover:text-sky-400 transition-colors">Commercial TPO & PVC Flat Systems</a></li>
              <li><a href="#materials" className="hover:text-sky-400 transition-colors">Ludowici Clay & Brava Composite Tile</a></li>
              <li><a href="#materials" className="hover:text-sky-400 transition-colors">Coastal Standing Seam Metal</a></li>
              <li><a href="#services" className="hover:text-sky-400 transition-colors">HOA & Multi-Family Roofing</a></li>
              <li><a href="#maintenance" className="hover:text-sky-400 transition-colors">Preventive Roof Inspections</a></li>
            </ul>
          </div>

          {/* Column 3: Branch Directory */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Florida Branch Offices</h4>
            <div className="space-y-3 text-xs">
              {LOCATIONS.map((loc) => (
                <div key={loc.id} className="border-b border-white/5 pb-2">
                  <span className="font-bold text-slate-200 block">{loc.region}</span>
                  <span className="text-slate-400 block">{loc.address}, {loc.city}</span>
                  <a href={`tel:${loc.phone.replace(/[^0-9]/g, '')}`} className="text-sky-400 font-bold hover:underline">
                    {loc.phone}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Column 4: Quick Contact & Trust */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Contact & Support</h4>
            <div className="space-y-3 text-xs mb-6">
              <a href={`tel:${COMPANY_INFO.phoneMain.replace(/[^0-9]/g, '')}`} className="flex items-center text-white font-bold hover:text-sky-400">
                <Phone className="w-4 h-4 text-evans-blue mr-2" />
                Toll Free: {COMPANY_INFO.phoneMain}
              </a>
              <div className="flex items-center text-slate-300">
                <Mail className="w-4 h-4 text-sky-400 mr-2" />
                <span>{COMPANY_INFO.email}</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-900 border border-white/10 text-xs">
              <span className="font-bold text-emerald-400 block mb-1">Safety First</span>
              <p className="text-slate-400">{COMPANY_INFO.safetyRating}</p>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Accessibility */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <p>© 2026 Evans Roofing. All rights reserved. Registered Florida Contractor.</p>
          <div className="flex space-x-4 mt-4 sm:mt-0">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms of Service</a>
            <a href="#" className="hover:text-slate-300">Website Accessibility Policy</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
