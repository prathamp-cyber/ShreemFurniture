import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-matte-900 border-t border-white/5 py-16 mt-24">
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1 border-r border-white/5 pr-8">
          <Link href="/" className="text-2xl font-semibold tracking-tighter text-white mb-6 block">
            Shreem<span className="text-wood-400">.</span>
          </Link>
          <p className="text-sm text-white/50 leading-relaxed mb-8">
            Crafted, Not Manufactured. Building bespoke solutions for spaces that matter.
          </p>
        </div>
        
        <div className="flex flex-col gap-4">
          <h4 className="text-white font-medium mb-2">Experience</h4>
          <Link href="#residential" className="text-sm text-white/60 hover:text-white transition-colors">Residential</Link>
          <Link href="#commercial" className="text-sm text-white/60 hover:text-white transition-colors">Commercial</Link>
          <Link href="#hospitality" className="text-sm text-white/60 hover:text-white transition-colors">Hospitality</Link>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="text-white font-medium mb-2">Company</h4>
          <Link href="#about" className="text-sm text-white/60 hover:text-white transition-colors">About Us</Link>
          <Link href="#materials" className="text-sm text-white/60 hover:text-white transition-colors">Materials</Link>
          <Link href="#sustainability" className="text-sm text-white/60 hover:text-white transition-colors">Sustainability</Link>
        </div>
        
        <div className="flex flex-col gap-4">
          <h4 className="text-white font-medium mb-2">Contact</h4>
          <a href="mailto:contact@shreemfurniture.com" className="text-sm text-white/60 hover:text-white transition-colors">contact@shreemfurniture.com</a>
          <p className="text-sm text-white/60">+1 (555) 123-4567</p>
          <p className="text-sm text-white/60 mt-4 leading-relaxed">
            124 Craftsmanship Avenue,<br />
            Design District,<br />
            NY 10012
          </p>
        </div>
      </div>
      
      <div className="container mx-auto px-6 md:px-12 mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs text-white/40">© {new Date().getFullYear()} Shreem Furniture Factories. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <a href="#" className="text-xs text-white/40 hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="text-xs text-white/40 hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
