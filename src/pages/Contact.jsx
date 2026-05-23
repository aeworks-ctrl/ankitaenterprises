import React from 'react';
import { MapPin, Phone, Mail, Send } from 'lucide-react';

const Contact = () => {
  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2C1F11] font-sans">
      <div className="pt-24 pb-16 px-6 text-center max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-serif text-[#5C4D3C] mb-6">Start Your Project</h1>
        <p className="text-lg text-[#2C1F11]/80">
          Ready to begin? Contact us for site evaluations, estimates, and execution timelines.
        </p>
      </div>

      <div className="px-6 pb-24 max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl shadow-sm border border-[#E8DCC4] overflow-hidden flex flex-col md:flex-row">
          
          {/* Contact Info */}
          <div className="bg-[#5C4D3C] text-[#FDFBF7] p-10 md:w-1/3 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-serif mb-8 text-[#E8DCC4]">Contact Details</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-[#8B7355] shrink-0 mt-1" />
                  <p className="leading-relaxed">123 Contractor Lane,<br/>Industrial Estate,<br/>Mumbai, India 400001</p>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="w-6 h-6 text-[#8B7355] shrink-0" />
                  <p>+91 98765 43210</p>
                </div>
                <div className="flex items-center gap-4">
                  <Mail className="w-6 h-6 text-[#8B7355] shrink-0" />
                  <p>projects@ankitaenterprises.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="p-10 md:w-2/3">
            <h3 className="text-2xl font-serif text-[#5C4D3C] mb-8">Send an Inquiry</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#2C1F11]/80">Full Name</label>
                  <input type="text" className="w-full p-3 rounded-lg border border-[#E8DCC4] bg-[#FDFBF7] focus:outline-none focus:border-[#8B7355] transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#2C1F11]/80">Phone Number</label>
                  <input type="tel" className="w-full p-3 rounded-lg border border-[#E8DCC4] bg-[#FDFBF7] focus:outline-none focus:border-[#8B7355] transition-colors" placeholder="+91 XXXXX XXXXX" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-[#2C1F11]/80">Project Type</label>
                <select className="w-full p-3 rounded-lg border border-[#E8DCC4] bg-[#FDFBF7] focus:outline-none focus:border-[#8B7355] transition-colors">
                  <option>Residential Interior Execution</option>
                  <option>Commercial Fit-out</option>
                  <option>Civil & Structural Work</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-[#2C1F11]/80">Project Details</label>
                <textarea rows="4" className="w-full p-3 rounded-lg border border-[#E8DCC4] bg-[#FDFBF7] focus:outline-none focus:border-[#8B7355] transition-colors" placeholder="Tell us about your space and requirements..."></textarea>
              </div>
              <button type="button" className="w-full bg-[#5C4D3C] hover:bg-[#2C1F11] text-white py-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2">
                Submit Inquiry <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
