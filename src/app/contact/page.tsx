'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-matte-900">
      <div className="container mx-auto px-6 md:px-12">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-24 text-center max-w-3xl mx-auto"
        >
          <span className="text-gold-500 font-mono tracking-[0.2em] uppercase text-xs mb-4 block">Let's Talk</span>
          <h1 className="text-5xl md:text-7xl font-playfair text-white tracking-tight">Initiate a Project.</h1>
          <p className="text-white/60 font-light mt-6 text-lg leading-relaxed">
            Reach out to our design consultants to discuss your vision, request material samples, or align on timelines for your next spatial transformation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          
          {/* Contact Details & Map */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center shrink-0 bg-matte-800">
                  <MapPin className="w-5 h-5 text-gold-500" />
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">Studio & Workshop</h4>
                  <p className="text-white/60 font-light">124 Craftsman Avenue, Industrial District<br />Mumbai, Maharashtra 400013</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center shrink-0 bg-matte-800">
                  <Phone className="w-5 h-5 text-gold-500" />
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">Direct Line</h4>
                  <p className="text-white/60 font-light">+91 98765 43210</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center shrink-0 bg-matte-800">
                  <Mail className="w-5 h-5 text-gold-500" />
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">Email Inquiry</h4>
                  <p className="text-white/60 font-light">projects@shreemfurniture.com</p>
                </div>
              </div>
            </div>

            <div className="h-64 rounded-xl overflow-hidden border border-white/10 bg-matte-800 relative">
               {/* Google Maps Embed Placeholder - would use an actual iframe in production */}
               <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                 <span className="text-white/50 font-mono text-sm [text-wrap:balance] text-center px-4">Interactive Map Loading...<br/>(Requires API Key)</span>
               </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-matte-800 p-8 md:p-12 rounded-xl border border-white/5"
          >
            <h3 className="text-3xl text-white font-playfair mb-8">Request a Consultation</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-white/40 block font-mono">Full Name</label>
                  <input type="text" className="w-full bg-matte-900 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-white/40 block font-mono">Phone Number</label>
                  <input type="tel" className="w-full bg-matte-900 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors" placeholder="+91 90000 00000" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-white/40 block font-mono">Project Type</label>
                <select className="w-full bg-matte-900 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors appearance-none">
                  <option>Residential Interior</option>
                  <option>Commercial Office</option>
                  <option>Hospitality / Restaurant</option>
                  <option>Bespoke Furniture Piece</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-white/40 block font-mono">Project Requirements</label>
                <textarea rows={4} className="w-full bg-matte-900 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors resize-none" placeholder="Briefly describe your space, timeline, and aesthetic preferences..."></textarea>
              </div>

              <button className="w-full bg-white text-matte-900 font-medium py-4 rounded-lg hover:bg-gold-400 hover:text-white transition-colors flex items-center justify-center gap-2">
                Submit Inquiry <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
