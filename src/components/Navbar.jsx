import React, { useState, useEffect } from 'react';
import { Phone, Shield, ChevronRight, Menu, X, Award, MapPin } from 'lucide-react';
import { COMPANY_INFO } from '../data/evansData';

export default function Navbar({ onOpenQuote }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Info Strip */}
      <div className={`bg-evans-navy text-xs text-slate-300 py-1.5 px-4 border-b border-white/5 transition-all duration-300 ${isScrolled ? 'hidden md:block opacity-90' : 'block'}`}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center text-sky-400 font-medium">
              <Award className="w-3.5 h-3.5 mr-1.5 text-evans-accent" />
              Serving Florida Since 1986 • {COMPANY_INFO.yearsInBusiness}+ Years of Excellence
            </span>
            <span className="hidden lg:inline text-slate-400">
              License #{COMPANY_INFO.licenseNumber}
            </span>
          </div>

          <div className="flex items-center space-x-6">
            <span className="hidden sm:flex items-center text-slate-300">
              <MapPin className="w-3.5 h-3.5 mr-1 text-sky-400" />
              6 Regional Florida Locations
            </span>
            <a 
              href={`tel:${COMPANY_INFO.phoneMain.replace(/[^0-9]/g, '')}`} 
              className="flex items-center text-white hover:text-sky-400 font-bold transition-colors"
            >
              <Phone className="w-3.5 h-3.5 mr-1.5 text-evans-blue fill-current" />
              {COMPANY_INFO.phoneMain}
            </a>
          </div>
        </div>
      </div>

      {/* Main Glass Navigation Bar */}
      <nav className={`px-4 lg:px-8 transition-all duration-300 ${
        isScrolled 
          ? 'glass-header py-3 shadow-2xl' 
          : 'bg-gradient-to-b from-evans-midnight/90 to-transparent py-4'
      }`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo */}
          <a href="#" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-evans-blue to-blue-800 p-0.5 shadow-glow-blue flex items-center justify-center transform group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-evans-navy rounded-[10px] flex items-center justify-center">
                <span className="text-xl font-extrabold tracking-tighter text-white">E</span>
                <span className="text-xl font-extrabold text-evans-accent">R</span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-lg lg:text-xl font-extrabold tracking-tight text-white group-hover:text-sky-300 transition-colors uppercase">
                Evans Roofing
              </span>
              <span className="text-[10px] tracking-widest text-slate-400 uppercase font-semibold">
                Built for Florida
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center space-x-8 text-sm font-medium text-slate-200">
            <a href="#services" className="hover:text-sky-400 transition-colors py-1">Services</a>
            <a href="#residential" className="hover:text-sky-400 transition-colors py-1">Residential</a>
            <a href="#commercial" className="hover:text-sky-400 transition-colors py-1">Commercial</a>
            <a href="#materials" className="hover:text-sky-400 transition-colors py-1">Roof Types</a>
            <a href="#3d-roof" className="hover:text-sky-400 transition-colors py-1">3D Cross-Section</a>
            <a href="#locations" className="hover:text-sky-400 transition-colors py-1">Locations</a>
            <a href="#story" className="hover:text-sky-400 transition-colors py-1">About</a>
            <a href="#faq" className="hover:text-sky-400 transition-colors py-1">FAQs</a>
          </div>

          {/* Actions & CTA */}
          <div className="hidden sm:flex items-center space-x-4">
            <button
              onClick={onOpenQuote}
              className="relative group overflow-hidden rounded-xl bg-gradient-to-r from-evans-blue via-sky-500 to-evans-accent p-[1px] shadow-glow-blue"
            >
              <div className="px-5 py-2.5 rounded-[11px] bg-evans-navy group-hover:bg-transparent transition-colors duration-300 flex items-center space-x-2">
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  Get a Free Quote
                </span>
                <ChevronRight className="w-4 h-4 text-sky-400 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center space-x-3">
            <button
              onClick={onOpenQuote}
              className="sm:hidden text-xs bg-evans-blue text-white font-bold px-3 py-2 rounded-lg"
            >
              Free Quote
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-300 hover:text-white focus:outline-none"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden glass-header border-b border-white/10 px-6 py-6 transition-all animate-fadeIn">
          <div className="flex flex-col space-y-4 text-base font-medium text-slate-200">
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="hover:text-sky-400">Roofing Services</a>
            <a href="#residential" onClick={() => setMobileMenuOpen(false)} className="hover:text-sky-400">Residential Roofing</a>
            <a href="#commercial" onClick={() => setMobileMenuOpen(false)} className="hover:text-sky-400">Commercial Roofing</a>
            <a href="#materials" onClick={() => setMobileMenuOpen(false)} className="hover:text-sky-400">Roof Materials</a>
            <a href="#3d-roof" onClick={() => setMobileMenuOpen(false)} className="hover:text-sky-400">3D Roof Layer Tech</a>
            <a href="#locations" onClick={() => setMobileMenuOpen(false)} className="hover:text-sky-400">Florida Locations</a>
            <a href="#story" onClick={() => setMobileMenuOpen(false)} className="hover:text-sky-400">Our Story & Craftsmanship</a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="hover:text-sky-400">FAQs & Resources</a>

            <div className="pt-4 border-t border-white/10 flex flex-col space-y-3">
              <a 
                href={`tel:${COMPANY_INFO.phoneMain.replace(/[^0-9]/g, '')}`}
                className="flex items-center justify-center space-x-2 py-3 rounded-xl bg-slate-800/80 text-white font-bold text-sm"
              >
                <Phone className="w-4 h-4 text-sky-400" />
                <span>Call {COMPANY_INFO.phoneMain}</span>
              </a>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenQuote();
                }}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-evans-blue to-sky-500 text-white font-bold text-sm shadow-glow-blue uppercase tracking-wider"
              >
                Get a Free Quote
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
