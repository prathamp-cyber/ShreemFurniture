'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

const SHOWCASES = [
  {
    id: 'residential',
    title: 'Residential',
    subtitle: 'Sanctuary & Comfort',
    description: 'Transforming houses into personal sanctuaries with bespoke furniture and curated aesthetics.',
    images: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1974&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1540544521406-8d19fcae1d90?q=80&w=1974&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1932&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2600&auto=format&fit=crop',
    ],
    link: '/projects?category=residential'
  },
  {
    id: 'commercial',
    title: 'Commercial',
    subtitle: 'Productivity & Ergonomics',
    description: 'Professional, sharp, and highly functional environments built for elite modern enterprises.',
    images: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=2069&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1505409859467-3a796fd5798e?q=80&w=2070&auto=format&fit=crop',
    ],
    link: '/projects?category=commercial'
  },
  {
    id: 'hospitality',
    title: 'Hospitality',
    subtitle: 'Atmosphere & Durability',
    description: 'Unforgettable ambient experiences designed to captivate guests and withstand intense use.',
    images: [
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1925&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1550422272-98aa019ce7e0?q=80&w=2070&auto=format&fit=crop',
    ],
    link: '/projects?category=hospitality'
  }
];

export default function ExperiencePortals() {
  return (
    <section className="relative bg-matte-900 w-full py-32" id="portals">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-24 text-center">
          <h2 className="text-sm md:text-base uppercase tracking-[0.3em] text-wood-400 mb-6 font-geist-mono font-medium">Design Capabilities</h2>
          <h3 className="text-4xl md:text-6xl text-white font-playfair tracking-tight">What we can build for you.</h3>
        </div>

        <div className="space-y-32">
          {SHOWCASES.map((showcase, index) => (
            <ShowcaseCategory key={showcase.id} showcase={showcase} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ShowcaseCategory({ showcase, index }: { showcase: any, index: number }) {
  const isEven = index % 2 === 0;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="flex flex-col gap-12"
    >
      {/* Header Section */}
      <div className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-end justify-between gap-8 border-b border-white/10 pb-8`}>
        <div className={`flex flex-col ${isEven ? 'text-left' : 'lg:text-right'}`}>
          <span className="text-gold-500 font-mono tracking-[0.2em] uppercase text-xs mb-4 block">
            {showcase.subtitle}
          </span>
          <h3 
            className="text-5xl md:text-7xl font-playfair text-white tracking-tight"
            style={{ fontFamily: 'var(--font-playfair)' }}
          >
            {showcase.title}
          </h3>
          <p className="text-white/60 font-light mt-4 max-w-md">
            {showcase.description}
          </p>
        </div>
        
        <Link 
          href="/contact"
          className="group inline-flex items-center gap-4 text-white hover:text-gold-400 transition-colors shrink-0"
        >
          <span className="uppercase tracking-widest text-sm font-medium">Request Similar Design</span>
          <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:border-gold-400 group-hover:bg-gold-400/10 transition-all">
            <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {showcase.images.map((img: string, i: number) => (
          <motion.div 
            key={i}
            className={`relative overflow-hidden rounded-lg group ${i === 0 ? 'md:col-span-2 md:row-span-2 h-[400px] md:h-[600px]' : 'h-[300px] md:h-auto'}`}
            whileHover={{ scale: 0.98 }}
            transition={{ duration: 0.4 }}
          >
            <img 
              src={img} 
              alt={`${showcase.title} inspiration ${i + 1}`}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-6 left-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
              <span className="text-white/80 text-xs font-mono uppercase tracking-widest block bg-black/40 backdrop-blur-md px-3 py-1 rounded-full">
                Inspiration {String(i + 1).padStart(2, '0')}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
