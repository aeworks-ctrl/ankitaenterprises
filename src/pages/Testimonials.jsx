import React from 'react';
import { ArrowRight } from 'lucide-react';

const Testimonials = () => {
  return (
    <div className="flex flex-col w-full">
      <section className="relative w-full px-6 py-20 lg:py-32 flex flex-col items-center justify-center overflow-hidden bg-[#FDFBF7]">
        <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20 mb-8">
            <span className="text-xs font-bold text-[#B87333] tracking-widest uppercase">Testimonials</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-[#2C1F11] leading-[1.1] mb-6 font-serif">
            Client Voices
          </h1>
          
          <p className="text-[#5C4D3C] text-lg md:text-xl max-w-2xl leading-relaxed mb-10 font-sans">
            Hear from our exclusive clientele about our flawless turnkey execution.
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

export default Testimonials;
