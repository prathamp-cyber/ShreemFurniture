'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

type Step = 1 | 2 | 3 | 4;
type NeedsType = 'Residential' | 'Commercial' | 'Hospitality' | null;
type StyleType = 'Minimalist' | 'Brutalist' | 'Classic' | 'Avant-Garde' | null;

export default function ProjectEstimator() {
  const [step, setStep] = useState<Step>(1);
  const [needs, setNeeds] = useState<NeedsType>(null);
  const [area, setArea] = useState<string>('');
  const [style, setStyle] = useState<StyleType>(null);

  const handleNext = () => setStep((s) => Math.min(s + 1, 4) as Step);

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <motion.div
            key="step1"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            className="flex flex-col h-full justify-center"
          >
            <h3 className="text-xl tracking-[0.2em] text-white/40 uppercase mb-12 font-mono">01. Sector</h3>
            <div className="flex flex-col gap-6">
              {['Residential', 'Commercial', 'Hospitality'].map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    setNeeds(item as NeedsType);
                    setTimeout(handleNext, 400);
                  }}
                  className={`group text-left transition-all duration-500`}
                >
                  <span 
                    className={`text-5xl md:text-7xl lg:text-[7rem] font-playfair leading-none block transition-opacity duration-500 ${
                      needs === item 
                        ? 'text-white opacity-100' 
                        : needs 
                          ? 'text-white opacity-20' 
                          : 'text-white opacity-50 hover:opacity-100'
                    }`}
                    style={{ fontFamily: 'var(--font-playfair)' }}
                  >
                    {item}
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        );
      case 2:
        return (
          <motion.div
            key="step2"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            className="flex flex-col h-full justify-center"
          >
            <h3 className="text-xl tracking-[0.2em] text-white/40 uppercase mb-12 font-mono">02. Scale</h3>
            <div className="relative w-full max-w-4xl">
              <input
                type="number"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder="0"
                className="w-full bg-transparent border-b-2 border-white/20 text-7xl md:text-9xl font-playfair text-white focus:outline-none focus:border-white pb-4 transition-colors placeholder:text-white/10"
                style={{ fontFamily: 'var(--font-playfair)' }}
                autoFocus
                onKeyDown={(e) => e.key === 'Enter' && area && handleNext()}
              />
              <span className="absolute right-0 bottom-8 text-2xl text-white/40 font-mono tracking-widest">SQ FT</span>
            </div>
            {area && (
              <motion.button 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                onClick={handleNext}
                className="mt-12 flex items-center gap-4 text-white hover:text-gold-400 group transition-colors w-max"
              >
                <span className="uppercase tracking-[0.2em] text-sm">Proceed</span>
                <ArrowRight className="w-5 h-5 transform group-hover:translate-x-2 transition-transform" />
              </motion.button>
            )}
          </motion.div>
        );
      case 3:
        return (
          <motion.div
            key="step3"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            className="flex flex-col h-full justify-center"
          >
            <h3 className="text-xl tracking-[0.2em] text-white/40 uppercase mb-12 font-mono">03. Aesthetic</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
              {['Minimalist', 'Brutalist', 'Classic', 'Avant-Garde'].map((s) => (
                 <button
                 key={s}
                 onClick={() => {
                   setStyle(s as StyleType);
                   setTimeout(handleNext, 400);
                 }}
                 className="text-left group"
               >
                 <span 
                   className={`text-4xl md:text-6xl font-playfair transition-all duration-500 block ${
                     style === s 
                       ? 'text-white' 
                       : style 
                         ? 'text-white/20' 
                         : 'text-white/40 hover:text-white hover:translate-x-4'
                   }`}
                   style={{ fontFamily: 'var(--font-playfair)' }}
                 >
                   {s}
                 </span>
               </button>
              ))}
            </div>
          </motion.div>
        );
      case 4:
        return (
          <motion.div
            key="step4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col h-full justify-center"
          >
            <div className="max-w-4xl">
              <h3 
                className="text-6xl md:text-8xl text-white font-playfair mb-12 leading-none"
                style={{ fontFamily: 'var(--font-playfair)' }}
              >
                Profile<br/>Established.
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-b border-white/20 py-12 mb-12">
                <div>
                  <div className="text-xs tracking-[0.2em] text-white/40 uppercase mb-4">Sector</div>
                  <div className="text-2xl text-white">{needs || 'N/A'}</div>
                </div>
                <div>
                  <div className="text-xs tracking-[0.2em] text-white/40 uppercase mb-4">Scale</div>
                  <div className="text-2xl text-white">{area ? `${area} SQ FT` : 'N/A'}</div>
                </div>
                <div>
                  <div className="text-xs tracking-[0.2em] text-white/40 uppercase mb-4">Aesthetic</div>
                  <div className="text-2xl text-white">{style || 'N/A'}</div>
                </div>
              </div>
              
              <button className="group flex items-center justify-between w-full md:w-auto md:px-12 py-6 bg-white text-matte-900 rounded-full hover:bg-white/90 transition-colors">
                <span className="uppercase tracking-[0.2em] text-sm font-semibold mx-auto md:mx-0 pr-4">Initiate Consultation</span>
                <ArrowRight className="w-5 h-5 transform group-hover:translate-x-2 transition-transform" />
              </button>
            </div>
          </motion.div>
        );
    }
  };

  return (
    <section className="min-h-screen bg-matte-900 flex items-center py-24 border-t border-white/10" id="quote">
      <div className="container mx-auto px-6 md:px-12 h-full min-h-[60vh] flex flex-col justify-center relative z-10">
        <AnimatePresence mode="wait">
          {renderStepContent()}
        </AnimatePresence>
      </div>
      
      {/* Abstract Background Typography indicating step */}
      <div className="absolute right-0 bottom-0 pointer-events-none select-none overflow-hidden opacity-5 z-0">
        <h2 
          className="text-[30vw] leading-none font-playfair text-white -mb-8 -mr-8"
          style={{ fontFamily: 'var(--font-playfair)' }}
        >
          0{step}
        </h2>
      </div>
    </section>
  );
}
