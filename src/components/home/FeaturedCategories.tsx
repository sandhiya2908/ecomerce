'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '@/lib/data/products';

const FEATURED = CATEGORIES.filter(c => c.featured).slice(0, 5);

export default function FeaturedCategories() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {FEATURED.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.45 }}
            >
              <Link href={`/category/${cat.slug}`} className="group block">
                {/* Image */}
                <div className="relative overflow-hidden rounded-2xl aspect-square mb-3 bg-[#FAF8F5]">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {/* overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1F1F1F]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* hover cta */}
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    <span className="bg-white text-[#8B5E3C] text-[10px] font-bold px-3 py-1 rounded-full shadow-md flex items-center gap-1 whitespace-nowrap">
                      Shop Now <ArrowRight size={10} />
                    </span>
                  </div>

                  {/* category icon overlay */}
                  <div className="absolute top-2.5 left-2.5 w-7 h-7 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-sm">
                    <div className="w-3 h-3 rounded-full bg-[#D4AF37]" />
                  </div>
                </div>

                {/* Label */}
                <div className="text-center">
                  <h3 className="text-sm font-bold text-[#1F1F1F] group-hover:text-[#8B5E3C] transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-[11px] text-[#777] mt-0.5">Shop Now →</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#8B5E3C] hover:text-[#D4AF37] transition-colors border-b border-[#D4AF37]/50 pb-0.5"
          >
            View All Categories <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
