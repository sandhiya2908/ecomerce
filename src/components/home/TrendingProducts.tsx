'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '@/lib/data/products';
import ProductCard from '@/components/ui/ProductCard';
import QuickViewModal from '@/components/ui/QuickViewModal';
import { Product } from '@/lib/types';

const TABS = ['All', 'Electronics', 'Fashion', 'Furniture', 'Beauty', 'Watches'];

export default function TrendingProducts() {
  const [activeTab, setActiveTab] = useState('All');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const filtered = activeTab === 'All'
    ? PRODUCTS
    : PRODUCTS.filter(p => {
        if (activeTab === 'Fashion') return p.category.startsWith('fashion');
        return p.category === activeTab.toLowerCase();
      });

  return (
    <>
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-start md:items-end justify-between mb-10 gap-4"
          >
            <div>
              <p className="text-[#10b981] text-sm font-semibold uppercase tracking-widest mb-3">What's Trending</p>
              <h2 className="font-display text-4xl lg:text-5xl font-bold text-[#0f172a]">
                Trending <span className="font-editorial text-[#10b981]">Now</span>
              </h2>
            </div>
            <Link href="/shop" className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-[#0f172a] transition-colors shrink-0">
              View All Products <ArrowRight size={16} />
            </Link>
          </motion.div>

          {/* Filter Tabs */}
          <div className="flex gap-2 mb-8 overflow-x-auto no-scrollbar">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${activeTab === tab ? 'bg-[#0f172a] text-white shadow-sm' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          <motion.div
            layout
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-4 lg:gap-6"
          >
            {filtered.slice(0, 8).map((product, i) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <ProductCard
                  product={product}
                  onQuickView={setQuickViewProduct}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {quickViewProduct && (
        <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      )}
    </>
  );
}
