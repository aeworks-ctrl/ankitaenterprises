import React from 'react';
import { ArrowRight } from 'lucide-react';

const Portfolio = () => {
  const projects = [
    { title: 'Luxury Villa Execution', category: 'Residential', img: 'residential_villa.png' },
    { title: 'Corporate HQ Fit-out', category: 'Commercial', img: 'civil_execution.png' },
    { title: 'Boutique Hotel Interiors', category: 'Hospitality', img: 'hero_interior.png' },
    { title: 'Modern Penthouse', category: 'Residential', img: 'residential_villa.png' },
    { title: 'Retail Flagship Store', category: 'Commercial', img: 'civil_execution.png' },
    { title: 'Restoration Project', category: 'Civil', img: 'hero_interior.png' }
  ];

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2C1F11] font-sans">
      <div className="pt-24 pb-12 px-6 text-center max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-serif text-[#5C4D3C] mb-6">Our Portfolio</h1>
        <p className="text-lg text-[#2C1F11]/80">
          Explore our completed turnkey projects across residential, commercial, and hospitality sectors.
        </p>
      </div>

      <div className="px-6 pb-24 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((item, i) => (
            <div key={i} className="group relative overflow-hidden rounded-xl bg-[#F5F0E6] aspect-square">
              <img 
                src={'/' + item.img} 
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                onError={(e) => { e.target.src = 'https://via.placeholder.com/600x600?text=Project+Image'; }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <span className="text-[#E8DCC4] text-sm font-medium tracking-wider uppercase mb-2">{item.category}</span>
                <h3 className="text-white text-2xl font-serif flex items-center justify-between">
                  {item.title}
                  <ArrowRight className="w-6 h-6" />
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
