'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Clock, TrendingUp, ArrowRight } from 'lucide-react';
import { useSearchStore } from '@/store/useSearchStore';
import { formatPrice } from '@/lib/utils';
import { Star } from 'lucide-react';

const POPULAR_SEARCHES = ['iPhone 16', 'Sony Headphones', 'Nike Shoes', 'MacBook Pro', 'Vitamin C Serum', 'Linen Sofa'];

export default function SearchModal() {
  const { isOpen, query, results, recentSearches, isSearching, closeSearch, setQuery, addRecentSearch, clearRecentSearches } = useSearchStore();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSearch();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [closeSearch]);

  const handleSearch = (q: string) => {
    if (q.trim()) {
      addRecentSearch(q);
      closeSearch();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            onClick={closeSearch}
          />
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-0 left-0 right-0 z-50 bg-white shadow-2xl max-h-[90vh] overflow-hidden"
          >
            {/* Search Input */}
            <div className="px-4 sm:px-6 py-5 border-b border-gray-100">
              <div className="max-w-3xl mx-auto flex items-center gap-4">
                <Search size={20} className="text-gray-400 shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch(query)}
                  placeholder="Search for products, brands, categories..."
                  className="flex-1 text-lg text-gray-900 placeholder-gray-400 focus:outline-none"
                />
                {query && (
                  <button onClick={() => setQuery('')} className="text-gray-400 hover:text-gray-600 transition-colors">
                    <X size={18} />
                  </button>
                )}
                <button onClick={closeSearch} className="text-sm text-gray-500 hover:text-gray-700 transition-colors hidden sm:block border-l border-gray-200 pl-4">
                  ESC
                </button>
                <button onClick={closeSearch} className="sm:hidden text-gray-500 hover:text-gray-700">
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Results Area */}
            <div className="overflow-y-auto" style={{ maxHeight: 'calc(90vh - 80px)' }}>
              <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4">
                {/* No query - show recent & popular */}
                {!query && (
                  <div className="space-y-6">
                    {recentSearches.length > 0 && (
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                            <Clock size={14} /> Recent Searches
                          </h3>
                          <button onClick={clearRecentSearches} className="text-xs text-gray-400 hover:text-gray-600">Clear</button>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {recentSearches.map((s) => (
                            <button
                              key={s}
                              onClick={() => { setQuery(s); addRecentSearch(s); }}
                              className="flex items-center gap-1.5 bg-gray-50 hover:bg-gray-100 text-gray-700 text-sm px-3 py-1.5 rounded-full transition-colors"
                            >
                              <Clock size={12} className="text-gray-400" /> {s}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                    <div>
                      <h3 className="text-sm font-semibold text-gray-700 flex items-center gap-2 mb-3">
                        <TrendingUp size={14} /> Popular Searches
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {POPULAR_SEARCHES.map((s) => (
                          <button
                            key={s}
                            onClick={() => { setQuery(s); }}
                            className="bg-gray-50 hover:bg-[#0f172a] hover:text-white text-gray-700 text-sm px-3 py-1.5 rounded-full transition-all duration-200"
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Search Results */}
                {query && (
                  <div>
                    {isSearching ? (
                      <div className="space-y-3">
                        {[1, 2, 3].map((i) => (
                          <div key={i} className="flex gap-4 animate-pulse">
                            <div className="w-16 h-16 bg-gray-100 rounded-xl" />
                            <div className="flex-1 space-y-2">
                              <div className="h-4 bg-gray-100 rounded w-2/3" />
                              <div className="h-3 bg-gray-100 rounded w-1/2" />
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : results.length > 0 ? (
                      <div>
                        <p className="text-xs text-gray-400 mb-4">{results.length} results for &ldquo;{query}&rdquo;</p>
                        <div className="space-y-2">
                          {results.slice(0, 6).map((product) => (
                            <Link
                              key={product.id}
                              href={`/product/${product.slug}`}
                              onClick={() => { addRecentSearch(query); closeSearch(); }}
                              className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors group"
                            >
                              <div className="w-14 h-14 rounded-xl overflow-hidden bg-gray-100 shrink-0">
                                <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="font-medium text-sm text-gray-900 group-hover:text-[#0f172a] line-clamp-1">{product.name}</p>
                                <p className="text-xs text-gray-500 mt-0.5">{product.brand} · {product.category}</p>
                                <div className="flex items-center gap-2 mt-1">
                                  <span className="text-sm font-bold text-[#0f172a]">{formatPrice(product.price)}</span>
                                  <div className="flex items-center gap-0.5">
                                    <Star size={10} className="text-amber-400 fill-current" />
                                    <span className="text-xs text-gray-400">{product.rating}</span>
                                  </div>
                                </div>
                              </div>
                              <ArrowRight size={16} className="text-gray-300 group-hover:text-[#10b981] transition-colors shrink-0" />
                            </Link>
                          ))}
                        </div>
                        {results.length > 6 && (
                          <Link
                            href={`/search?q=${encodeURIComponent(query)}`}
                            onClick={() => { addRecentSearch(query); closeSearch(); }}
                            className="mt-4 flex items-center justify-center gap-2 w-full py-3 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                          >
                            View all {results.length} results <ArrowRight size={14} />
                          </Link>
                        )}
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <p className="text-gray-500 text-sm">No results found for &ldquo;{query}&rdquo;</p>
                        <p className="text-gray-400 text-xs mt-1">Try a different search term</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
