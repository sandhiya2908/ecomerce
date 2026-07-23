'use client';

import { useState, useRef } from 'react';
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
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir === 'left' ? -280 : 280, behavior: 'smooth' });
  };

  return (
    <section className="py-16 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <p className="text-[#8B5E3C] text-[11px] font-bold uppercase tracking-[0.2em] mb-1">Just Arrived</p>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-[#1F1F1F]">New Arrivals</h2>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/new-arrivals" className="hidden sm:flex items-center gap-1.5 text-xs font-bold text-[#8B5E3C] hover:text-[#D4AF37] transition-colors uppercase tracking-wider mr-2">
              See All <ArrowRight size={13} />
            </Link>
            <button
              onClick={() => scroll('left')}
              className="w-9 h-9 rounded-full bg-white border border-[#E8D8C4] flex items-center justify-center text-[#555] hover:border-[#D4AF37] hover:text-[#8B5E3C] transition-all shadow-sm"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-9 h-9 rounded-full bg-[#8B5E3C] border border-[#8B5E3C] flex items-center justify-center text-white hover:bg-[#7a5234] transition-all shadow-sm"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </motion.div>

        {/* Scrollable carousel */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto no-scrollbar pb-2"
        >
          {products.map((product, i) => {
            const disc = product.originalPrice && product.originalPrice > product.price
              ? Math.round((1 - product.price / product.originalPrice) * 100) : null;
            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="bg-white rounded-2xl border border-[#E8D8C4]/60 overflow-hidden group hover:shadow-lg hover:shadow-[#8B5E3C]/8 hover:-translate-y-1 transition-all duration-300 shrink-0 w-[220px]"
              >
                {/* Image */}
                <div className="relative overflow-hidden aspect-square bg-[#FAF8F5]">
                  <Link href={`/product/${product.slug}`}>
                    <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </Link>
                  <span className="absolute top-2.5 left-2.5 bg-[#D4AF37] text-white text-[9px] font-bold px-2 py-0.5 rounded-full">NEW</span>
                  {disc && (
                    <span className="absolute top-2.5 right-2.5 bg-[#8B5E3C] text-white text-[9px] font-bold px-2 py-0.5 rounded-full">-{disc}%</span>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 p-2 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    <button
                      onClick={() => addItem(product, 1)}
                      className="w-full bg-[#8B5E3C] text-white text-[10px] font-bold py-2 rounded-xl hover:bg-[#7a5234] transition-colors flex items-center justify-center gap-1"
                    >
                      <ShoppingCart size={11} /> Add to Cart
                    </button>
                  </div>
                </div>

                {/* Info */}
                <div className="p-3">
                  <p className="text-[#8B5E3C] text-[10px] font-bold uppercase tracking-wide mb-0.5">{product.brand}</p>
                  <Link href={`/product/${product.slug}`}>
                    <h3 className="font-semibold text-[#1F1F1F] text-xs line-clamp-2 mb-1.5 hover:text-[#8B5E3C] transition-colors leading-snug">
                      {product.name}
                    </h3>
                  </Link>
                  <div className="flex items-center gap-0.5 mb-1.5">
                    {[1,2,3,4,5].map(s => (
                      <Star key={s} size={9} className={s <= Math.round(product.rating) ? 'text-[#D4AF37] fill-current' : 'text-[#E8D8C4] fill-current'} />
                    ))}
                    <span className="text-[9px] text-[#777] ml-0.5">({product.reviewCount})</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-sm text-[#1F1F1F]">{formatPrice(product.price)}</span>
                    {product.originalPrice && product.originalPrice > product.price && (
                      <span className="text-[#777] text-xs line-through">{formatPrice(product.originalPrice)}</span>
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
