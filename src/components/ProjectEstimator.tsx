'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Home, Briefcase, Utensils, Send } from 'lucide-react';

type Step = 1 | 2 | 3 | 4;
type NeedsType = 'Home Furniture' | 'Office Setup' | 'Restaurant Interior' | null;
type StyleType = 'Modern' | 'Minimal' | 'Luxury' | 'Industrial' | null;

export default function ProjectEstimator() {
  const [step, setStep] = useState<Step>(1);
  const [needs, setNeeds] = useState<NeedsType>(null);
  const [area, setArea] = useState<string>('');
  const [style, setStyle] = useState<StyleType>(null);

  const handleNext = () => setStep((s) => Math.min(s + 1, 4) as Step);
  const handleBack = () => setStep((s) => Math.max(s - 1, 1) as Step);

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex flex-col h-full justify-center"
          >
            <h3 className="text-3xl text-white font-playfair mb-8">What do you need?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: 'Home Furniture', icon: <Home className="w-8 h-8 mb-4 text-gold-500" /> },
                { title: 'Office Setup', icon: <Briefcase className="w-8 h-8 mb-4 text-gold-500" /> },
                { title: 'Restaurant Interior', icon: <Utensils className="w-8 h-8 mb-4 text-gold-500" /> },
              ].map((item) => (
                <button
                  key={item.title}
                  onClick={() => {
                    setNeeds(item.title as NeedsType);
                    setTimeout(handleNext, 300);
                  }}
                  className={`group flex flex-col items-center justify-center p-8 rounded-xl border transition-all duration-300 ${
                    needs === item.title 
                      ? 'bg-gold-500/10 border-gold-500 text-white' 
                      : 'bg-matte-800 border-white/10 text-white/70 hover:border-gold-500/50 hover:bg-matte-700 hover:text-white'
                  }`}
                >
                  {item.icon}
                  <span className="font-medium">{item.title}</span>
                </button>
              ))}
            </div>
          </motion.div>
        );
      case 2:
        return (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex flex-col h-full justify-center"
          >
            <h3 className="text-3xl text-white font-playfair mb-8">Area size (sq ft)</h3>
            <div className="bg-matte-800 border border-white/10 rounded-xl p-8 max-w-xl mx-auto w-full">
              <input
                type="number"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder="e.g. 1500"
                className="w-full bg-matte-900 border border-white/20 rounded-lg text-2xl text-white focus:outline-none focus:border-gold-500 px-6 py-4 transition-colors placeholder:text-white/20 text-center font-playfair"
                autoFocus
                onKeyDown={(e) => e.key === 'Enter' && area && handleNext()}
              />
              <button 
                onClick={handleNext}
                disabled={!area}
                className={`mt-8 w-full py-4 rounded-lg font-medium transition-all duration-300 ${
                  area ? 'bg-gold-500 text-matte-900 hover:bg-gold-400' : 'bg-white/5 text-white/30 cursor-not-allowed'
                }`}
              >
                Continue
              </button>
            </div>
          </motion.div>
        );
      case 3:
        return (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex flex-col h-full justify-center"
          >
            <h3 className="text-3xl text-white font-playfair mb-8">Style preference</h3>
            <div className="grid grid-cols-2 gap-4 max-w-2xl mx-auto w-full">
              {['Modern', 'Minimal', 'Luxury', 'Industrial'].map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    setStyle(s as StyleType);
                    setTimeout(handleNext, 300);
                  }}
                  className={`p-6 rounded-xl border text-lg transition-all duration-300 ${
                    style === s 
                      ? 'bg-gold-500/10 border-gold-500 text-white' 
                      : 'bg-matte-800 border-white/10 text-white/70 hover:border-gold-500/50 hover:bg-matte-700 hover:text-white'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </motion.div>
        );
      case 4:
        return (
          <motion.div
            key="step4"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col h-full justify-center items-center"
          >
            <div className="bg-matte-800 border border-white/10 rounded-2xl p-10 max-w-2xl w-full text-center shadow-2xl">
              <div className="w-16 h-16 bg-gold-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-8 h-8 text-gold-500" />
              </div>
              <h3 className="text-4xl text-white font-playfair mb-2">Project Profile Ready</h3>
              <p className="text-white/60 mb-10">Review your selections below</p>
              
              <div className="bg-matte-900 rounded-xl p-6 flex flex-col gap-4 text-left border border-white/5 mb-10">
                <div className="flex justify-between items-center border-b border-white/5 pb-4">
                  <span className="text-white/50 text-sm uppercase tracking-widest font-mono">Requirement</span>
                  <span className="text-white font-medium">{needs || 'N/A'}</span>
                </div>
                <div className="flex justify-between items-center border-b border-white/5 pb-4">
                  <span className="text-white/50 text-sm uppercase tracking-widest font-mono">Total Area</span>
                  <span className="text-white font-medium">{area ? `${area} sq ft` : 'N/A'}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white/50 text-sm uppercase tracking-widest font-mono">Target Style</span>
                  <span className="text-white font-medium">{style || 'N/A'}</span>
                </div>
              </div>
              
              <button className="w-full py-5 bg-white text-matte-900 rounded-xl font-medium hover:bg-gold-400 hover:text-white transition-colors flex items-center justify-center gap-2 group">
                Request Custom Quote
                <Send className="w-4 h-4 transform group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        );
    }
  };

  return (
    <section className="py-32 bg-matte-900 border-t border-white/5" id="quote">
      <div className="container mx-auto px-6 md:px-12 relative">
        <div className="max-w-4xl mx-auto">
          
          <div className="text-center mb-16">
            <span className="text-gold-500 font-mono tracking-[0.2em] uppercase text-xs mb-4 block">Estimate</span>
            <h2 className="text-4xl md:text-5xl text-white font-playfair tracking-tight">Project Configurator</h2>
          </div>

          <div className="bg-matte-900 border border-white/10 rounded-2xl overflow-hidden shadow-2xl shadow-black/50">
            {/* Step Indicator */}
            <div className="flex border-b border-white/10">
               {[1, 2, 3, 4].map((i) => (
                 <div key={i} className="flex-1 h-2 bg-matte-800 relative">
                   {step >= i && (
                     <motion.div 
                       className="absolute inset-0 bg-gold-500" 
                       layoutId={`step-indicator`}
                       initial={{ opacity: 0 }}
                       animate={{ opacity: 1 }}
                     />
                   )}
                 </div>
               ))}
            </div>

            <div className="p-8 md:p-16 min-h-[400px] relative flex flex-col">
              {step > 1 && step < 4 && (
                <button 
                  onClick={handleBack}
                  className="absolute top-8 left-8 text-white/40 hover:text-white transition-colors flex items-center gap-2 text-sm uppercase tracking-widest font-mono"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
              )}
              
              <AnimatePresence mode="wait">
                {renderStepContent()}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
