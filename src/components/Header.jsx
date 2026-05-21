import React, { useState } from 'react';
import { Menu, X, Crown } from 'lucide-react';
import { Link } from 'react-router-dom';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#FDFBF7]/90 backdrop-blur-lg border-b border-[#D4AF37]/20">
      <div className="flex items-center justify-between px-6 py-4 lg:px-12 lg:py-6">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-[#2C1F11] flex items-center justify-center shadow-lg group-hover:bg-[#D4AF37] transition-colors">
            <Crown className="w-5 h-5 text-[#D4AF37] group-hover:text-[#2C1F11] transition-colors" />
          </div>
          <span className="font-serif font-extrabold text-2xl tracking-tight text-[#2C1F11]">
            Ankita<span className="text-[#D4AF37]">.</span>
          </span>
        </Link>

        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 rounded-lg bg-[#2C1F11]/5 text-[#2C1F11] hover:bg-[#2C1F11]/10 transition-colors"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        <nav className="hidden lg:flex items-center gap-8">
          {['Home', 'About', 'Services', 'Portfolio', 'Contact'].map((item) => (
            <Link key={item} to={item === 'Home' ? '/' : '/' + item.toLowerCase()} className="text-sm font-bold text-[#5C4D3C] hover:text-[#D4AF37] transition-colors uppercase tracking-widest font-sans">
              {item}
            </Link>
          ))}
          <Link to="/contact" className="px-6 py-2.5 rounded-full bg-[#D4AF37] text-[#2C1F11] font-bold text-sm hover:bg-[#2C1F11] hover:text-white transition-colors shadow-md">
            Consultation
          </Link>
        </nav>
      </div>

      <div className={`lg:hidden absolute top-full left-0 w-full bg-[#FDFBF7] border-b border-[#D4AF37]/20 overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 py-6 shadow-2xl' : 'max-h-0 py-0'}`}>
        <nav className="flex flex-col items-center gap-6 px-6">
          {['Home', 'About', 'Services', 'Portfolio', 'Contact'].map((item) => (
            <Link key={item} to={item === 'Home' ? '/' : '/' + item.toLowerCase()} onClick={() => setIsOpen(false)} className="text-lg font-bold text-[#2C1F11] uppercase tracking-widest font-serif">
              {item}
            </Link>
          ))}
          <Link to="/contact" className="w-full mt-4 px-6 py-4 text-center rounded-xl bg-[#2C1F11] text-white font-bold text-base hover:bg-[#D4AF37] hover:text-[#2C1F11] transition-colors">
            Get Consultation
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
