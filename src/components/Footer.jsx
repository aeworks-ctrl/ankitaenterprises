import React from 'react';
import { Crown } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full bg-[#2C1F11] border-t border-[#D4AF37]/20 pt-16 pb-8 px-6 lg:px-12 text-[#FDFBF7]">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center gap-8">
        <div className="w-16 h-16 rounded-2xl bg-[#D4AF37]/10 flex items-center justify-center mb-2">
          <Crown className="w-8 h-8 text-[#D4AF37]" />
        </div>
        <h3 className="text-3xl font-extrabold tracking-tight font-serif text-white">Ankita<span className="text-[#D4AF37]">.</span></h3>
        <p className="text-[#D4AF37] text-base max-w-sm font-sans opacity-80">
          Premium execution. Golden standards. Mobile-first engineering.
        </p>
        <div className="flex flex-wrap justify-center gap-6 mt-4">
          <a href="#" className="text-white hover:text-[#D4AF37] transition-colors text-sm font-bold uppercase tracking-widest">Terms</a>
          <a href="#" className="text-white hover:text-[#D4AF37] transition-colors text-sm font-bold uppercase tracking-widest">Privacy</a>
          <a href="#" className="text-white hover:text-[#D4AF37] transition-colors text-sm font-bold uppercase tracking-widest">Contact</a>
        </div>
        <div className="w-full h-px bg-[#D4AF37]/20 my-4" />
        <p className="text-white/50 text-xs font-sans">
          © {new Date().getFullYear()} Ankita Enterprises. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
