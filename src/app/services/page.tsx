'use client';

import { motion } from 'framer-motion';
import { Layers, Building2, Briefcase, Utensils, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const SERVICES = [
  {
    id: 'custom',
    title: 'Custom Furniture Design',
    icon: <Layers className="w-8 h-8 text-gold-500" />,
    description: 'We do not sell straight out of a catalog. Every piece—from grand dining tables to integrated wardrobes—is conceptualized, drafted, and crafted specifically for your space.',
    benefits: ['Tailored dimensions', 'Premium material selection', 'Unique aesthetics', 'Lifetime durability'],
  },
  {
    id: 'interior',
    title: 'Interior Contracting',
    icon: <Building2 className="w-8 h-8 text-gold-500" />,
    description: 'A holistic approach to space transformation. We manage the entire build process, ensuring the architectural finishes perfectly complement the bespoke furnishings.',
    benefits: ['End-to-end management', 'Seamless integration', 'Quality control at every step', 'On-time delivery'],
  },
  {
    id: 'office',
    title: 'Office Setup Solutions',
    icon: <Briefcase className="w-8 h-8 text-gold-500" />,
    description: 'Executive suites, dynamic workstations, and impressive boardrooms. We engineer environments that foster extreme productivity and project prestige.',
    benefits: ['Ergonomic prioritization', 'Acoustic integration', 'Brand-aligned aesthetics', 'Scalable designs'],
  },
  {
    id: 'hospitality',
    title: 'Restaurant & Hospitality',
    icon: <Utensils className="w-8 h-8 text-gold-500" />,
    description: 'Designing atmospheres that enchant guests. Our heavy-duty yet luxurious fixtures withstand relentless use while maintaining an elite visual standard.',
    benefits: ['High traffic durability', 'Ambient lighting integration', 'Curated mood settings', 'Code compliant materials'],
  }
];

export default function ServicesPage() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-matte-900">
      <div className="container mx-auto px-6 md:px-12">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-24 text-center max-w-3xl mx-auto"
        >
          <span className="text-gold-500 font-mono tracking-[0.2em] uppercase text-xs mb-4 block">Expertise</span>
          <h1 className="text-5xl md:text-7xl font-playfair text-white tracking-tight">Our Services.</h1>
          <p className="text-white/60 font-light mt-6 text-lg leading-relaxed">
            Beyond manufacturing, we offer comprehensive solutions that cover every aspect of interior outfitting and custom fabrication.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {SERVICES.map((service, index) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-matte-800 border border-white/5 p-8 lg:p-12 rounded-xl group hover:border-gold-500/30 transition-colors"
            >
              <div className="w-20 h-20 rounded-full bg-matte-900 border border-white/10 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-gold-500/10 transition-all duration-500">
                {service.icon}
              </div>
              <h3 className="text-3xl text-white font-playfair mb-4">{service.title}</h3>
              <p className="text-white/60 font-light mb-8 leading-relaxed">
                {service.description}
              </p>
              
              <div className="mb-10">
                <h4 className="text-sm uppercase tracking-widest text-white/40 mb-4 font-mono">Key Benefits</h4>
                <ul className="space-y-3">
                  {service.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-center text-white/80 font-light">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold-500 mr-4" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              <Link 
                href="/contact"
                className="inline-flex items-center gap-3 text-gold-500 hover:text-white transition-colors uppercase text-sm font-medium tracking-widest"
              >
                Inquire Now <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
