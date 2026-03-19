'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const CATEGORIES = ['All', 'Home Furniture', 'Office Furniture', 'Custom Work'];

const PROJECTS = [
  { id: 1, title: 'Minimalist Oak Console', category: 'Home Furniture', img: 'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?q=80&w=1969&auto=format&fit=crop' },
  { id: 2, title: 'Executive Walnut Desk', category: 'Office Furniture', img: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=2070&auto=format&fit=crop' },
  { id: 3, title: 'Bespoke Retail Display', category: 'Custom Work', img: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=2069&auto=format&fit=crop' },
  { id: 4, title: 'Lounge Sofa & Coffee Table', category: 'Home Furniture', img: 'https://images.unsplash.com/photo-1550226891-ef816aed4a98?q=80&w=2070&auto=format&fit=crop' },
  { id: 5, title: 'Boutique Hotel Lobby', category: 'Custom Work', img: 'https://images.unsplash.com/photo-1542889601-399c4f3a8402?q=80&w=2070&auto=format&fit=crop' },
  { id: 6, title: 'Ergonomic Task Chairs', category: 'Office Furniture', img: 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0d1?q=80&w=2069&auto=format&fit=crop' },
];

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = activeCategory === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === activeCategory);

  return (
    <div className="pt-32 pb-24 container mx-auto px-6 md:px-12 min-h-screen bg-matte-900">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mb-16 border-b border-white/10 pb-16"
      >
        <span className="text-gold-500 font-mono tracking-[0.2em] uppercase text-xs mb-4 block">Our Portfolio</span>
        <h1 className="text-5xl md:text-7xl font-playfair text-white tracking-tight">Archival Works.</h1>
        <p className="text-white/60 font-light mt-6 max-w-2xl text-lg">
          A curated selection of our most distinctive pieces and spatial transformations, showcasing our mastery over wood, metal, and fabric.
        </p>
      </motion.div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-4 mb-16">
        {CATEGORIES.map(category => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-6 py-2 rounded-full border text-sm font-medium transition-all duration-300 ${
              activeCategory === category 
                ? 'bg-white text-matte-900 border-white' 
                : 'bg-transparent text-white/60 border-white/20 hover:border-white/60 hover:text-white'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence>
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden aspect-[4/5] rounded-lg mb-6 bg-matte-800">
                <img 
                  src={project.img} 
                  alt={project.title} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100 grayscale-[20%] group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/30 transform translate-y-8 group-hover:translate-y-0 transition-all duration-500">
                    <ArrowUpRight className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-2xl text-white font-playfair tracking-tight group-hover:text-gold-400 transition-colors">{project.title}</h3>
                  <span className="text-white/50 text-sm font-mono mt-2 block">{project.category}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
