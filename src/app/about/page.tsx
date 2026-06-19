import type { Metadata } from 'next';
import Link from 'next/link';
import { Award, Globe, Users, Leaf, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About LUXE',
  description: 'Learn about LUXE — our story, mission, and commitment to premium quality.',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#fafaf8]">
      {/* Hero */}
      <div className="relative bg-[#0f172a] overflow-hidden py-24">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=1400" alt="" className="w-full h-full object-cover opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a] to-transparent" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-[#10b981] text-sm font-semibold uppercase tracking-widest mb-4">Our Story</p>
          <h1 className="font-display text-5xl lg:text-7xl font-bold text-white mb-6">
            Where Luxury<br />Meets <span className="font-editorial text-[#10b981]">Accessibility</span>
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Founded in 2019, LUXE set out to democratize premium shopping — making world-class products accessible to everyone who values quality.
          </p>
        </div>
      </div>

      {/* Mission */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-[#10b981] text-sm font-semibold uppercase tracking-widest mb-4">Our Mission</p>
            <h2 className="font-display text-4xl font-bold text-[#0f172a] mb-6">Curating the World's Finest Products</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              We believe that exceptional products have the power to elevate everyday moments. That's why every item on LUXE goes through a rigorous curation process — verified for authenticity, tested for quality, and selected for its ability to deliver a truly premium experience.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              From electronics that define the future to fashion that stands the test of time, from furniture that transforms spaces to skincare that transforms skin — we bring you the extraordinary, every day.
            </p>
            <Link href="/shop" className="inline-flex items-center gap-2 bg-[#0f172a] text-white px-7 py-4 rounded-2xl font-semibold text-sm hover:bg-[#10b981] transition-all magnetic-btn">
              Explore Our Collection <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Award, title: '100% Authentic', desc: 'Every product is sourced from authorized partners and brand distributors.' },
              { icon: Globe, title: 'Global Brands', desc: '1200+ premium brands from around the world, curated for you.' },
              { icon: Users, title: '50K+ Members', desc: 'A growing community of discerning shoppers who value quality.' },
              { icon: Leaf, title: 'Sustainable', desc: 'Committed to responsible sourcing and eco-friendly packaging.' },
            ].map(item => (
              <div key={item.title} className="bg-white rounded-2xl border border-gray-100 p-5">
                <div className="w-10 h-10 bg-[#10b981]/10 rounded-xl flex items-center justify-center mb-4">
                  <item.icon size={20} className="text-[#10b981]" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
