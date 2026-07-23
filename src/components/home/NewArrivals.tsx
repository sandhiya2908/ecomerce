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
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: 'l' | 'r') =>
    ref.current?.scrollBy({ left: dir === 'l' ? -220 : 220, behavior: 'smooth' });

  return (
    <section className="py-10 bg-white border-t border-[#E8D8C4]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-[15px] font-bold text-[#1F1F1F] uppercase tracking-wide">New Arrivals</h2>
          <div className="flex items-center gap-2">
            <Link href="/new-arrivals" className="hidden sm:flex items-center gap-1 text-[11px] font-bold text-[#8B5E3C] hover:underline uppercase tracking-wide mr-2">
              See All <ArrowRight size={11} />
            </Link>
            <button onClick={() => scroll('l')}
              className="w-7 h-7 bg-white border border-[#E8D8C4] flex items-center justify-center text-[#555] hover:border-[#8B5E3C] hover:text-[#8B5E3C] transition-all">
              <ChevronLeft size={14} />
            </button>
            <button onClick={() => scroll('r')}
              className="w-7 h-7 bg-[#8B5E3C] border border-[#8B5E3C] flex items-center justify-center text-white hover:bg-[#7a5234] transition-all">
              <ChevronRight size={14} />
            </button>
          </div>
        </div>

        <div ref={ref} className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
          {products.map((p, i) => {
            const disc = p.originalPrice && p.originalPrice > p.price
              ? Math.round((1 - p.price / p.originalPrice) * 100) : null;
            return (
              <motion.div key={p.id}
                initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                className="bg-white border border-[#E8D8C4]/60 overflow-hidden group hover:shadow-md transition-all duration-250 shrink-0 w-[185px]"
                style={{ borderRadius: 0 }}>
                <div className="relative overflow-hidden aspect-square bg-[#FAF8F5]">
                  <Link href={`/product/${p.slug}`}>
                    <img src={p.images[0]} alt={p.name}
                      className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-400" />
                  </Link>
                  <span className="absolute top-2 left-2 bg-[#D4AF37] text-white text-[9px] font-bold px-1.5 py-0.5 leading-none">NEW</span>
                  {disc && (
                    <span className="absolute top-2 right-2 bg-[#c0392b] text-white text-[9px] font-bold px-1.5 py-0.5 leading-none">-{disc}%</span>
                  )}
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
                    <span className="text-[12px] font-bold text-[#1F1F1F]">{formatPrice(p.price)}</span>
                    {p.originalPrice && p.originalPrice > p.price && (
                      <span className="text-[10px] text-[#aaa] line-through">{formatPrice(p.originalPrice)}</span>
                    )}
                  </div>
                  <button onClick={() => addItem(p, 1)}
                    className="w-full bg-[#2C4A3E] hover:bg-[#3d6355] text-white text-[10px] font-bold py-1.5 transition-colors flex items-center justify-center gap-1"
                    style={{ borderRadius: 2 }}>
                    <ShoppingCart size={9} /> ADD TO CART
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
