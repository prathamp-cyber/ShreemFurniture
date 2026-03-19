'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

const PORTALS = [
  {
    id: 'residential',
    title: 'Residential',
    subtitle: 'Sanctuary & Comfort',
    description: 'Bespoke wardrobes, statement beds, and living area furniture designed for personal sanctuaries. We create environments that foster rest and reflection.',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1974&auto=format&fit=crop',
    number: '01',
    link: '#quote'
  },
  {
    id: 'commercial',
    title: 'Commercial',
    subtitle: 'Productivity & Ergonomics',
    description: 'Clean, sharp, and highly functional workstations, executive desks, and office layouts built for modern elite enterprises.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop',
    number: '02',
    link: '#quote'
  },
  {
    id: 'hospitality',
    title: 'Hospitality',
    subtitle: 'Atmosphere & Durability',
    description: 'Rich, ambient seating and decor that transform spaces into unforgettable experiences, designed to withstand intense daily use.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop',
    number: '03',
    link: '#quote'
  }
];

export default function ExperiencePortals() {
  return (
    <section className="relative bg-matte-900 w-full" id="portals">
      {PORTALS.map((portal, index) => (
        <PortalSection key={portal.id} portal={portal} index={index} total={PORTALS.length} />
      ))}
    </section>
  );
}

function PortalSection({ portal, index, total }: { portal: any, index: number, total: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 1, 0.3]);

  return (
    <div 
      ref={ref}
      className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden"
      style={{ zIndex: index + 1 }}
    >
      <div className="absolute inset-0 bg-matte-900" />
      
      {/* Background Image with Parallax */}
      <motion.div 
        className="absolute inset-0 origin-center"
        style={{ y }}
      >
        <img 
          src={portal.image} 
          alt={portal.title} 
          className="w-full h-full object-cover filter brightness-[0.4] contrast-125 grayscale-[30%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-matte-900/90 via-matte-900/40 to-transparent" />
      </motion.div>

      <div className="container relative z-10 px-6 md:px-12 mx-auto h-full flex flex-col justify-center">
        <motion.div 
          style={{ opacity }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end h-full py-32"
        >
          <div className="lg:col-span-8 flex flex-col justify-end">
            <span className="text-gold-500 font-mono tracking-[0.3em] uppercase text-sm mb-6 flex items-center gap-4">
              <span className="w-12 h-px bg-gold-500/50" /> {portal.subtitle}
            </span>
            <h2 
              className="text-6xl md:text-8xl lg:text-[10rem] font-playfair text-white leading-[0.85] tracking-tighter"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              {portal.title}.
            </h2>
          </div>
          
          <div className="lg:col-span-4 flex flex-col justify-end pb-4 lg:pb-8">
            <div className="text-8xl md:text-9xl font-playfair text-white/10 leading-none mb-6">
              {portal.number}
            </div>
            <p className="text-xl text-white/60 font-light leading-relaxed mb-8 max-w-md">
              {portal.description}
            </p>
            <Link 
              href={portal.link}
              className="group inline-flex items-center gap-4 text-white hover:text-gold-400 transition-colors w-max"
            >
              <span className="uppercase tracking-widest text-sm font-medium">Explore Sector</span>
              <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:border-gold-400 group-hover:bg-gold-400/10 transition-all">
                <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
