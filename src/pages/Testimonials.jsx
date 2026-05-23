import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const reviews = [
    {
      name: 'Rajesh Sharma',
      role: 'Homeowner',
      text: 'The turnkey execution for our 4BHK villa was flawless. They managed everything from civil changes to the final polish. Delivered exactly on schedule.'
    },
    {
      name: 'Priya Desai',
      role: 'Corporate Director',
      text: 'Executing our 10,000 sq ft office space was a massive challenge. Their team handled the MEP and interiors seamlessly without disrupting our operations.'
    },
    {
      name: 'Amit Patel',
      role: 'Restaurant Owner',
      text: 'Their attention to detail in the custom millwork and finishing is unmatched. Highly recommend them for premium commercial fit-outs.'
    }
  ];

  return (
    <div className="min-h-screen bg-white text-[#2C1F11] font-sans">
      <div className="pt-24 pb-16 px-6 text-center max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-serif text-[#5C4D3C] mb-6">Client Testimonials</h1>
        <p className="text-lg text-[#2C1F11]/80">
          Don't just take our word for it. Hear what our clients have to say about our execution and delivery.
        </p>
      </div>

      <div className="px-6 pb-24 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <div key={i} className="bg-[#FDFBF7] p-8 rounded-xl border border-[#E8DCC4] relative">
              <Quote className="absolute top-6 right-6 w-10 h-10 text-[#E8DCC4] opacity-50" />
              <div className="flex gap-1 mb-6">
                {[1,2,3,4,5].map(star => <Star key={star} className="w-5 h-5 fill-[#8B7355] text-[#8B7355]" />)}
              </div>
              <p className="text-[#2C1F11]/80 leading-relaxed mb-8 italic">"{review.text}"</p>
              <div>
                <div className="font-serif text-[#5C4D3C] text-lg">{review.name}</div>
                <div className="text-sm text-[#2C1F11]/60">{review.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
