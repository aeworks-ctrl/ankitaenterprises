import React from 'react';
import { Plus } from 'lucide-react';

const Faq = () => {
  const faqs = [
    {
      q: 'What does "Turnkey Interior Contracting" mean?',
      a: 'Turnkey means we handle everything from the bare shell to the final ready-to-move-in state. This includes civil work, MEP, flooring, false ceilings, painting, custom furniture, and final cleaning. You only deal with one point of contact.'
    },
    {
      q: 'Do you provide design services or just execution?',
      a: 'While our core strength is flawless execution, we work closely with leading architects and designers. If you do not have a designer, we have an in-house design team to provide a complete design-and-build solution.'
    },
    {
      q: 'How do you ensure project timelines are met?',
      a: 'We use advanced project management tools and maintain strict schedules. Because all teams (civil, electrical, carpentry) work under our direct supervision, we eliminate the common delays caused by vendor coordination.'
    },
    {
      q: 'What kind of warranties do you offer?',
      a: 'We provide a comprehensive 1-year snag warranty on all our execution work, and pass on standard manufacturer warranties (often 5-10 years) for materials like plywood, hardware, and electrical fittings.'
    }
  ];

  return (
    <div className="min-h-screen bg-white text-[#2C1F11] font-sans">
      <div className="pt-24 pb-16 px-6 text-center max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-serif text-[#5C4D3C] mb-6">Frequently Asked Questions</h1>
      </div>

      <div className="px-6 pb-24 max-w-3xl mx-auto space-y-4">
        {faqs.map((faq, i) => (
          <details key={i} className="group bg-[#FDFBF7] border border-[#E8DCC4] rounded-xl overflow-hidden">
            <summary className="flex justify-between items-center font-serif text-lg text-[#5C4D3C] p-6 cursor-pointer marker:content-none">
              {faq.q}
              <Plus className="w-5 h-5 text-[#8B7355] group-open:rotate-45 transition-transform" />
            </summary>
            <div className="px-6 pb-6 text-[#2C1F11]/80 leading-relaxed border-t border-[#E8DCC4]/50 pt-4">
              {faq.a}
            </div>
          </details>
        ))}
      </div>
    </div>
  );
};

export default Faq;
