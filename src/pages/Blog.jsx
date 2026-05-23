import React from 'react';
import { Calendar, ArrowRight } from 'lucide-react';

const Blog = () => {
  const posts = [
    {
      title: 'Why Turnkey Contracting is Better Than Hiring Multiple Vendors',
      date: 'May 15, 2026',
      excerpt: 'Discover the hidden costs and scheduling nightmares of managing multiple contractors, and why a single-point turnkey solution saves money.'
    },
    {
      title: 'The Importance of Proper MEP Planning in Luxury Interiors',
      date: 'April 28, 2026',
      excerpt: 'Mechanical, Electrical, and Plumbing (MEP) are the invisible lifelines of any space. Learn why early integration is critical.'
    },
    {
      title: 'Material Selection: Engineered Wood vs Solid Wood',
      date: 'April 10, 2026',
      excerpt: 'A comprehensive guide on choosing the right materials for custom millwork and cabinetry in Indian climatic conditions.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2C1F11] font-sans">
      <div className="pt-24 pb-16 px-6 text-center max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-serif text-[#5C4D3C] mb-6">Execution Insights</h1>
        <p className="text-lg text-[#2C1F11]/80">
          Expert articles, technical guides, and industry updates from our contracting team.
        </p>
      </div>

      <div className="px-6 pb-24 max-w-4xl mx-auto space-y-8">
        {posts.map((post, i) => (
          <article key={i} className="bg-white p-6 md:p-8 rounded-xl border border-[#E8DCC4] hover:shadow-md transition-shadow group cursor-pointer">
            <div className="flex items-center gap-2 text-sm text-[#8B7355] mb-4">
              <Calendar className="w-4 h-4" />
              {post.date}
            </div>
            <h2 className="text-2xl font-serif text-[#5C4D3C] mb-4 group-hover:text-[#8B7355] transition-colors">{post.title}</h2>
            <p className="text-[#2C1F11]/70 leading-relaxed mb-6">{post.excerpt}</p>
            <div className="flex items-center gap-2 text-[#8B7355] font-medium">
              Read Article <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Blog;
