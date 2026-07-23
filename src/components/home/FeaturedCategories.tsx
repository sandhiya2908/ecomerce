'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { CATEGORIES } from '@/lib/data/products';

// 5 categories — exactly like reference: Skincare, Makeup, Fragrances, Bath & Body, Tools
const CATS = CATEGORIES.filter(c => c.featured).slice(0, 5);

export default function FeaturedCategories() {
  return (
    <section className="py-10 bg-white border-b border-[#E8D8C4]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {CATS.map((cat, i) => (
            <motion.div key={cat.id}
              initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.07 }}>
              <Link href={`/category/${cat.slug}`} className="group block text-center">
                {/* Square image — no border radius, like reference */}
                <div className="relative overflow-hidden aspect-square bg-[#F5EFE6] mb-2.5">
                  <img src={cat.image} alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  {/* dark overlay on hover */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-300" />
                  {/* icon badge — bottom center */}
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-7 h-7 bg-[#8B5E3C] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ borderRadius: 50 }}>
                    <div className="w-3 h-0.5 bg-white" />
                  </div>
                </div>
                <h3 className="text-[12px] font-bold text-[#1F1F1F] uppercase tracking-wide group-hover:text-[#8B5E3C] transition-colors">
                  {cat.name}
                </h3>
                <p className="text-[11px] text-[#8B5E3C] mt-0.5">Shop Now →</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
