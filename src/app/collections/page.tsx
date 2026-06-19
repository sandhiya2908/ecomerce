import Link from 'next/link';
import { CATEGORIES } from '@/lib/data/products';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Collections' };

const COLLECTIONS = [
  { title: 'Tech Essentials', desc: 'Cutting-edge electronics & gadgets', image: 'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=800', slug: '/category/electronics', badge: 'Popular' },
  { title: 'Luxury Fashion', desc: 'Premium men\'s & women\'s apparel', image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800', slug: '/category/fashion-women', badge: 'New Season' },
  { title: 'Home & Living', desc: 'Furniture & decor for modern homes', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800', slug: '/category/furniture', badge: 'Trending' },
  { title: 'Beauty & Skincare', desc: 'Premium skincare & beauty products', image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800', slug: '/category/beauty', badge: 'Editor\'s Pick' },
  { title: 'Fine Watches', desc: 'Swiss & luxury timepieces', image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800', slug: '/category/watches', badge: 'Exclusive' },
  { title: 'Premium Footwear', desc: 'Handcrafted shoes & sneakers', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800', slug: '/category/footwear', badge: 'Just In' },
];

export default function CollectionsPage() {
  return (
    <div className="min-h-screen bg-[#fafaf8]">
      <div className="bg-[#0f172a] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="font-display text-5xl font-bold text-white mb-3">Collections</h1>
          <p className="text-white/60">Curated selections from the world's finest brands</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {COLLECTIONS.map((col, i) => (
            <Link key={col.title} href={col.slug} className="group relative overflow-hidden rounded-3xl aspect-[4/3] block hover:shadow-2xl transition-all duration-500">
              <img src={col.image} alt={col.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute top-4 left-4">
                <span className="bg-[#10b981] text-white text-xs font-bold px-3 py-1 rounded-full">{col.badge}</span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-display text-2xl font-bold text-white mb-1">{col.title}</h3>
                <p className="text-white/70 text-sm">{col.desc}</p>
                <div className="mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-white text-sm font-medium border-b border-white/50">Shop Collection →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
