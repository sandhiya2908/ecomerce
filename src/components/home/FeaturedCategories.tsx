'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useAdminStore } from '@/store/useAdminStore';

export default function FeaturedCategories() {
  const categories = useAdminStore(s => s.categories);
  const CATS = categories.filter(c=>c.featured).slice(0,5);
  return (
    <section className="py-10 bg-white border-b border-[#E8D5BB]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {CATS.map((cat,i)=>(
            <motion.div key={cat.id} initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*0.07}}>
              <Link href={`/category/${cat.slug}`} className="group block text-center">
                <div className="relative overflow-hidden aspect-square bg-[#F8F0E8] mb-2.5">
                  <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-500"/>
                  {/* dark overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-all duration-300"/>
                  {/* category icon bottom */}
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-7 h-7 bg-[#C9A96E] rounded-full flex items-center justify-center shadow opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-white text-[10px] font-bold">→</span>
                  </div>
                </div>
                <h3 className="text-[12px] font-bold text-[#1a1a1a] uppercase tracking-wide group-hover:text-[#8B5E3C] transition-colors">{cat.name}</h3>
                <p className="text-[11px] text-[#8B5E3C] mt-0.5 font-medium">Shop Now →</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
