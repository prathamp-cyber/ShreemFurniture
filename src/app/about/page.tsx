'use client';

import { motion } from 'framer-motion';

export default function AboutPage() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-matte-900">
      <div className="container mx-auto px-6 md:px-12">
        
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-24 flex flex-col lg:flex-row gap-12 lg:gap-24"
        >
          <div className="w-full lg:w-1/2">
            <span className="text-gold-500 font-mono tracking-[0.2em] uppercase text-xs mb-4 block">The Shreem Legacy</span>
            <h1 className="text-5xl md:text-7xl font-playfair text-white tracking-tight leading-tight">Craftsmanship over production.</h1>
            <p className="text-white/60 font-light mt-8 text-lg leading-relaxed">
              We started with a singular belief: space dictates thought, mood, and success. 
              We are not manufacturers; we are architects of environment. Our workshop blends old-world woodworking techniques with cutting-edge dimensional precision.
            </p>
          </div>
          <div className="w-full lg:w-1/2">
             <div className="relative overflow-hidden rounded-xl aspect-[4/3] bg-matte-800">
               <img 
                  src="https://images.unsplash.com/photo-1610992015732-280792305a46?q=80&w=2070&auto=format&fit=crop" 
                  alt="Craftsmanship" 
                  className="absolute inset-0 w-full h-full object-cover grayscale-[30%]"
                />
             </div>
          </div>
        </motion.div>

        {/* Value Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-white/10 pt-24">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-4xl text-gold-500 font-playfair mb-6">01.</div>
            <h3 className="text-2xl text-white font-playfair mb-4">Unyielding Standards</h3>
            <p className="text-white/60 font-light leading-relaxed">
              If a joint isn't perfect, it is discarded. If a finish isn't flawless, we strip it. We build for those who notice the details.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="text-4xl text-gold-500 font-playfair mb-6">02.</div>
            <h3 className="text-2xl text-white font-playfair mb-4">Material Truth</h3>
            <p className="text-white/60 font-light leading-relaxed">
              We let wood speak for itself. No hollow core disguises. Our materials are authentic, heavy, and sourced sustainably.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="text-4xl text-gold-500 font-playfair mb-6">03.</div>
            <h3 className="text-2xl text-white font-playfair mb-4">Bespoke By Default</h3>
            <p className="text-white/60 font-light leading-relaxed">
              Your space is unique; your furniture should be, too. We don't adapt you to our catalog; we adapt our craft to your vision.
            </p>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
