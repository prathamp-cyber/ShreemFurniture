'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Leaf, ShieldCheck, Ruler, Droplets } from 'lucide-react';

const MATERIALS = [
  {
    id: 'walnut',
    name: 'Walnut',
    image: 'https://images.unsplash.com/photo-1593055416550-d470a1a084c8?q=80&w=2670&auto=format&fit=crop',
    durability: 'High',
    useCases: ['Executive Desks', 'Statement Tables'],
    description: 'Prized for its rich, dark color and dramatic grain patterns. Walnut offers exceptional stability and a naturally luxurious finish.'
  },
  {
    id: 'oak',
    name: 'White Oak',
    image: 'https://images.unsplash.com/photo-1616047006789-b7af5afb8c20?q=80&w=2680&auto=format&fit=crop',
    durability: 'Very High',
    useCases: ['Flooring', 'Heavy-use cabinetry'],
    description: 'Renowned for its strength and moisture resistance. White Oak features a clean, uniform grain making it highly versatile.'
  },
  {
    id: 'teak',
    name: 'Burmese Teak',
    image: 'https://images.unsplash.com/photo-1549488344-c10ba390d40d?q=80&w=2670&auto=format&fit=crop',
    durability: 'Extreme',
    useCases: ['Outdoor Furniture', 'Vanities'],
    description: 'Naturally rich in oils, Teak is almost entirely impervious to water and pests. It is the gold standard for high humidity environments.'
  }
];

export default function MaterialLibrary() {
  const [activeMaterial, setActiveMaterial] = useState(MATERIALS[0]);

  return (
    <section className="py-32 bg-matte-900 overflow-hidden" id="materials">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-32 items-center">
          
          {/* Typographic Selection Menu */}
          <div className="w-full lg:w-1/2 flex flex-col gap-8 relative z-10">
            <span className="text-white/40 font-mono tracking-[0.3em] uppercase text-xs mb-8">
              The Foundation
            </span>
            
            <div className="flex flex-col gap-4">
              {MATERIALS.map((material, index) => (
                <button
                  key={material.id}
                  onClick={() => setActiveMaterial(material)}
                  className={`group flex items-baseline gap-6 transition-all duration-500 text-left`}
                >
                  <span className={`font-mono text-sm transition-colors duration-500 ${activeMaterial.id === material.id ? 'text-gold-400' : 'text-white/20'}`}>
                    0{index + 1}
                  </span>
                  <span 
                    className={`text-5xl md:text-7xl font-playfair transition-all duration-500 ${
                      activeMaterial.id === material.id
                        ? 'text-white translate-x-4'
                        : 'text-white/30 hover:text-white/60'
                    }`}
                    style={{ fontFamily: 'var(--font-playfair)' }}
                  >
                    {material.name}
                  </span>
                </button>
              ))}
            </div>
            
            <p className="mt-12 text-white/50 text-lg max-w-sm font-light leading-relaxed">
              We source only the highest grade, sustainable woods to ensure longevity and unparalleled aesthetic value.
            </p>
          </div>

          {/* Immersive Detail Card */}
          <div className="w-full lg:w-1/2 h-[600px] relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMaterial.id}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0"
              >
                <div className="w-full h-full relative">
                  <div className="absolute inset-0 -ml-12 -mb-12 border border-white/10 hidden md:block" />
                  <img 
                    src={activeMaterial.image} 
                    alt={activeMaterial.name} 
                    className="w-full h-full object-cover grayscale-[20%] contrast-125"
                  />
                  
                  {/* Floating Specs Card */}
                  <div className="absolute bottom-8 -left-8 md:-left-16 bg-matte-900/90 backdrop-blur-xl border border-white/10 p-8 w-[calc(100%+4rem)] md:w-80 shadow-2xl">
                    <div className="flex flex-col gap-6">
                      <div>
                        <span className="text-[10px] text-white/40 uppercase tracking-[0.3em] block mb-2 font-mono">Durability</span>
                        <span className="text-white font-playfair text-2xl" style={{ fontFamily: 'var(--font-playfair)' }}>{activeMaterial.durability}</span>
                      </div>
                      <div className="w-12 h-px bg-white/20" />
                      <div>
                        <span className="text-[10px] text-white/40 uppercase tracking-[0.3em] block mb-2 font-mono">Primary Uses</span>
                        <span className="text-white/80 leading-relaxed text-sm block">{activeMaterial.useCases.join(', ')}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        
        {/* Sustainability Indicators (Ultra Minimal) */}
        <div className="mt-32 pt-16 border-t border-white/5 grid grid-cols-2 md:grid-cols-4 gap-12 text-center md:text-left">
          <div className="group">
            <Leaf className="w-6 h-6 text-white/30 group-hover:text-gold-400 transition-colors mb-6 mx-auto md:mx-0" />
            <span className="text-xs text-white/60 uppercase tracking-[0.2em] block font-mono">FSC® Certified</span>
          </div>
          <div className="group">
            <ShieldCheck className="w-6 h-6 text-white/30 group-hover:text-gold-400 transition-colors mb-6 mx-auto md:mx-0" />
            <span className="text-xs text-white/60 uppercase tracking-[0.2em] block font-mono">Zero-VOC</span>
          </div>
          <div className="group">
            <Ruler className="w-6 h-6 text-white/30 group-hover:text-gold-400 transition-colors mb-6 mx-auto md:mx-0" />
            <span className="text-xs text-white/60 uppercase tracking-[0.2em] block font-mono">CNC Precision</span>
          </div>
          <div className="group">
            <Droplets className="w-6 h-6 text-white/30 group-hover:text-gold-400 transition-colors mb-6 mx-auto md:mx-0" />
            <span className="text-xs text-white/60 uppercase tracking-[0.2em] block font-mono">Structural Warranty</span>
          </div>
        </div>
      </div>
    </section>
  );
}
