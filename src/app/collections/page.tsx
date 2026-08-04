import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Collections — LUXE' };

const COLLECTIONS = [
  {
    title: 'Tech Essentials',
    desc: 'Cutting-edge electronics & gadgets for the modern lifestyle',
    image: 'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=800',
    slug: '/category/electronics',
    badge: 'Popular',
  },
  {
    title: 'Luxury Fashion',
    desc: 'Premium men\'s & women\'s apparel from world-class designers',
    image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800',
    slug: '/category/fashion-women',
    badge: 'New Season',
  },
  {
    title: 'Home & Living',
    desc: 'Furniture & decor that transforms your space',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800',
    slug: '/category/furniture',
    badge: 'Trending',
  },
  {
    title: 'Beauty & Skincare',
    desc: 'Premium skincare rituals and beauty essentials',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800',
    slug: '/category/beauty',
    badge: "Editor's Pick",
  },
  {
    title: 'Fine Watches',
    desc: 'Swiss & luxury timepieces for every occasion',
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800',
    slug: '/category/watches',
    badge: 'Exclusive',
  },
  {
    title: 'Premium Footwear',
    desc: 'Handcrafted shoes & sneakers built to last',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800',
    slug: '/category/footwear',
    badge: 'Just In',
  },
];

const FEATURED_PAIR = [
  {
    title: 'Men\'s Collection',
    desc: 'Timeless tailoring & everyday essentials',
    image: 'https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=800',
    slug: '/category/fashion-men',
    badge: 'New Arrivals',
  },
  {
    title: 'Fitness & Wellness',
    desc: 'Everything you need to move, recover, and thrive',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800',
    slug: '/category/fitness',
    badge: 'Staff Picks',
  },
];

export default function CollectionsPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FBF5EE', fontFamily: 'Lato, sans-serif' }}>

      {/* Hero Banner */}
      <div style={{ backgroundColor: '#1B3A2D' }} className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <p
            className="font-bold tracking-[0.22em] mb-3"
            style={{ color: '#C9A96E', fontSize: '10px', textTransform: 'uppercase' }}
          >
            Curated For You
          </p>
          <h1
            style={{ fontFamily: 'Playfair Display, serif', color: '#fff', fontSize: '2.75rem', fontWeight: 700 }}
          >
            Collections
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.6)', marginTop: '0.5rem', fontSize: '0.9rem' }}>
            Curated selections from the world&apos;s finest brands
          </p>
        </div>
      </div>

      {/* Main Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="flex items-center gap-3 mb-8">
          <h2
            className="font-bold tracking-wide"
            style={{ fontSize: '15px', textTransform: 'uppercase', color: '#1a1a1a' }}
          >
            All Collections
          </h2>
          <div className="flex-1 h-px" style={{ backgroundColor: '#E8D5BB' }} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {COLLECTIONS.map(col => (
            <Link
              key={col.title}
              href={col.slug}
              className="group relative overflow-hidden block hover:shadow-lg transition-all duration-500"
              style={{ borderRadius: 0, aspectRatio: '4/3' }}
            >
              <img
                src={col.image}
                alt={col.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                style={{ display: 'block' }}
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

              {/* Badge */}
              <div className="absolute top-4 left-4">
                <span
                  className="font-bold"
                  style={{
                    backgroundColor: '#C9A96E',
                    color: '#1B3A2D',
                    fontSize: '10px',
                    padding: '3px 10px',
                    borderRadius: '2px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                  }}
                >
                  {col.badge}
                </span>
              </div>

              {/* Text overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3
                  style={{ fontFamily: 'Playfair Display, serif', color: '#fff', fontWeight: 700, fontSize: '1.35rem', marginBottom: '0.3rem' }}
                >
                  {col.title}
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.8rem' }}>{col.desc}</p>
                <div
                  className="mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ color: '#C9A96E', fontSize: '0.82rem', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase' }}
                >
                  Shop Collection →
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Wide Feature Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
          {FEATURED_PAIR.map(col => (
            <Link
              key={col.title}
              href={col.slug}
              className="group relative overflow-hidden block hover:shadow-lg transition-all duration-500"
              style={{ borderRadius: 0, aspectRatio: '16/7' }}
            >
              <img
                src={col.image}
                alt={col.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent" />
              <div className="absolute top-4 left-4">
                <span
                  className="font-bold"
                  style={{
                    backgroundColor: '#1B3A2D',
                    color: '#C9A96E',
                    fontSize: '10px',
                    padding: '3px 10px',
                    borderRadius: '2px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                  }}
                >
                  {col.badge}
                </span>
              </div>
              <div className="absolute bottom-0 left-0 p-6">
                <h3
                  style={{ fontFamily: 'Playfair Display, serif', color: '#fff', fontWeight: 700, fontSize: '1.5rem', marginBottom: '0.3rem' }}
                >
                  {col.title}
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.82rem' }}>{col.desc}</p>
                <div
                  className="mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ color: '#C9A96E', fontSize: '0.82rem', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase' }}
                >
                  Shop Collection →
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
