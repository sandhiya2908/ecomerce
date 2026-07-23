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
  const [qv, setQv] = useState<Product | null>(null);
  const products = getBestSellers();
  const addItem = useCartStore(s => s.addItem);
  const { toggleItem, isWishlisted } = useWishlistStore();

  return (
    <>
      <section className="py-10 bg-[#FAF8F5] border-t border-[#E8D8C4]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-[15px] font-bold text-[#1F1F1F] uppercase tracking-wide">Best Sellers</h2>
            <Link href="/best-sellers" className="hidden sm:flex items-center gap-1 text-[11px] font-bold text-[#8B5E3C] hover:underline uppercase tracking-wide">
              View All <ArrowRight size={11} />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {products.map((p, i) => {
              const disc = p.originalPrice && p.originalPrice > p.price
                ? Math.round((1 - p.price / p.originalPrice) * 100) : null;
              const wl = isWishlisted(p.id);
              return (
                <motion.div key={p.id}
                  initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                  className="bg-white border border-[#E8D8C4]/60 overflow-hidden group hover:shadow-md transition-all duration-250"
                  style={{ borderRadius: 0 }}>
                  <div className="relative overflow-hidden aspect-square bg-[#FAF8F5]">
                    <Link href={`/product/${p.slug}`}>
                      <img src={p.images[0]} alt={p.name}
                        className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-400" />
                    </Link>
                    {disc && (
                      <span className="absolute top-2 left-2 bg-[#c0392b] text-white text-[9px] font-bold px-1.5 py-0.5 leading-none">-{disc}%</span>
                    )}
                    <button onClick={() => toggleItem(p)}
                      className="absolute top-2 right-2 w-6 h-6 bg-white/90 flex items-center justify-center border border-[#E8D8C4]">
                      <Heart size={10} className={wl ? 'fill-red-500 text-red-500' : 'text-[#999]'} />
                    </button>
                  </div>
                  <div className="p-2.5 border-t border-[#E8D8C4]/40">
                    <Link href={`/product/${p.slug}`}>
                      <p className="text-[11px] font-semibold text-[#1F1F1F] line-clamp-2 mb-1 leading-snug hover:text-[#8B5E3C] transition-colors">
                        {p.name}
                      </p>
                    </Link>
                    <div className="flex items-center gap-0.5 mb-1.5">
                      {[1,2,3,4,5].map(s => (
                        <Star key={s} size={9} className={s <= Math.round(p.rating) ? 'text-[#D4AF37] fill-current' : 'text-[#ddd] fill-current'} />
                      ))}
                      <span className="text-[9px] text-[#999] ml-0.5">({p.reviewCount})</span>
                    </div>
                    <div className="flex items-center gap-1.5 mb-2">
                      <span className="text-[13px] font-bold text-[#1F1F1F]">{formatPrice(p.price)}</span>
                      {p.originalPrice && p.originalPrice > p.price && (
                        <span className="text-[11px] text-[#aaa] line-through">{formatPrice(p.originalPrice)}</span>
                      )}
                    </div>
                    <button onClick={() => addItem(p, 1)}
                      className="w-full bg-[#2C4A3E] hover:bg-[#3d6355] text-white text-[10px] font-bold py-2 tracking-wide transition-colors flex items-center justify-center gap-1"
                      style={{ borderRadius: 2 }}>
                      <ShoppingCart size={10} /> ADD TO CART
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
      {qv && <QuickViewModal product={qv} onClose={() => setQv(null)} />}
    </>
  );
}
