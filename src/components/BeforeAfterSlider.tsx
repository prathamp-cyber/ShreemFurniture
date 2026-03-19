'use client';

import { useState, useRef, useEffect, MouseEvent, TouchEvent } from 'react';
import { motion } from 'framer-motion';
import { MoveHorizontal } from 'lucide-react';

export default function BeforeAfterSlider() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current || !isDragging) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseMove = (e: MouseEvent) => handleMove(e.clientX);
  const handleTouchMove = (e: TouchEvent) => handleMove(e.touches[0].clientX);

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    
    if (isDragging) {
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchend', handleMouseUp);
    }
    
    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging]);

  return (
    <section className="relative w-full h-screen bg-matte-900 overflow-hidden" id="transformation">
      
      {/* Full bleed slider container */}
      <div 
        ref={containerRef}
        className="absolute inset-0 w-full h-full cursor-ew-resize group"
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
        onMouseDown={() => setIsDragging(true)}
        onTouchStart={() => setIsDragging(true)}
      >
        {/* After Image (Background) */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2600&auto=format&fit=crop")' }}
        >
          <div className="absolute inset-0 bg-black/20" />
          
          <div className="absolute bottom-12 right-12 md:bottom-24 md:right-24 text-right">
            <span className="text-white/50 tracking-[0.2em] text-sm uppercase mb-2 block font-medium">Result</span>
            <h3 
              className="text-5xl md:text-7xl text-white font-playfair"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              Curated.
            </h3>
          </div>
        </div>

        {/* Before Image (Clipped from right) */}
        <div 
          className="absolute inset-0 bg-cover bg-center border-r-[1px] border-white/50 select-none pointer-events-none"
          style={{ 
            backgroundImage: 'url("https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2671&auto=format&fit=crop")',
            clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`
          }}
        >
          {/* Grayscale filter to emphasize the 'before' */}
          <div className="absolute inset-0 backdrop-grayscale-[0.8] backdrop-contrast-125 bg-black/40" />
          
          <div className="absolute bottom-12 left-12 md:bottom-24 md:left-24 text-left">
            <span className="text-white/50 tracking-[0.2em] text-sm uppercase mb-2 block font-medium">Origin</span>
            <h3 
              className="text-5xl md:text-7xl text-white/50 font-playfair"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              Empty.
            </h3>
          </div>
        </div>

        {/* Slider Handle */}
        <motion.div 
          className="absolute top-0 bottom-0 z-20 flex items-center justify-center -ml-px pointer-events-none"
          style={{ left: `${sliderPosition}%` }}
          animate={{ scale: isDragging ? 1 : 1 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
        >
          <div className="w-px h-full bg-white/50 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full border border-white/30 backdrop-blur-md flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-500">
              <MoveHorizontal className="w-6 h-6 text-white/80" />
            </div>
          </div>
        </motion.div>
      </div>
      
      {/* Absolute overlay Title */}
      <div className="absolute top-12 md:top-24 left-1/2 -translate-x-1/2 text-center pointer-events-none z-30 mix-blend-difference">
        <h2 
          className="text-4xl md:text-5xl text-white font-playfair tracking-tight drop-shadow-lg"
          style={{ fontFamily: 'var(--font-playfair)' }}
        >
          See the transformation we deliver
        </h2>
      </div>

    </section>
  );
}
