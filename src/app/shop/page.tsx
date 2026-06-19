import Link from 'next/link';
import { CATEGORIES, PRODUCTS } from '@/lib/data/products';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Shop All Products',
  description: 'Browse our complete collection of premium products across all categories.',
};

export default function ShopPage() {
  return (
    <div className="min-h-screen bg-[#fafaf8]">
      <div className="bg-[#0f172a] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h1 className="font-display text-5xl font-bold text-white mb-3">All Categories</h1>
          <p className="text-white/60">Explore {PRODUCTS.length}+ premium products across {CATEGORIES.length} categories</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {CATEGORIES.map(cat => (
            <Link key={cat.id} href={`/category/${cat.slug}`} className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg hover:border-[#10b981]/30 transition-all duration-300">
              <div className="relative overflow-hidden aspect-square img-zoom-container">
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <h3 className="font-semibold text-white text-sm leading-tight">{cat.name}</h3>
                  <p className="text-white/70 text-xs">{cat.productCount}+ items</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
