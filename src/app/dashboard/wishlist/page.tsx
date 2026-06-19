'use client';

import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingCart, Trash2, Star } from 'lucide-react';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useCartStore } from '@/store/useCartStore';
import { formatPrice } from '@/lib/utils';

export default function WishlistPage() {
  const { items, removeItem } = useWishlistStore();
  const addItem = useCartStore(s => s.addItem);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-bold text-[#0f172a]">My Wishlist</h1>
        <span className="text-sm text-gray-500">{items.length} items</span>
      </div>

      {items.length === 0 ? (
        <div className="bg-white rounded-3xl border border-gray-100 p-16 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Heart size={28} className="text-gray-300" />
          </div>
          <h3 className="font-semibold text-gray-700 mb-2">Your wishlist is empty</h3>
          <p className="text-gray-400 text-sm mb-6">Start saving your favorite products</p>
          <Link href="/shop" className="inline-flex items-center gap-2 bg-[#0f172a] text-white px-6 py-3 rounded-xl text-sm font-medium hover:bg-[#10b981] transition-colors">
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <AnimatePresence>
            {items.map(({ product }) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-md transition-shadow group"
              >
                <Link href={`/product/${product.slug}`} className="relative aspect-square block overflow-hidden bg-gray-50 img-zoom-container">
                  <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                  {product.discount && <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-md">-{product.discount}%</span>}
                </Link>
                <div className="p-4">
                  <p className="text-[#10b981] text-xs font-semibold mb-1">{product.brand}</p>
                  <Link href={`/product/${product.slug}`}>
                    <h3 className="font-medium text-gray-800 text-sm line-clamp-2 mb-2 hover:text-[#0f172a]">{product.name}</h3>
                  </Link>
                  <div className="flex items-center gap-1 mb-3">
                    {[1,2,3,4,5].map(s => <Star key={s} size={11} className={s <= Math.round(product.rating) ? 'text-amber-400 fill-current' : 'text-gray-200 fill-current'} />)}
                    <span className="text-xs text-gray-400 ml-1">({product.reviewCount})</span>
                  </div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="font-bold text-gray-900">{formatPrice(product.price)}</span>
                    {product.originalPrice && <span className="text-gray-400 text-xs line-through">{formatPrice(product.originalPrice)}</span>}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => addItem(product, 1)}
                      className="flex-1 flex items-center justify-center gap-2 bg-[#0f172a] text-white py-2.5 rounded-xl text-xs font-semibold hover:bg-[#10b981] transition-colors"
                    >
                      <ShoppingCart size={13} /> Add to Cart
                    </button>
                    <button
                      onClick={() => removeItem(product.id)}
                      className="w-9 h-9 flex items-center justify-center border-2 border-gray-200 rounded-xl text-gray-400 hover:border-red-300 hover:text-red-500 transition-all"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
