'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { searchProducts } from '@/lib/data/products';
import ProductCard from '@/components/ui/ProductCard';
import { Search } from 'lucide-react';

function SearchResults() {
  const params = useSearchParams();
  const query = params.get('q') || '';
  const results = query ? searchProducts(query) : [];

  return (
    <div className="min-h-screen bg-[#fafaf8]">
      <div className="bg-[#0f172a] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-3 mb-2">
            <Search size={22} className="text-white/60" />
            <h1 className="font-display text-4xl font-bold text-white">
              {query ? `"${query}"` : 'Search'}
            </h1>
          </div>
          <p className="text-white/60">{results.length} results found</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        {results.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {results.map(product => <ProductCard key={product.id} product={product} />)}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">No results for &ldquo;{query}&rdquo;</p>
            <p className="text-gray-400 text-sm mt-2">Try a different keyword</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#fafaf8] flex items-center justify-center"><div className="text-gray-400">Loading...</div></div>}>
      <SearchResults />
    </Suspense>
  );
}
