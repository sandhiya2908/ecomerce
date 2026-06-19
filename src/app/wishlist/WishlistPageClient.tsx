'use client';

import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingCart, Trash2, Star, ArrowRight } from 'lucide-react';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useCartStore } from '@/store/useCartStore';
import { formatPrice } from '@/lib/utils';

export default function WishlistPageClient() {
  const { items, removeItem } = useWishlistStore();
  const addItem = useCartStore(s => s.addItem);

  return (
    <div className="min-h-screen bg-[#fafaf8]">
      <div className="bg-[#0f172a] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h1 className="font-display text-4xl font-bold text-white mb-1">My Wishlist</h1>
          <p className="text-white/60">{items.length} saved items</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        {items.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-5">
              <Heart size={36} className="text-gray-300" />
            </div>
            <h2 className="font-display text-2xl font-bold text-gray-700 mb-3">Nothing saved yet</h2>
            <p className="text-gray-400 mb-8">Items you love will appear here</p>
            <Link href="/shop" className="inline-flex items-center gap-2 bg-[#0f172a] text-white px-7 py-3.5 rounded-2xl font-semibold text-sm hover:bg-[#10b981] transition-colors magnetic-btn">
              Start Shopping <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
            <AnimatePresence>
              {items.map(({ product }) => (
                <motion.div key={product.id} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="bg-white rounded-2xl border border-gray-100 overflow-hidden group hover:shadow-lg transition-shadow">
                  <div className="relative overflow-hidden aspect-product img-zoom-container">
                    <Link href={`/product/${product.slug}`}>
                      <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                    </Link>
                    <button onClick={() => removeItem(product.id)} className="absolute top-2 right-2 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center text-red-400 hover:text-red-600 transition-colors opacity-0 group-hover:opacity-100 shadow-sm">
                      <Trash2 size={13} />
                    </button>
                  </div>
                  <div className="p-3.5">
                    <p className="text-[#10b981] text-[10px] font-semibold uppercase tracking-wide mb-1">{product.brand}</p>
                    <Link href={`/product/${product.slug}`}>
                      <p className="font-medium text-gray-800 text-xs line-clamp-2 mb-2 hover:text-[#0f172a]">{product.name}</p>
                    </Link>
                    <div className="flex items-center gap-1 mb-2">
                      {[1,2,3,4,5].map(s => <Star key={s} size={10} className={s <= Math.round(product.rating) ? 'text-amber-400 fill-current' : 'text-gray-200 fill-current'} />)}
                    </div>
                    <div className="flex items-center gap-1.5 mb-3">
                      <span className="font-bold text-sm text-gray-900">{formatPrice(product.price)}</span>
                      {product.originalPrice && <span className="text-gray-400 text-xs line-through">{formatPrice(product.originalPrice)}</span>}
                    </div>
                    <button onClick={() => addItem(product, 1)} className="w-full flex items-center justify-center gap-1.5 bg-[#0f172a] text-white py-2 rounded-xl text-xs font-semibold hover:bg-[#10b981] transition-colors">
                      <ShoppingCart size={12} /> Add to Cart
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
