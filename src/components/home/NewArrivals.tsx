'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { getNewArrivals, PRODUCTS } from '@/lib/data/products';
import ProductCard from '@/components/ui/ProductCard';
import QuickViewModal from '@/components/ui/QuickViewModal';
import { Product } from '@/lib/types';

export default function NewArrivals() {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const newProducts = getNewArrivals();
  // Supplement with recent products if few "new" items
  const products = newProducts.length >= 4 ? newProducts : PRODUCTS.slice(0, 4);

  return (
    <>
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-end justify-between mb-12"
          >
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Sparkles size={18} className="text-[#10b981]" />
                <p className="text-[#10b981] text-sm font-semibold uppercase tracking-widest">Just In</p>
              </div>
              <h2 className="font-display text-4xl lg:text-5xl font-bold text-[#0f172a]">
                New <span className="font-editorial text-[#10b981]">Arrivals</span>
              </h2>
            </div>
            <Link href="/new-arrivals" className="hidden md:flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-[#0f172a] transition-colors">
              See All New <ArrowRight size={16} />
            </Link>
          </motion.div>

          {/* Featured layout: 1 large + 3 small */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Large featured */}
            {products[0] && (
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative overflow-hidden rounded-3xl bg-gray-50 group"
              >
                <Link href={`/product/${products[0].slug}`}>
                  <div className="relative aspect-square lg:aspect-[4/3] img-zoom-container">
                    <img src={products[0].images[0]} alt={products[0].name} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <span className="inline-block bg-[#10b981] text-white text-xs font-bold px-3 py-1 rounded-full mb-3">New</span>
                      <h3 className="font-display text-2xl font-bold text-white mb-1">{products[0].name}</h3>
                      <p className="text-white/70 text-sm mb-3">{products[0].brand}</p>
                      <div className="flex items-center gap-3">
                        <span className="text-white font-bold text-xl">₹{products[0].price.toLocaleString('en-IN')}</span>
                        <span className="bg-white/20 text-white text-xs px-3 py-1 rounded-full group-hover:bg-white group-hover:text-[#0f172a] transition-colors">
                          Shop Now →
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            )}

            {/* 3 small */}
            <div className="grid grid-cols-1 gap-4">
              {products.slice(1, 4).map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4 bg-gray-50 rounded-2xl p-4 hover:bg-gray-100 transition-colors group"
                >
                  <Link href={`/product/${product.slug}`} className="w-20 h-20 rounded-xl overflow-hidden bg-white shrink-0">
                    <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <span className="inline-block bg-[#10b981]/10 text-[#10b981] text-[10px] font-bold px-2 py-0.5 rounded mb-1">NEW</span>
                    <Link href={`/product/${product.slug}`}>
                      <h4 className="font-medium text-gray-900 text-sm line-clamp-2 hover:text-[#0f172a]">{product.name}</h4>
                    </Link>
                    <p className="text-xs text-gray-500 mt-0.5">{product.brand}</p>
                    <p className="font-bold text-[#0f172a] mt-1">₹{product.price.toLocaleString('en-IN')}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Bottom row */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {PRODUCTS.slice(4, 8).map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <ProductCard product={product} onQuickView={setQuickViewProduct} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {quickViewProduct && (
        <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      )}
    </>
  );
}
