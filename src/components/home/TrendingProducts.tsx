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

  const discountPct = (p: Product) =>
    p.originalPrice && p.originalPrice > p.price
      ? Math.round((1 - p.price / p.originalPrice) * 100)
      : p.discount;

  return (
    <>
      <section className="py-16 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8"
          >
            <div>
              <p className="text-[#8B5E3C] text-[11px] font-bold uppercase tracking-[0.2em] mb-1">Curated For You</p>
              <h2 className="font-display text-3xl lg:text-4xl font-bold text-[#1F1F1F]">
                Featured Products
              </h2>
            </div>
            <Link href="/shop" className="flex items-center gap-1.5 text-xs font-bold text-[#8B5E3C] hover:text-[#D4AF37] transition-colors uppercase tracking-wider">
              View All Products <ArrowRight size={13} />
            </Link>
          </motion.div>

          {/* Tabs */}
          <div className="flex gap-2 mb-8 overflow-x-auto no-scrollbar">
            {TABS.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap tracking-wide transition-all duration-200 ${
                  activeTab === tab
                    ? 'bg-[#8B5E3C] text-white shadow-sm shadow-[#8B5E3C]/30'
                    : 'bg-white text-[#555] hover:bg-[#F5EFE6] hover:text-[#8B5E3C] border border-[#E8D8C4]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {filtered.map((product, i) => {
              const disc = discountPct(product);
              const wishlisted = isWishlisted(product.id);
              return (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="bg-white rounded-2xl border border-[#E8D8C4]/60 overflow-hidden group hover:shadow-lg hover:shadow-[#8B5E3C]/8 transition-all duration-300 hover:-translate-y-1"
                >
                  {/* Image */}
                  <div className="relative overflow-hidden aspect-square bg-[#FAF8F5]">
                    <Link href={`/product/${product.slug}`}>
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </Link>

                    {/* Badges */}
                    <div className="absolute top-2.5 left-2.5 flex flex-col gap-1">
                      {product.isNew && (
                        <span className="bg-[#1F1F1F] text-white text-[9px] font-bold px-2 py-0.5 rounded-full">NEW</span>
                      )}
                      {product.isBestSeller && (
                        <span className="bg-[#D4AF37] text-white text-[9px] font-bold px-2 py-0.5 rounded-full">BEST SELLER</span>
                      )}
                      {disc && disc > 0 && (
                        <span className="bg-[#8B5E3C] text-white text-[9px] font-bold px-2 py-0.5 rounded-full">-{disc}%</span>
                      )}
                    </div>

                    {/* Wishlist */}
                    <button
                      onClick={() => toggleItem(product)}
                      className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/90 flex items-center justify-center shadow-sm border border-[#E8D8C4] hover:border-red-300 transition-all"
                    >
                      <Heart size={12} className={wishlisted ? 'fill-red-500 text-red-500' : 'text-[#777]'} />
                    </button>

                    {/* Hover actions */}
                    <div className="absolute bottom-0 left-0 right-0 p-2 flex gap-1.5 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                      <button
                        onClick={() => addItem(product, 1)}
                        className="flex-1 bg-[#8B5E3C] text-white text-[10px] font-bold py-2 rounded-xl hover:bg-[#7a5234] transition-colors flex items-center justify-center gap-1"
                      >
                        <ShoppingCart size={11} /> Add to Cart
                      </button>
                      <button
                        onClick={() => setQuickViewProduct(product)}
                        className="w-8 h-8 bg-white rounded-xl flex items-center justify-center shadow-sm border border-[#E8D8C4] hover:border-[#D4AF37] transition-colors shrink-0"
                      >
                        <Eye size={12} className="text-[#555]" />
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
                    <div className="flex items-center gap-1 mb-2">
                      {[1,2,3,4,5].map(s => (
                        <Star key={s} size={10} className={s <= Math.round(product.rating) ? 'text-[#D4AF37] fill-current' : 'text-[#E8D8C4] fill-current'} />
                      ))}
                      <span className="text-[10px] text-[#777] ml-0.5">({product.reviewCount})</span>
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
          </motion.div>
        </div>
      </section>

      {quickViewProduct && (
        <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      )}
    </>
  );
}
