'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '@/lib/data/products';

const FEATURED = CATEGORIES.filter(c => c.featured).slice(0, 5);

export default function FeaturedCategories() {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {FEATURED.map((cat, i) => (
            <motion.div key={cat.id}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.07 }}>
              <Link href={`/category/${cat.slug}`} className="group block">
                {/* Image — sharp corners like reference */}
                <div className="relative overflow-hidden aspect-square mb-2.5 bg-[#FAF8F5]">
                  <img src={cat.image} alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  {/* icon badge */}
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    <span className="bg-white text-[#8B5E3C] text-[10px] font-bold px-3 py-1 flex items-center gap-1 shadow whitespace-nowrap" style={{ borderRadius: 3 }}>
                      Shop Now <ArrowRight size={9} />
                    </span>
                  </div>
                </div>
                {/* Label */}
                <div className="text-center">
                  <h3 className="text-[13px] font-bold text-[#1F1F1F] group-hover:text-[#8B5E3C] transition-colors">{cat.name}</h3>
                  <p className="text-[11px] text-[#8B5E3C] mt-0.5">Shop Now →</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/shop" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8B5E3C] hover:text-[#D4AF37] transition-colors border-b border-[#D4AF37]/50 pb-0.5">
            View All Categories <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </section>
  );
}
