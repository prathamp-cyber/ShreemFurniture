'use client';

import { motion } from 'framer-motion';

const MATERIALS = [
  {
    id: 'teak',
    name: 'Burmese Teak',
    subtitle: 'The King of Woods',
    description: 'Renowned for its incredible durability and water resistance. Teak develops a rich, golden-brown patina over time. It is the gold standard for both outdoor resiliency and indoor luxury.',
    benefits: ['High natural oil content', 'Rot & decay resistant', 'Rich golden hue', 'Generational longevity'],
    image: 'https://images.unsplash.com/photo-1546413247-495cc52f146a?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 'walnut',
    name: 'American Walnut',
    subtitle: 'Dark, Rich & Elegant',
    description: 'A premium hardwood prized for its dark, complex grain patterns. Walnut exudes a mid-century modern aesthetic and offers an unparalleled warm, sophisticated atmosphere in any boardroom or master suite.',
    benefits: ['Deep chocolate tones', 'Excellent shock resistance', 'Polishes to a high sheen', 'Distinctive grain character'],
    image: 'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?q=80&w=1969&auto=format&fit=crop',
  },
  {
    id: 'oak',
    name: 'White Oak',
    subtitle: 'Strength & Versatility',
    description: 'An exceptionally strong, closed-grain wood that takes finishes beautifully. White oak provides a clean, contemporary look while maintaining industrial-grade toughness suitable for high-traffic hospitality spaces.',
    benefits: ['Extreme dent resistance', 'Water-resistant closed pores', 'Versatile finishing options', 'Modern light tones'],
    image: 'https://images.unsplash.com/photo-1610992015732-280792305a46?q=80&w=2070&auto=format&fit=crop',
  }
];

export default function MaterialsPage() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-matte-900">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-white/10 pb-16"
        >
          <div className="max-w-2xl">
            <span className="text-gold-500 font-mono tracking-[0.2em] uppercase text-xs mb-4 block">The Foundation</span>
            <h1 className="text-5xl md:text-7xl font-playfair text-white tracking-tight">Raw Materials.</h1>
            <p className="text-white/60 font-light mt-6 text-lg leading-relaxed">
              We do not compromise on the foundation. Our selective sourcing ensures that every slab, veneer, and block meets the strictest standards for moisture content, grain density, and visual perfection.
            </p>
          </div>
          <div className="md:text-right">
            <p className="text-xl font-playfair italic text-white/80">"Quality is never an accident;<br/>it is always the result of high intention."</p>
          </div>
        </motion.div>

        <div className="space-y-32">
          {MATERIALS.map((material, index) => (
            <motion.div 
              key={material.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 lg:gap-24 items-center`}
            >
              <div className="w-full lg:w-1/2 relative">
                <div className="absolute inset-0 bg-gold-500/10 transform translate-x-4 translate-y-4 rounded-xl -z-10" />
                <div className="relative overflow-hidden aspect-[4/3] rounded-xl bg-matte-800">
                   <img 
                    src={material.image} 
                    alt={material.name}
                    className="absolute inset-0 w-full h-full object-cover grayscale-[20%] hover:grayscale-0 hover:scale-105 transition-all duration-700"
                  />
                </div>
              </div>
              
              <div className="w-full lg:w-1/2">
                <span className="text-gold-500 font-mono tracking-[0.2em] uppercase text-sm mb-4 block">
                  {material.subtitle}
                </span>
                <h3 className="text-4xl md:text-6xl font-playfair text-white mb-6">
                  {material.name}
                </h3>
                <p className="text-white/60 font-light text-lg leading-relaxed mb-10">
                  {material.description}
                </p>
                
                <h4 className="text-white/40 uppercase tracking-widest text-xs font-mono mb-6">Characteristics</h4>
                <div className="grid grid-cols-2 gap-y-4 gap-x-8">
                  {material.benefits.map((benefit, i) => (
                    <div key={i} className="flex items-center text-white/80">
                      <div className="w-1.5 h-1.5 rounded-full bg-gold-400 mr-3 shrink-0" />
                      <span className="font-light text-sm">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
