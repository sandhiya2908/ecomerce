'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { SlidersHorizontal, Grid3X3, List, ChevronRight, X, Star } from 'lucide-react';
import { Category, Product } from '@/lib/types';
import ProductCard from '@/components/ui/ProductCard';
import QuickViewModal from '@/components/ui/QuickViewModal';

interface Props {
  category: Category;
  products: Product[];
}

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest First' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Best Rated' },
];

const PRICE_RANGES = [
  { label: 'Under ₹1,000', min: 0, max: 1000 },
  { label: '₹1,000 – ₹5,000', min: 1000, max: 5000 },
  { label: '₹5,000 – ₹20,000', min: 5000, max: 20000 },
  { label: '₹20,000 – ₹1,00,000', min: 20000, max: 100000 },
  { label: 'Above ₹1,00,000', min: 100000, max: Infinity },
];

export default function CategoryPageClient({ category, products }: Props) {
  const [sortBy, setSortBy] = useState('featured');
  const [gridView, setGridView] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [selectedPriceRanges, setSelectedPriceRanges] = useState<number[]>([]);
  const [selectedRatings, setSelectedRatings] = useState<number[]>([]);

  const sorted = [...products].sort((a, b) => {
    switch (sortBy) {
      case 'price_asc': return a.price - b.price;
      case 'price_desc': return b.price - a.price;
      case 'rating': return b.rating - a.rating;
      case 'newest': return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      default: return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    }
  });

  const filtered = sorted.filter(p => {
    if (selectedPriceRanges.length > 0) {
      const inRange = selectedPriceRanges.some(i => p.price >= PRICE_RANGES[i].min && p.price <= PRICE_RANGES[i].max);
      if (!inRange) return false;
    }
    if (selectedRatings.length > 0) {
      if (!selectedRatings.some(r => p.rating >= r)) return false;
    }
    return true;
  });

  const togglePriceRange = (i: number) =>
    setSelectedPriceRanges(prev => prev.includes(i) ? prev.filter(x => x !== i) : [...prev, i]);

  const toggleRating = (r: number) =>
    setSelectedRatings(prev => prev.includes(r) ? prev.filter(x => x !== r) : [...prev, r]);

  const activeFiltersCount = selectedPriceRanges.length + selectedRatings.length;

  return (
    <>
      <div className="min-h-screen bg-[#fafaf8]">
        {/* Hero */}
        <div className="relative bg-[#0f172a] overflow-hidden">
          <img src={category.image} alt={category.name} className="absolute inset-0 w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0f172a] to-transparent" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-14">
            <nav className="flex items-center gap-2 text-sm text-white/50 mb-4">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight size={14} />
              <Link href="/shop" className="hover:text-white transition-colors">Shop</Link>
              <ChevronRight size={14} />
              <span className="text-white">{category.name}</span>
            </nav>
            <h1 className="font-display text-4xl lg:text-5xl font-bold text-white mb-2">{category.name}</h1>
            <p className="text-white/60">{category.productCount}+ products available</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="flex gap-8">
            {/* Filter Sidebar */}
            <aside className={`shrink-0 w-64 ${showFilters ? 'block' : 'hidden lg:block'}`}>
              <div className="bg-white rounded-3xl border border-gray-100 p-5 sticky top-24 space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-900">Filters</h3>
                  {activeFiltersCount > 0 && (
                    <button onClick={() => { setSelectedPriceRanges([]); setSelectedRatings([]); }} className="text-xs text-red-500 hover:underline">Clear All</button>
                  )}
                </div>

                {/* Price */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-3">Price Range</h4>
                  <div className="space-y-2">
                    {PRICE_RANGES.map((range, i) => (
                      <label key={i} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedPriceRanges.includes(i)}
                          onChange={() => togglePriceRange(i)}
                          className="accent-[#10b981]"
                        />
                        <span className="text-sm text-gray-600 hover:text-gray-900">{range.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Rating */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-3">Minimum Rating</h4>
                  <div className="space-y-2">
                    {[4, 3, 2].map(r => (
                      <label key={r} className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" checked={selectedRatings.includes(r)} onChange={() => toggleRating(r)} className="accent-[#10b981]" />
                        <div className="flex items-center gap-1">
                          {[1,2,3,4,5].map(s => <Star key={s} size={11} className={s <= r ? 'text-amber-400 fill-current' : 'text-gray-200 fill-current'} />)}
                          <span className="text-xs text-gray-500">& up</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Availability */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-3">Availability</h4>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="accent-[#10b981]" />
                    <span className="text-sm text-gray-600">In Stock Only</span>
                  </label>
                </div>
              </div>
            </aside>

            {/* Products */}
            <div className="flex-1 min-w-0">
              {/* Toolbar */}
              <div className="flex items-center justify-between mb-6 gap-4 flex-wrap">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className="lg:hidden flex items-center gap-2 border border-gray-200 rounded-xl px-4 py-2 text-sm font-medium hover:bg-gray-50 transition-colors"
                  >
                    <SlidersHorizontal size={15} />
                    Filters {activeFiltersCount > 0 && <span className="bg-[#10b981] text-white text-xs rounded-full px-1.5">{activeFiltersCount}</span>}
                  </button>
                  <p className="text-sm text-gray-500">{filtered.length} results</p>
                </div>

                <div className="flex items-center gap-3">
                  <select
                    value={sortBy}
                    onChange={e => setSortBy(e.target.value)}
                    className="border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-[#10b981] transition-colors bg-white"
                  >
                    {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                  <div className="flex border border-gray-200 rounded-xl overflow-hidden">
                    <button onClick={() => setGridView('grid')} className={`p-2 ${gridView === 'grid' ? 'bg-[#0f172a] text-white' : 'hover:bg-gray-50 text-gray-500'} transition-colors`}>
                      <Grid3X3 size={16} />
                    </button>
                    <button onClick={() => setGridView('list')} className={`p-2 ${gridView === 'list' ? 'bg-[#0f172a] text-white' : 'hover:bg-gray-50 text-gray-500'} transition-colors`}>
                      <List size={16} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Active filter chips */}
              {activeFiltersCount > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {selectedPriceRanges.map(i => (
                    <span key={i} className="flex items-center gap-1 bg-[#10b981]/10 text-[#10b981] text-xs px-3 py-1 rounded-full">
                      {PRICE_RANGES[i].label}
                      <button onClick={() => togglePriceRange(i)}><X size={11} /></button>
                    </span>
                  ))}
                  {selectedRatings.map(r => (
                    <span key={r} className="flex items-center gap-1 bg-[#10b981]/10 text-[#10b981] text-xs px-3 py-1 rounded-full">
                      {r}★ & up <button onClick={() => toggleRating(r)}><X size={11} /></button>
                    </span>
                  ))}
                </div>
              )}

              {filtered.length === 0 ? (
                <div className="bg-white rounded-2xl border border-gray-100 p-16 text-center">
                  <p className="text-gray-500">No products match your filters.</p>
                  <button onClick={() => { setSelectedPriceRanges([]); setSelectedRatings([]); }} className="mt-4 text-[#10b981] text-sm hover:underline">Clear Filters</button>
                </div>
              ) : (
                <motion.div layout className={gridView === 'grid' ? 'grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4' : 'space-y-4'}>
                  {filtered.map((product, i) => (
                    <motion.div key={product.id} layout initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}>
                      <ProductCard product={product} onQuickView={setQuickViewProduct} />
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>

      {quickViewProduct && (
        <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      )}
    </>
  );
}
