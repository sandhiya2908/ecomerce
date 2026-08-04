import Link from 'next/link';
import { CATEGORIES, PRODUCTS } from '@/lib/data/products';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Shop All Products',
  description: 'Browse our complete collection of premium products across all categories.',
};

export default function ShopPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FBF5EE', fontFamily: 'Lato, sans-serif' }}>
      {/* Hero Banner */}
      <div style={{ backgroundColor: '#1B3A2D' }} className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p
            className="mb-3 font-bold tracking-[0.22em]"
            style={{ color: '#C9A96E', fontSize: '10px', textTransform: 'uppercase', fontFamily: 'Lato, sans-serif' }}
          >
            All Departments
          </p>
          <h1
            style={{ fontFamily: 'Playfair Display, serif', color: '#fff', fontSize: '2.75rem', fontWeight: 700, letterSpacing: '0.01em' }}
          >
            Shop All Categories
          </h1>
          <p className="mt-2" style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.9rem' }}>
            Explore {PRODUCTS.length}+ premium products across {CATEGORIES.length} categories
          </p>
        </div>
      </div>

      {/* Category Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex items-center gap-3 mb-7">
          <h2
            className="font-bold tracking-wide"
            style={{ fontSize: '15px', textTransform: 'uppercase', color: '#1a1a1a', fontFamily: 'Lato, sans-serif' }}
          >
            Browse Categories
          </h2>
          <div className="flex-1 h-px" style={{ backgroundColor: '#E8D5BB' }} />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {CATEGORIES.map(cat => (
            <Link
              key={cat.id}
              href={`/category/${cat.slug}`}
              className="group overflow-hidden hover:shadow-md transition-all duration-300"
              style={{ borderRadius: 0, border: '1px solid rgba(232,213,187,0.6)', backgroundColor: '#fff' }}
            >
              <div className="relative overflow-hidden aspect-square">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <h3
                    className="font-bold leading-tight"
                    style={{ color: '#fff', fontSize: '0.8rem', fontFamily: 'Lato, sans-serif', textTransform: 'uppercase', letterSpacing: '0.05em' }}
                  >
                    {cat.name}
                  </h3>
                  <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.7rem' }}>{cat.productCount}+ items</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Bottom CTA Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-14">
        <div
          className="p-10 text-center"
          style={{ backgroundColor: '#1B3A2D', borderRadius: 0 }}
        >
          <p
            className="mb-2 font-bold tracking-[0.22em]"
            style={{ color: '#C9A96E', fontSize: '10px', textTransform: 'uppercase' }}
          >
            Members Only
          </p>
          <h3
            style={{ fontFamily: 'Playfair Display, serif', color: '#fff', fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.5rem' }}
          >
            Unlock Exclusive Deals
          </h3>
          <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>
            Sign up to get early access to sales, new arrivals, and member-only offers.
          </p>
          <Link
            href="/auth/register"
            className="inline-block font-bold text-sm transition-all duration-200 hover:opacity-90"
            style={{
              backgroundColor: '#C9A96E',
              color: '#1B3A2D',
              padding: '0.65rem 2rem',
              borderRadius: '2px',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              fontFamily: 'Lato, sans-serif',
            }}
          >
            Join Free
          </Link>
        </div>
      </div>
    </div>
  );
}
