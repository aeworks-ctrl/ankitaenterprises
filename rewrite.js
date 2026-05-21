const fs = require('fs');
const path = require('path');

const pagesDir = path.join(__dirname, 'src', 'pages');
const compDir = path.join(__dirname, 'src', 'components');

const template = (name, title, subtitle) => `import React from 'react';
import { ArrowRight } from 'lucide-react';

const ${name} = () => {
  return (
    <div className="flex flex-col w-full">
      <section className="relative w-full px-6 py-20 lg:py-32 flex flex-col items-center justify-center overflow-hidden bg-[#FDFBF7]">
        <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20 mb-8">
            <span className="text-xs font-bold text-[#B87333] tracking-widest uppercase">${name}</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-[#2C1F11] leading-[1.1] mb-6 font-serif">
            ${title}
          </h1>
          
          <p className="text-[#5C4D3C] text-lg md:text-xl max-w-2xl leading-relaxed mb-10 font-sans">
            ${subtitle}
          </p>
          
          <button className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-[#2C1F11] text-white font-bold text-lg hover:bg-[#D4AF37] hover:text-[#2C1F11] transition-all shadow-xl shadow-[#2C1F11]/10">
            Learn More <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      <section className="w-full px-6 py-24 bg-white border-y border-[#D4AF37]/10">
        <div className="max-w-4xl mx-auto flex flex-col gap-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="flex flex-col p-8 rounded-3xl bg-[#FDFBF7] border border-[#D4AF37]/20 hover:shadow-lg transition-shadow">
                <h3 className="text-2xl font-bold text-[#2C1F11] mb-3 font-serif">Feature {item}</h3>
                <p className="text-[#5C4D3C] leading-relaxed font-sans">A mobile-first approach to delivering high-end, premium golden-themed experiences across all viewports.</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ${name};
`;

const pages = [
  { name: 'Home', title: 'Design Without Limits', subtitle: 'A premium, perfectly scaled architecture that begins on your phone.' },
  { name: 'About', title: 'Our Heritage', subtitle: 'Building Grade-A interior experiences with uncompromising quality.' },
  { name: 'Services', title: 'Elite Execution', subtitle: 'From civil modifications to high-end bespoke finishes.' },
  { name: 'Portfolio', title: 'Signature Works', subtitle: 'Explore our portfolio of premium residential and commercial spaces.' },
  { name: 'Testimonials', title: 'Client Voices', subtitle: 'Hear from our exclusive clientele about our flawless turnkey execution.' },
  { name: 'Blog', title: 'Design Insights', subtitle: 'The latest trends and engineering feats in modern interiors.' },
  { name: 'Faq', title: 'Questions Answered', subtitle: 'Everything you need to know about our end-to-end process.' },
  { name: 'Contact', title: 'Let\'s Connect', subtitle: 'Ready to elevate your space? Get in touch with our team today.' },
  { name: 'Dashboard', title: 'Client Portal', subtitle: 'Manage your project milestones and review structural plans.' }
];

pages.forEach(p => {
  fs.writeFileSync(path.join(pagesDir, \`\${p.name}.jsx\`), template(p.name, p.title, p.subtitle));
});

const headerStr = \`import React, { useState } from 'react';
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
            <Link key={item} to={item === 'Home' ? '/' : \`/\${item.toLowerCase()}\`} className="text-sm font-bold text-[#5C4D3C] hover:text-[#D4AF37] transition-colors uppercase tracking-widest font-sans">
              {item}
            </Link>
          ))}
          <Link to="/contact" className="px-6 py-2.5 rounded-full bg-[#D4AF37] text-[#2C1F11] font-bold text-sm hover:bg-[#2C1F11] hover:text-white transition-colors shadow-md">
            Consultation
          </Link>
        </nav>
      </div>

      <div className={\`lg:hidden absolute top-full left-0 w-full bg-[#FDFBF7] border-b border-[#D4AF37]/20 overflow-hidden transition-all duration-300 \${isOpen ? 'max-h-96 py-6 shadow-2xl' : 'max-h-0 py-0'}\`}>
        <nav className="flex flex-col items-center gap-6 px-6">
          {['Home', 'About', 'Services', 'Portfolio', 'Contact'].map((item) => (
            <Link key={item} to={item === 'Home' ? '/' : \`/\${item.toLowerCase()}\`} onClick={() => setIsOpen(false)} className="text-lg font-bold text-[#2C1F11] uppercase tracking-widest font-serif">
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
\`;

const footerStr = \`import React from 'react';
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
\`;

fs.writeFileSync(path.join(compDir, 'Header.jsx'), headerStr);
fs.writeFileSync(path.join(compDir, 'Footer.jsx'), footerStr);

console.log("Rewrite complete.");
