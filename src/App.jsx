import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TrustBar from './components/TrustBar';
import FloridaWeatherSection from './components/FloridaWeatherSection';
import ServicesSection from './components/ServicesSection';
import ResidentialShowcase from './components/ResidentialShowcase';
import CommercialShowcase from './components/CommercialShowcase';
import Roof3DVisualization from './components/Roof3DVisualization';
import WhyEvansSection from './components/WhyEvansSection';
import CompanyStory from './components/CompanyStory';
import CertificationsSection from './components/CertificationsSection';
import FloridaLocationsMap from './components/FloridaLocationsMap';
import StormMitigation from './components/StormMitigation';
import MaintenanceSection from './components/MaintenanceSection';
import TestimonialsSection from './components/TestimonialsSection';
import CommunitySection from './components/CommunitySection';
import KnowledgeCenter from './components/KnowledgeCenter';
import FinancingSection from './components/FinancingSection';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import MobileStickyBar from './components/MobileStickyBar';
import QuoteWizardModal from './components/QuoteWizardModal';
import CustomCursor from './components/CustomCursor';

export default function App() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);

  const openQuoteModal = () => setQuoteModalOpen(true);
  const closeQuoteModal = () => setQuoteModalOpen(false);

  return (
    <div className="min-h-screen bg-evans-midnight text-slate-100 selection:bg-sky-500 selection:text-white font-sans antialiased overflow-x-hidden">
      
      {/* Desktop Custom Cursor */}
      <CustomCursor />

      {/* Navigation Bar */}
      <Navbar onOpenQuote={openQuoteModal} />

      {/* Main Experience Stream */}
      <main>
        {/* 1. Cinematic Hero */}
        <HeroSection onOpenQuote={openQuoteModal} />

        {/* 2. Trust Strip */}
        <TrustBar />

        {/* 3. Florida is Different Weather Section */}
        <FloridaWeatherSection />

        {/* 4. Roofing Solutions (4 Service Pillars) */}
        <ServicesSection onOpenQuote={openQuoteModal} />

        {/* 5. Residential Material Selector Showcase */}
        <ResidentialShowcase onOpenQuote={openQuoteModal} />

        {/* 6. Commercial Architectural Showcase */}
        <CommercialShowcase onOpenQuote={openQuoteModal} />

        {/* 7. 3D Roof Construction Cross-Section */}
        <Roof3DVisualization />

        {/* 8. Why Evans Roofing (Verified Differentiators) */}
        <WhyEvansSection />

        {/* 9. Company Story & President Thierry Devove */}
        <CompanyStory />

        {/* 10. Certified Manufacturer Installers */}
        <CertificationsSection />

        {/* 11. Interactive Florida Locations Map */}
        <FloridaLocationsMap onOpenQuote={openQuoteModal} />

        {/* 12. Storm & Hurricane Emergency Mitigation */}
        <StormMitigation onOpenQuote={openQuoteModal} />

        {/* 13. Preventive Maintenance Cycle */}
        <MaintenanceSection onOpenQuote={openQuoteModal} />

        {/* 14. Real Client Testimonials */}
        <TestimonialsSection />

        {/* 15. Community Involvement */}
        <CommunitySection />

        {/* 16. Knowledge Center & Accordion FAQ */}
        <KnowledgeCenter onOpenQuote={openQuoteModal} />

        {/* 17. Project Financing Breakdown */}
        <FinancingSection onOpenQuote={openQuoteModal} />

        {/* 18. Final High-Impact CTA */}
        <FinalCTA onOpenQuote={openQuoteModal} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Mobile Bottom Sticky CTA */}
      <MobileStickyBar onOpenQuote={openQuoteModal} />

      {/* Interactive Multi-Step Quote Wizard Modal */}
      <QuoteWizardModal isOpen={quoteModalOpen} onClose={closeQuoteModal} />

    </div>
  );
}
