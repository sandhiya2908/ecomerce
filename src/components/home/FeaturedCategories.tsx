'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '@/lib/data/products';

const FEATURED = CATEGORIES.filter(c => c.featured).slice(0, 8);

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function FeaturedCategories() {
  return (
    <section className="py-20 bg-[#fafaf8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-end justify-between mb-12"
        >
          <div>
            <p className="text-[#10b981] text-sm font-semibold uppercase tracking-widest mb-3">Browse By Category</p>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-[#0f172a]">
              Shop Our<br />
              <span className="font-editorial text-[#10b981]">Collections</span>
            </h2>
          </div>
          <Link href="/shop" className="hidden md:flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-[#0f172a] transition-colors">
            All Categories <ArrowRight size={16} />
          </Link>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6"
        >
          {FEATURED.map((cat, index) => (
            <motion.div key={cat.id} variants={itemVariants}>
              <Link href={`/category/${cat.slug}`} className="group block">
                <div className={`relative overflow-hidden rounded-2xl bg-white border border-gray-100 hover:border-[#10b981]/30 hover:shadow-xl transition-all duration-300 ${index === 0 ? 'sm:col-span-2 sm:row-span-2' : ''}`}>
                  {/* Image */}
                  <div className="relative overflow-hidden aspect-square">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                    {/* Product count */}
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full px-2.5 py-1 text-xs font-medium text-gray-700">
                      {cat.productCount}+
                    </div>

                    {/* Name overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <h3 className="font-semibold text-white text-base">{cat.name}</h3>
                      <div className="flex items-center gap-1 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <span className="text-white/80 text-xs">Shop now</span>
                        <ArrowRight size={12} className="text-white/80" />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Mobile CTA */}
        <div className="mt-8 text-center md:hidden">
          <Link href="/shop" className="inline-flex items-center gap-2 border border-gray-200 text-gray-700 px-6 py-3 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors">
            View All Categories <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
