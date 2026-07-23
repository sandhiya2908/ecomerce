'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Star, ShoppingCart } from 'lucide-react';
import { PRODUCTS } from '@/lib/data/products';
import { useCartStore } from '@/store/useCartStore';
import { formatPrice } from '@/lib/utils';

const products = PRODUCTS.slice(0, 6);

export default function NewArrivals() {
  const addItem = useCartStore(s => s.addItem);
  const scrollRef = useRef<HTMLDivElement>(null);
  const scroll = (dir: 'left' | 'right') => {
    scrollRef.current?.scrollBy({ left: dir === 'left' ? -240 : 240, behavior: 'smooth' });
  };

  return (
    <section className="py-12 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-[18px] font-bold text-[#1F1F1F] uppercase tracking-wide">New Arrivals</h2>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/new-arrivals" className="hidden sm:flex items-center gap-1 text-[11px] font-bold text-[#8B5E3C] hover:text-[#D4AF37] uppercase tracking-wider mr-2">
              See All <ArrowRight size={12} />
            </Link>
            <button onClick={() => scroll('left')}
              className="w-8 h-8 bg-white border border-[#E8D8C4] flex items-center justify-center text-[#555] hover:border-[#8B5E3C] hover:text-[#8B5E3C] transition-all shadow-sm"
              style={{ borderRadius: 4 }}>
              <ChevronLeft size={15} />
            </button>
            <button onClick={() => scroll('right')}
              className="w-8 h-8 bg-[#8B5E3C] border border-[#8B5E3C] flex items-center justify-center text-white hover:bg-[#7a5234] transition-all shadow-sm"
              style={{ borderRadius: 4 }}>
              <ChevronRight size={15} />
            </button>
          </div>
        </motion.div>

        {/* Scrollable row */}
        <div ref={scrollRef} className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
          {products.map((product, i) => {
            const disc = product.originalPrice && product.originalPrice > product.price
              ? Math.round((1 - product.price / product.originalPrice) * 100) : null;
            return (
              <motion.div key={product.id}
                initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                className="bg-white border border-[#E8D8C4]/60 overflow-hidden group hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 shrink-0 w-[195px]"
                style={{ borderRadius: 6 }}>
                <div className="relative overflow-hidden aspect-square bg-[#FAF8F5]">
                  <Link href={`/product/${product.slug}`}>
                    <img src={product.images[0]} alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </Link>
                  <span className="absolute top-2 left-2 bg-[#D4AF37] text-white text-[9px] font-bold px-1.5 py-0.5">NEW</span>
                  {disc && (
                    <span className="absolute top-2 right-2 bg-[#c0392b] text-white text-[9px] font-bold px-1.5 py-0.5">-{disc}%</span>
                  )}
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
                  <div className="flex items-center gap-0.5 mb-1">
                    {[1,2,3,4,5].map(s => (
                      <Star key={s} size={9} className={s <= Math.round(product.rating) ? 'text-[#D4AF37] fill-current' : 'text-[#ddd] fill-current'} />
                    ))}
                    <span className="text-[10px] text-[#777] ml-0.5">({product.reviewCount})</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[13px] font-bold text-[#1F1F1F]">{formatPrice(product.price)}</span>
                    {product.originalPrice && product.originalPrice > product.price && (
                      <span className="text-[11px] text-[#999] line-through">{formatPrice(product.originalPrice)}</span>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
