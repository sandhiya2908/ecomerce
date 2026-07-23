'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Heart, ShoppingCart, Eye, Star } from 'lucide-react';
import { PRODUCTS } from '@/lib/data/products';
import { useCartStore } from '@/store/useCartStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import QuickViewModal from '@/components/ui/QuickViewModal';
import { Product } from '@/lib/types';
import { formatPrice } from '@/lib/utils';

const TABS = ['All', 'Electronics', 'Fashion', 'Furniture', 'Beauty', 'Watches'];

export default function TrendingProducts() {
  const [activeTab, setActiveTab] = useState('All');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const addItem = useCartStore(s => s.addItem);
  const { toggleItem, isWishlisted } = useWishlistStore();

  const filtered = (activeTab === 'All'
    ? PRODUCTS
    : PRODUCTS.filter(p => {
        if (activeTab === 'Fashion') return p.category.startsWith('fashion');
        return p.category === activeTab.toLowerCase();
      })
  ).slice(0, 5);

  return (
    <>
      <section className="py-12 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-[18px] font-bold text-[#1F1F1F] uppercase tracking-wide">Featured Products</h2>
            </div>
            <Link href="/shop" className="text-[11px] font-bold text-[#8B5E3C] hover:text-[#D4AF37] uppercase tracking-wider flex items-center gap-1">
              View All Products <ArrowRight size={12} />
            </Link>
          </motion.div>

          {/* Tabs */}
          <div className="flex gap-1.5 mb-6 overflow-x-auto no-scrollbar">
            {TABS.map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={`px-3.5 py-1.5 text-[11px] font-bold tracking-wide whitespace-nowrap transition-all duration-200 border ${
                  activeTab === tab
                    ? 'bg-[#8B5E3C] text-white border-[#8B5E3C]'
                    : 'bg-white text-[#555] border-[#E8D8C4] hover:border-[#8B5E3C] hover:text-[#8B5E3C]'
                }`}
                style={{ borderRadius: 3 }}>
                {tab}
              </button>
            ))}
          </div>

          {/* Grid — 5 cols matching reference */}
          <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {filtered.map((product, i) => {
              const disc = product.originalPrice && product.originalPrice > product.price
                ? Math.round((1 - product.price / product.originalPrice) * 100) : product.discount;
              const wishlisted = isWishlisted(product.id);
              return (
                <motion.div key={product.id} layout initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                  className="bg-white border border-[#E8D8C4]/60 overflow-hidden group hover:shadow-md transition-all duration-300 hover:-translate-y-0.5"
                  style={{ borderRadius: 6 }}>
                  {/* Image */}
                  <div className="relative overflow-hidden aspect-square bg-[#FAF8F5]">
                    <Link href={`/product/${product.slug}`}>
                      <img src={product.images[0]} alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </Link>

                    {/* Badges */}
                    <div className="absolute top-2 left-2 flex flex-col gap-1">
                      {product.isNew && (
                        <span className="bg-[#2C4A3E] text-white text-[9px] font-bold px-1.5 py-0.5">NEW</span>
                      )}
                      {product.isBestSeller && (
                        <span className="bg-[#8B5E3C] text-white text-[9px] font-bold px-1.5 py-0.5">BEST SELLER</span>
                      )}
                      {disc && disc > 0 && (
                        <span className="bg-[#c0392b] text-white text-[9px] font-bold px-1.5 py-0.5">-{disc}%</span>
                      )}
                    </div>

                    {/* Wishlist */}
                    <button onClick={() => toggleItem(product)}
                      className="absolute top-2 right-2 w-6 h-6 bg-white/90 flex items-center justify-center shadow-sm border border-[#E8D8C4] hover:border-red-300 transition-all"
                      style={{ borderRadius: 3 }}>
                      <Heart size={11} className={wishlisted ? 'fill-red-500 text-red-500' : 'text-[#777]'} />
                    </button>

                    {/* Hover action bar */}
                    <div className="absolute bottom-0 left-0 right-0 flex gap-1 p-1.5 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
                      <button onClick={() => addItem(product, 1)}
                        className="flex-1 bg-[#8B5E3C] text-white text-[10px] font-bold py-1.5 hover:bg-[#7a5234] transition-colors flex items-center justify-center gap-1"
                        style={{ borderRadius: 3 }}>
                        <ShoppingCart size={10} /> Add to Cart
                      </button>
                      <button onClick={() => setQuickViewProduct(product)}
                        className="w-7 flex items-center justify-center bg-white border border-[#E8D8C4] hover:border-[#D4AF37] transition-colors shrink-0"
                        style={{ borderRadius: 3 }}>
                        <Eye size={11} className="text-[#555]" />
                      </button>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-2.5">
                    <Link href={`/product/${product.slug}`}>
                      <h3 className="text-[12px] font-semibold text-[#1F1F1F] line-clamp-2 mb-1.5 hover:text-[#8B5E3C] transition-colors leading-snug">
                        {product.name}
                      </h3>
                    </Link>
                    <div className="flex items-center gap-0.5 mb-1.5">
                      {[1,2,3,4,5].map(s => (
                        <Star key={s} size={10} className={s <= Math.round(product.rating) ? 'text-[#D4AF37] fill-current' : 'text-[#ddd] fill-current'} />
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
          </motion.div>
        </div>
      </section>

      {quickViewProduct && (
        <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      )}
    </>
  );
}
