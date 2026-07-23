'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Heart, ShoppingCart, Star } from 'lucide-react';
import { getBestSellers } from '@/lib/data/products';
import QuickViewModal from '@/components/ui/QuickViewModal';
import { Product } from '@/lib/types';
import { useCartStore } from '@/store/useCartStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import { formatPrice } from '@/lib/utils';

export default function BestSellers() {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const products = getBestSellers();
  const addItem = useCartStore(s => s.addItem);
  const { toggleItem, isWishlisted } = useWishlistStore();

  return (
    <>
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="flex items-center justify-between mb-5">
            <h2 className="text-[18px] font-bold text-[#1F1F1F] uppercase tracking-wide">Best Sellers</h2>
            <Link href="/best-sellers" className="hidden sm:flex items-center gap-1 text-[11px] font-bold text-[#8B5E3C] hover:text-[#D4AF37] uppercase tracking-wider">
              View All <ArrowRight size={12} />
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {products.map((product, i) => {
              const disc = product.originalPrice && product.originalPrice > product.price
                ? Math.round((1 - product.price / product.originalPrice) * 100) : null;
              const wishlisted = isWishlisted(product.id);
              return (
                <motion.div key={product.id}
                  initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                  className="bg-white border border-[#E8D8C4]/60 overflow-hidden group hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
                  style={{ borderRadius: 6 }}>
                  <div className="relative overflow-hidden aspect-square bg-[#FAF8F5]">
                    <Link href={`/product/${product.slug}`}>
                      <img src={product.images[0]} alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </Link>
                    {disc && (
                      <span className="absolute top-2 left-2 bg-[#c0392b] text-white text-[9px] font-bold px-1.5 py-0.5">-{disc}%</span>
                    )}
                    <button onClick={() => toggleItem(product)}
                      className="absolute top-2 right-2 w-6 h-6 bg-white/90 flex items-center justify-center border border-[#E8D8C4] hover:border-red-300 transition-all"
                      style={{ borderRadius: 3 }}>
                      <Heart size={10} className={wishlisted ? 'fill-red-500 text-red-500' : 'text-[#777]'} />
                    </button>
                    <div className="absolute bottom-0 left-0 right-0 p-1.5 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
                      <button onClick={() => addItem(product, 1)}
                        className="w-full bg-[#8B5E3C] text-white text-[10px] font-bold py-1.5 hover:bg-[#7a5234] transition-colors flex items-center justify-center gap-1"
                        style={{ borderRadius: 3 }}>
                        <ShoppingCart size={10} /> Add to Cart
                      </button>
                    </div>
                  </div>
                  <div className="p-2.5">
                    <Link href={`/product/${product.slug}`}>
                      <h3 className="text-[12px] font-semibold text-[#1F1F1F] line-clamp-2 mb-1 hover:text-[#8B5E3C] transition-colors leading-snug">
                        {product.name}
                      </h3>
                    </Link>
                    <div className="flex items-center gap-0.5 mb-1.5">
                      {[1,2,3,4,5].map(s => (
                        <Star key={s} size={9} className={s <= Math.round(product.rating) ? 'text-[#D4AF37] fill-current' : 'text-[#ddd] fill-current'} />
                      ))}
                      <span className="text-[10px] text-[#777] ml-0.5">({product.reviewCount})</span>
                    </div>
                    <div className="flex items-center gap-1.5 mb-2">
                      <span className="text-[13px] font-bold text-[#1F1F1F]">{formatPrice(product.price)}</span>
                      {product.originalPrice && product.originalPrice > product.price && (
                        <span className="text-[11px] text-[#999] line-through">{formatPrice(product.originalPrice)}</span>
                      )}
                    </div>
                    <button onClick={() => addItem(product, 1)}
                      className="w-full bg-[#8B5E3C] text-white text-[10px] font-bold py-1.5 hover:bg-[#7a5234] transition-colors flex items-center justify-center gap-1"
                      style={{ borderRadius: 3 }}>
                      <ShoppingCart size={10} /> ADD TO CART
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
      {quickViewProduct && <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />}
    </>
  );
}
