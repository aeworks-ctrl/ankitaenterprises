import React from 'react';
import { ShieldCheck, Users, Target, Award } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2C1F11] font-sans">
      <div className="pt-24 pb-12 px-6">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h1 className="text-4xl md:text-5xl font-serif text-[#5C4D3C]">About Us</h1>
          <p className="text-lg md:text-xl text-[#2C1F11]/80 leading-relaxed">
            We are a premier turnkey interior contracting firm, dedicated to transforming raw spaces into breathtaking realities. With years of expertise in civil execution, design integration, and flawless delivery, we bring your vision to life.
          </p>
        </div>
      </div>

      <div className="px-6 py-12 bg-white">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1 space-y-6">
            <h2 className="text-3xl font-serif text-[#5C4D3C]">Our Philosophy</h2>
            <p className="text-[#2C1F11]/80 leading-relaxed">
              Interior contracting is more than just construction; it's about precision, material knowledge, and timeline management. As turnkey contractors, we handle everything from civil changes and MEP (Mechanical, Electrical, Plumbing) to the final coat of paint and custom millwork.
            </p>
            <ul className="space-y-4 pt-4">
              {[
                'Single point of contact for the entire project',
                'Uncompromising quality in materials and craftsmanship',
                'Strict adherence to timelines and budgets'
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#8B7355]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex-1 w-full bg-[#F5F0E6] p-8 rounded-xl shadow-sm border border-[#E8DCC4]">
            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: Users, label: 'Expert Team', value: '50+' },
                { icon: Target, label: 'Projects', value: '200+' },
                { icon: Award, label: 'Years Exp.', value: '15+' },
                { icon: ShieldCheck, label: 'Guarantee', value: '100%' }
              ].map((stat, i) => (
                <div key={i} className="text-center p-4">
                  <stat.icon className="w-8 h-8 mx-auto mb-3 text-[#8B7355]" />
                  <div className="text-2xl font-serif text-[#5C4D3C]">{stat.value}</div>
                  <div className="text-sm text-[#2C1F11]/70">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
