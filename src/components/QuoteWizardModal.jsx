import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, ChevronRight, ChevronLeft, ShieldCheck, Home, Building2, Wrench, ShieldAlert } from 'lucide-react';
import { LOCATIONS, COMPANY_INFO } from '../data/evansData';

export default function QuoteWizardModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    serviceType: "Residential Roofing",
    location: "Broward & Miami-Dade (HQ)",
    message: "",
    name: "",
    phone: "",
    email: "",
    preferredContact: "Phone"
  });

  if (!isOpen) return null;

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetForm = () => {
    setStep(1);
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-evans-midnight/80 backdrop-blur-md">
      
      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="w-full max-w-2xl glass-card rounded-3xl p-6 sm:p-10 border border-sky-500/30 bg-slate-900 shadow-2xl relative overflow-hidden"
      >
        {/* Close Button */}
        <button
          onClick={resetForm}
          className="absolute top-6 right-6 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition-colors"
          aria-label="Close Quote Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-extrabold text-white mb-2">Quote Request Submitted!</h3>
            <p className="text-slate-300 text-sm max-w-md mx-auto mb-8">
              Thank you, <span className="text-sky-400 font-bold">{formData.name}</span>. An Evans Roofing specialist from our <span className="text-white font-bold">{formData.location}</span> branch will contact you within 24 business hours.
            </p>
            <button
              onClick={resetForm}
              className="px-8 py-3.5 rounded-xl bg-evans-blue text-white font-bold text-sm uppercase tracking-wider"
            >
              Return to Website
            </button>
          </div>
        ) : (
          <div>
            {/* Progress Header */}
            <div className="mb-8">
              <div className="flex justify-between items-center text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                <span>Free Quote Wizard — Step {step} of 4</span>
                <span className="text-sky-400">{step * 25}% Complete</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                <motion.div 
                  className="h-full bg-gradient-to-r from-evans-blue to-sky-400"
                  animate={{ width: `${step * 25}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </div>

            {/* Form Step Content */}
            <form onSubmit={handleSubmit}>
              <AnimatePresence mode="wait">
                
                {/* STEP 1 */}
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <h3 className="text-xl font-extrabold text-white">1. What do you need help with?</h3>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        { title: "Residential Roofing", desc: "Homes & Estates", icon: Home },
                        { title: "Commercial Roofing", desc: "Offices & HOAs", icon: Building2 },
                        { title: "Repairs & Emergency Tarping", desc: "Leaks & Storm Damage", icon: ShieldAlert },
                        { title: "Preventive Maintenance", desc: "Inspection & Care", icon: Wrench }
                      ].map((item, idx) => {
                        const Icon = item.icon;
                        const isSelected = formData.serviceType === item.title;
                        return (
                          <div
                            key={idx}
                            onClick={() => setFormData({ ...formData, serviceType: item.title })}
                            className={`cursor-pointer rounded-2xl p-4 border transition-all flex items-center space-x-3 ${
                              isSelected ? 'bg-slate-800 border-sky-400 shadow-glow-blue' : 'bg-slate-900/60 border-white/10 hover:border-white/20'
                            }`}
                          >
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                              isSelected ? 'bg-sky-500 text-white' : 'bg-slate-800 text-sky-400'
                            }`}>
                              <Icon className="w-5 h-5" />
                            </div>
                            <div>
                              <h4 className="text-sm font-bold text-white">{item.title}</h4>
                              <p className="text-xs text-slate-400">{item.desc}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {/* STEP 2 */}
                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <h3 className="text-xl font-extrabold text-white">2. Where is the property located?</h3>
                    
                    <div className="space-y-2">
                      {LOCATIONS.map((loc) => {
                        const isSelected = formData.location === loc.region;
                        return (
                          <div
                            key={loc.id}
                            onClick={() => setFormData({ ...formData, location: loc.region })}
                            className={`cursor-pointer rounded-xl p-3.5 border transition-all flex justify-between items-center ${
                              isSelected ? 'bg-slate-800 border-sky-400 text-white font-bold' : 'bg-slate-900/60 border-white/10 text-slate-300'
                            }`}
                          >
                            <span className="text-sm">{loc.region} ({loc.city})</span>
                            <span className="text-xs text-slate-400">{loc.phone}</span>
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {/* STEP 3 */}
                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <h3 className="text-xl font-extrabold text-white">3. Tell us about your project</h3>
                    
                    <div>
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
                        Project Details or Roof Age (Optional)
                      </label>
                      <textarea
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Briefly describe your roof type, leak location, or timeline..."
                        className="w-full rounded-xl bg-slate-950 border border-white/15 p-4 text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none text-sm"
                      />
                    </div>
                  </motion.div>
                )}

                {/* STEP 4 */}
                {step === 4 && (
                  <motion.div
                    key="step4"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <h3 className="text-xl font-extrabold text-white">4. How should we contact you?</h3>
                    
                    <div>
                      <label className="text-xs font-bold text-slate-300 block mb-1">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. John Smith"
                        className="w-full rounded-xl bg-slate-950 border border-white/15 px-4 py-3 text-white text-sm focus:border-sky-400 focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-bold text-slate-300 block mb-1">Phone Number *</label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="(561) 000-0000"
                          className="w-full rounded-xl bg-slate-950 border border-white/15 px-4 py-3 text-white text-sm focus:border-sky-400 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-slate-300 block mb-1">Email Address *</label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="name@domain.com"
                          className="w-full rounded-xl bg-slate-950 border border-white/15 px-4 py-3 text-white text-sm focus:border-sky-400 focus:outline-none"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

              </AnimatePresence>

              {/* Action Buttons */}
              <div className="flex justify-between items-center pt-8 mt-8 border-t border-white/10">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="px-5 py-2.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white font-bold text-xs flex items-center space-x-1"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                ) : <div />}

                {step < 4 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-evans-blue to-sky-500 text-white font-bold text-xs uppercase tracking-wider flex items-center space-x-1 shadow-glow-blue"
                  >
                    <span>Next Step</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg"
                  >
                    Request Free Quote Now
                  </button>
                )}
              </div>

              <div className="flex items-center justify-center space-x-2 text-[11px] text-slate-400 mt-4">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Your information is safe and never shared.</span>
              </div>

            </form>
          </div>
        )}

      </motion.div>

    </div>
  );
}
