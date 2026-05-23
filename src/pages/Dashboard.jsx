import React from 'react';
import { Activity, Clock, FileText, CheckCircle2 } from 'lucide-react';

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2C1F11] font-sans">
      <div className="pt-24 pb-8 px-6 max-w-7xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-serif text-[#5C4D3C] mb-2">Client Portal</h1>
        <p className="text-[#2C1F11]/70">Track your project progress and access documents.</p>
      </div>

      <div className="px-6 pb-24 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Project Status', value: 'In Progress', icon: Activity },
            { label: 'Days Elapsed', value: '45 / 120', icon: Clock },
            { label: 'Drawings Apprvd', value: '100%', icon: CheckCircle2 },
            { label: 'Pending Bills', value: '₹0.00', icon: FileText }
          ].map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-xl border border-[#E8DCC4] shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <div className="text-sm text-[#2C1F11]/60 font-medium uppercase tracking-wider">{stat.label}</div>
                <stat.icon className="w-5 h-5 text-[#8B7355]" />
              </div>
              <div className="text-2xl font-serif text-[#5C4D3C]">{stat.value}</div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl border border-[#E8DCC4] p-6 shadow-sm">
          <h2 className="text-xl font-serif text-[#5C4D3C] mb-6">Recent Updates</h2>
          <div className="space-y-6">
            {[
              { date: 'May 20, 2026', task: 'Electrical wiring completed in Master Bedroom.' },
              { date: 'May 18, 2026', task: 'False ceiling framing started in Living Area.' },
              { date: 'May 15, 2026', task: 'Civil modifications and debris clearance complete.' }
            ].map((update, i) => (
              <div key={i} className="flex gap-4 items-start pb-6 border-b border-[#E8DCC4]/50 last:border-0 last:pb-0">
                <div className="w-2 h-2 mt-2 rounded-full bg-[#8B7355] shrink-0"></div>
                <div>
                  <div className="text-[#2C1F11]/80">{update.task}</div>
                  <div className="text-sm text-[#8B7355] mt-1">{update.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
