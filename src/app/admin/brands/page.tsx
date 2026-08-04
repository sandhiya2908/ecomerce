'use client';

import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Bookmark } from 'lucide-react';
import { useAdminStore } from '@/store/useAdminStore';
import Link from 'next/link';

export default function AdminBrandsPage() {
  const { products } = useAdminStore();

  const brands = useMemo(() => {
    const map: Record<string, { count: number; image: string; categories: Set<string> }> = {};
    products.forEach(p => {
      if (!map[p.brand]) map[p.brand] = { count: 0, image: p.images[0], categories: new Set() };
      map[p.brand].count++;
      map[p.brand].categories.add(p.category);
    });
    return Object.entries(map).sort((a,b) => b[1].count - a[1].count);
  }, [products]);

  return (
    <div className="space-y-5 max-w-[1400px]">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-[22px] font-bold text-[#1a1a1a]">Brands</h1>
          <p className="text-[11px] text-[#888] mt-0.5">{brands.length} brands across {products.length} products</p>
        </div>
        <Link href="/admin/products/new" className="flex items-center gap-2 bg-[#1B3A2D] hover:bg-[#2a5040] text-white text-[11px] font-bold px-4 py-2.5 uppercase tracking-wide transition-colors">
          <Bookmark size={13}/> Add Product with Brand
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {brands.map(([brand, data], i) => (
          <motion.div key={brand} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{delay:i*0.04}}
            className="bg-white border border-[#E8D5BB]/60 p-4 hover:shadow-md transition-shadow group">
            <div className="w-full h-24 bg-[#FBF5EE] border border-[#E8D5BB]/60 overflow-hidden mb-3">
              <img src={data.image} alt={brand} className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"/>
            </div>
            <h3 className="text-[13px] font-bold text-[#1a1a1a]">{brand}</h3>
            <p className="text-[10px] text-[#8B5E3C] font-bold mt-0.5">{data.count} product{data.count>1?'s':''}</p>
            <p className="text-[9px] text-[#888] mt-1 line-clamp-1">{Array.from(data.categories).join(', ')}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
