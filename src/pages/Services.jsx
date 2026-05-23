import React from 'react';
import { HardHat, Home, Building2, PaintBucket, Wrench, Ruler } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Home,
      title: 'Residential Interiors',
      desc: 'Complete turnkey solutions for luxury villas and apartments, including custom modular kitchens, wardrobes, and high-end finishes.'
    },
    {
      icon: Building2,
      title: 'Commercial Fit-outs',
      desc: 'End-to-end execution for offices, retail stores, and hospitality venues, focusing on ergonomics, brand identity, and fast-track delivery.'
    },
    {
      icon: HardHat,
      title: 'Civil Execution',
      desc: 'Structural modifications, masonry, waterproofing, and foundational interior work managed by expert civil engineers.'
    },
    {
      icon: Wrench,
      title: 'MEP Services',
      desc: 'Integrated Mechanical, Electrical, and Plumbing services ensuring safety, compliance, and flawless functionality.'
    },
    {
      icon: Ruler,
      title: 'Custom Millwork',
      desc: 'Bespoke furniture, panelling, and carpentry crafted in our dedicated workshops to exact specifications.'
    },
    {
      icon: PaintBucket,
      title: 'Finishing & Decor',
      desc: 'Premium painting, wallpaper installation, flooring, false ceilings, and final touches that define luxury.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2C1F11] font-sans">
      <div className="pt-24 pb-16 px-6 text-center max-w-3xl mx-auto space-y-6">
        <h1 className="text-4xl md:text-5xl font-serif text-[#5C4D3C]">Our Services</h1>
        <p className="text-lg text-[#2C1F11]/80">
          As a comprehensive turnkey contractor, we manage every aspect of your interior project, eliminating the hassle of dealing with multiple vendors.
        </p>
      </div>

      <div className="px-6 pb-24">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((svc, i) => (
            <div key={i} className="bg-white p-8 rounded-xl shadow-sm border border-[#E8DCC4] hover:shadow-md transition-shadow group">
              <div className="w-12 h-12 bg-[#F5F0E6] rounded-full flex items-center justify-center mb-6 group-hover:bg-[#8B7355] transition-colors">
                <svc.icon className="w-6 h-6 text-[#8B7355] group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-serif text-[#5C4D3C] mb-3">{svc.title}</h3>
              <p className="text-[#2C1F11]/70 leading-relaxed">{svc.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
