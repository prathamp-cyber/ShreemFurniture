'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["0%", "200%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section 
      ref={containerRef}
      className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-matte-900"
    >
      {/* Background with moody gradient */}
      <div className="absolute inset-0 z-0 bg-radial-gradient from-wood-900 to-matte-900 opacity-80" />
      
      {/* Ultra-large Background Typography */}
      <motion.div 
        style={{ y: y1, opacity }}
        className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
      >
        <h1 
          className="text-[15vw] leading-none font-playfair text-white/5 whitespace-nowrap"
          style={{ fontFamily: 'var(--font-playfair)' }}
        >
          SHREEM
        </h1>
      </motion.div>

      {/* Main Content Area */}
      <div className="container relative z-10 px-6 md:px-12 mx-auto h-full flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 w-full pt-20">
          
          {/* Left Text Column */}
          <div className="lg:col-span-5 flex flex-col justify-center order-2 lg:order-1 z-20 mix-blend-difference mt-[-10vh] lg:mt-0 px-4 lg:px-0">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2 className="text-sm uppercase tracking-[0.4em] text-white/70 mb-8 font-mono">
                Est. 2026 // Studio Space
              </h2>
              <div className="overflow-hidden pb-4">
                <motion.h1 
                  className="text-5xl md:text-7xl lg:text-8xl text-white font-playfair !leading-[0.9] tracking-tight"
                  style={{ fontFamily: 'var(--font-playfair)' }}
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  Spaces<br />
                  <span className="italic text-wood-400">Transformed</span><br />
                  Forever.
                </motion.h1>
              </div>
              <p className="mt-8 text-lg text-white/50 max-w-sm font-light leading-relaxed">
                We craft narratives out of walnut, oak, and steel. An elite aesthetic for environments that refuse mediocrity.
              </p>
              
              <div className="mt-12 flex items-center gap-8">
                <button className="group flex items-center gap-3 overflow-hidden">
                  <div className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center group-hover:bg-white group-hover:border-white transition-colors duration-500">
                    <div className="w-1 h-1 bg-white group-hover:bg-matte-900 rounded-full transition-colors duration-500" />
                  </div>
                  <span className="text-sm font-medium tracking-widest uppercase text-white group-hover:text-gold-400 transition-colors">
                    Explore
                  </span>
                </button>
              </div>
            </motion.div>
          </div>

          {/* Right Image/Visual Column with intense Parallax */}
          <div className="lg:col-span-7 h-[50vh] lg:h-[80vh] relative order-1 lg:order-2 ml-auto w-full lg:w-[120%] lg:-mr-32">
            <motion.div 
              className="w-full h-full relative overflow-hidden rounded-l-[100px] lg:rounded-l-[200px]"
              initial={{ clipPath: 'inset(100% 0 0 0)' }}
              animate={{ clipPath: 'inset(0% 0 0 0)' }}
              transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.img 
                style={{ y: y2, scale: 1.1 }}
                src="https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2600&auto=format&fit=crop"
                alt="Luxury interior design"
                className="absolute inset-0 w-full h-full object-cover filter contrast-[1.1] brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-matte-900/40 to-transparent" />
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
