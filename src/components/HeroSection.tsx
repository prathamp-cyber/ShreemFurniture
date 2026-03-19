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
      className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-matte-900"
    >
      {/* Background Video / Image Layer */}
      <motion.div 
        className="absolute inset-0 z-0 bg-matte-900"
        style={{ y: y1 }}
      >
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/80 via-black/40 to-black/80" />
        {/* Placeholder for Texture Video - using a rich textured image with scale animation to simulate motion */}
        <motion.img 
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2569&auto=format&fit=crop"
          alt="Premium woodworking and interior texture"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
      </motion.div>

      {/* Main Content Area */}
      <div className="container relative z-20 px-6 mx-auto flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl"
        >
          <motion.h2 
            className="text-sm md:text-base uppercase tracking-[0.3em] text-wood-400 mb-6 font-geist-mono font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
          >
            Custom Furniture & Interior Solutions
          </motion.h2>

          <div className="overflow-hidden pb-4">
            <motion.h1 
              className="text-5xl md:text-7xl lg:text-8xl text-white font-playfair !leading-tight tracking-tight px-4"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              Crafted, Not<br />
              <span className="italic text-wood-400">Manufactured.</span>
            </motion.h1>
          </div>

          <motion.p 
            className="mt-6 text-lg md:text-xl text-white/70 max-w-2xl mx-auto font-light leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
          >
            Elevating spaces through meticulous craftsmanship, premium materials, and bespoke design.
          </motion.p>
          
          <motion.div 
            className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <a 
              href="/projects" 
              className="px-8 py-4 bg-white text-matte-900 font-medium tracking-wide hover:bg-wood-400 hover:text-white transition-all duration-300 w-full sm:w-auto text-center"
            >
              View Our Work
            </a>
            <a 
              href="/contact" 
              className="px-8 py-4 bg-transparent border border-white/30 text-white font-medium tracking-wide hover:border-wood-400 hover:bg-wood-800/50 transition-all duration-300 w-full sm:w-auto text-center"
            >
              Get Custom Quote
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-12 z-20 flex flex-col items-center gap-2 opacity-50"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
      </motion.div>
    </section>
  );
}
