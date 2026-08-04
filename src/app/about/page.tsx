import type { Metadata } from 'next';
import Link from 'next/link';
import { Award, Globe, Users, Leaf, ArrowRight, ShieldCheck, Truck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us — LUXE',
  description: 'Learn about LUXE — our story, mission, and commitment to premium quality.',
};

const STATS = [
  { value: '50K+', label: 'Happy Members' },
  { value: '1,200+', label: 'Premium Brands' },
  { value: '4.9★', label: 'Avg. Rating' },
  { value: '2019', label: 'Founded' },
];

const VALUES = [
  { icon: Award, title: '100% Authentic', desc: 'Every product is sourced from authorized partners and verified brand distributors.' },
  { icon: Globe, title: 'Global Brands', desc: '1200+ premium brands from around the world, curated for discerning shoppers.' },
  { icon: Users, title: '50K+ Members', desc: 'A growing community of shoppers who value quality over quantity.' },
  { icon: Leaf, title: 'Sustainable', desc: 'Committed to responsible sourcing and eco-friendly packaging at every step.' },
];

const TEAM = [
  { name: 'Arjun Mehta', role: 'Founder & CEO', image: 'https://i.pravatar.cc/150?img=11' },
  { name: 'Priya Sharma', role: 'Head of Curation', image: 'https://i.pravatar.cc/150?img=47' },
  { name: 'Rahul Nair', role: 'CTO', image: 'https://i.pravatar.cc/150?img=59' },
  { name: 'Ananya Kapoor', role: 'Creative Director', image: 'https://i.pravatar.cc/150?img=32' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FBF5EE', fontFamily: 'Lato, sans-serif' }}>

      {/* Hero */}
      <div className="relative overflow-hidden py-24" style={{ backgroundColor: '#1B3A2D' }}>
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=1400"
            alt=""
            className="w-full h-full object-cover opacity-10"
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom right, #1B3A2D, transparent)' }} />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p
            className="font-bold tracking-[0.22em] mb-4"
            style={{ color: '#C9A96E', fontSize: '10px', textTransform: 'uppercase' }}
          >
            Our Story
          </p>
          <h1
            style={{ fontFamily: 'Playfair Display, serif', color: '#fff', fontSize: 'clamp(2.2rem, 5vw, 4rem)', fontWeight: 700, lineHeight: 1.15, marginBottom: '1.25rem' }}
          >
            Where Luxury Meets<br />
            <span style={{ color: '#C9A96E' }}>Accessibility</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1rem', maxWidth: '36rem', margin: '0 auto', lineHeight: 1.7 }}>
            Founded in 2019, LUXE set out to democratize premium shopping — making world-class products accessible to everyone who values quality.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div style={{ backgroundColor: '#1a1a1a' }} className="py-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {STATS.map(stat => (
              <div key={stat.label}>
                <div
                  style={{ fontFamily: 'Playfair Display, serif', color: '#C9A96E', fontSize: '2rem', fontWeight: 700 }}
                >
                  {stat.value}
                </div>
                <div
                  className="font-bold tracking-wide mt-1"
                  style={{ color: 'rgba(255,255,255,0.55)', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.15em' }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mission */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p
              className="font-bold tracking-[0.22em] mb-4"
              style={{ color: '#8B5E3C', fontSize: '10px', textTransform: 'uppercase' }}
            >
              Our Mission
            </p>
            <h2
              style={{ fontFamily: 'Playfair Display, serif', color: '#1a1a1a', fontSize: '2.25rem', fontWeight: 700, marginBottom: '1.25rem', lineHeight: 1.25 }}
            >
              Curating the World&apos;s Finest Products
            </h2>
            <p style={{ color: '#555', lineHeight: 1.8, marginBottom: '1rem', fontSize: '0.93rem' }}>
              We believe that exceptional products have the power to elevate everyday moments. That&apos;s why every item on LUXE goes through a rigorous curation process — verified for authenticity, tested for quality, and selected for its ability to deliver a truly premium experience.
            </p>
            <p style={{ color: '#555', lineHeight: 1.8, marginBottom: '2rem', fontSize: '0.93rem' }}>
              From electronics that define the future to fashion that stands the test of time — we bring you the extraordinary, every day.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 font-bold text-sm transition-all duration-200 hover:opacity-90"
              style={{ backgroundColor: '#1B3A2D', color: '#fff', padding: '0.75rem 1.75rem', borderRadius: '2px', textTransform: 'uppercase', letterSpacing: '0.08em' }}
            >
              Explore Our Collection <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {VALUES.map(item => (
              <div
                key={item.title}
                className="p-5"
                style={{ backgroundColor: '#fff', borderRadius: 0, border: '1px solid rgba(232,213,187,0.6)' }}
              >
                <div
                  className="w-10 h-10 flex items-center justify-center mb-4"
                  style={{ backgroundColor: 'rgba(139,94,60,0.1)', borderRadius: '2px' }}
                >
                  <item.icon size={20} style={{ color: '#8B5E3C' }} />
                </div>
                <h3 className="font-bold mb-2" style={{ color: '#1a1a1a', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  {item.title}
                </h3>
                <p style={{ color: '#777', fontSize: '0.78rem', lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Brand Story Image */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="relative overflow-hidden" style={{ borderRadius: 0 }}>
          <img
            src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1400"
            alt="Our showroom"
            className="w-full object-cover"
            style={{ maxHeight: '420px' }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
          <div className="absolute inset-0 flex items-center px-12">
            <div style={{ maxWidth: '440px' }}>
              <p
                className="font-bold tracking-[0.22em] mb-3"
                style={{ color: '#C9A96E', fontSize: '10px', textTransform: 'uppercase' }}
              >
                Our Promise
              </p>
              <h3
                style={{ fontFamily: 'Playfair Display, serif', color: '#fff', fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.75rem' }}
              >
                Quality You Can Trust, <br />Every Single Time
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.87rem', lineHeight: 1.7 }}>
                Every product on LUXE is backed by our authenticity guarantee. No counterfeits, no compromises.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Team */}
      <div style={{ backgroundColor: '#fff', borderTop: '1px solid rgba(232,213,187,0.6)' }} className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p
              className="font-bold tracking-[0.22em] mb-3"
              style={{ color: '#8B5E3C', fontSize: '10px', textTransform: 'uppercase' }}
            >
              The People Behind LUXE
            </p>
            <h2
              style={{ fontFamily: 'Playfair Display, serif', color: '#1a1a1a', fontSize: '2rem', fontWeight: 700 }}
            >
              Meet Our Team
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {TEAM.map(member => (
              <div key={member.name} className="text-center">
                <div
                  className="overflow-hidden mx-auto mb-4"
                  style={{ width: '120px', height: '120px', borderRadius: 0, border: '2px solid rgba(232,213,187,0.8)' }}
                >
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <h4 className="font-bold" style={{ color: '#1a1a1a', fontSize: '0.9rem', fontFamily: 'Playfair Display, serif' }}>
                  {member.name}
                </h4>
                <p
                  className="font-bold tracking-[0.15em] mt-1"
                  style={{ color: '#8B5E3C', fontSize: '10px', textTransform: 'uppercase' }}
                >
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="py-12" style={{ backgroundColor: '#FBF5EE' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { icon: ShieldCheck, title: 'Authenticity Guaranteed', desc: 'Every product is 100% genuine' },
              { icon: Truck, title: 'Free Delivery', desc: 'On orders above ₹999' },
              { icon: Award, title: '30-Day Returns', desc: 'Hassle-free return policy' },
            ].map(badge => (
              <div
                key={badge.title}
                className="flex items-center gap-4 p-5"
                style={{ backgroundColor: '#fff', borderRadius: 0, border: '1px solid rgba(232,213,187,0.6)' }}
              >
                <div
                  className="w-11 h-11 flex items-center justify-center shrink-0"
                  style={{ backgroundColor: 'rgba(27,58,45,0.08)', borderRadius: '2px' }}
                >
                  <badge.icon size={20} style={{ color: '#1B3A2D' }} />
                </div>
                <div>
                  <p className="font-bold" style={{ color: '#1a1a1a', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    {badge.title}
                  </p>
                  <p style={{ color: '#888', fontSize: '0.78rem' }}>{badge.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
