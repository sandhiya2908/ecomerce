'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Zap, Clock } from 'lucide-react';
import { FLASH_DEALS, PRODUCTS } from '@/lib/data/products';
import { useCartStore } from '@/store/useCartStore';
import { formatPrice } from '@/lib/utils';
import ProductCard from '@/components/ui/ProductCard';

function useCountdown(endTime: string) {
  const [t] = useState(() => {
    const diff = new Date(endTime).getTime() - Date.now();
    if (diff <= 0) return { h: 0, m: 0, s: 0 };
    return { h: Math.floor(diff / 3600000), m: Math.floor((diff % 3600000) / 60000), s: Math.floor((diff % 60000) / 1000) };
  });
  return t;
}

function DealItem({ deal }: { deal: typeof FLASH_DEALS[0] }) {
  const addItem = useCartStore(s => s.addItem);
  const { h, m, s } = useCountdown(deal.endsAt);
  const discountPct = Math.round((1 - deal.dealPrice / deal.originalPrice) * 100);
  const progress = (deal.soldCount / deal.totalStock) * 100;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow">
      <Link href={`/product/${deal.product.slug}`} className="relative block aspect-product overflow-hidden bg-gray-50">
        <img src={deal.product.images[0]} alt={deal.product.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
        <div className="absolute top-3 left-3 flex gap-1.5">
          <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1">
            <Zap size={9} fill="currentColor" /> FLASH
          </span>
          <span className="bg-[#0f172a] text-white text-[10px] font-bold px-2 py-0.5 rounded-md">-{discountPct}%</span>
        </div>
      </Link>
      <div className="p-4">
        <h3 className="font-medium text-gray-800 text-sm line-clamp-2 mb-3">{deal.product.name}</h3>
        <div className="flex items-center gap-1.5 text-red-500 text-xs font-mono font-bold mb-2">
          <Clock size={11} />
          {String(h).padStart(2, '0')}:{String(m).padStart(2, '0')}:{String(s).padStart(2, '0')}
        </div>
        <div className="mb-3">
          <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-red-400 rounded-full" style={{ width: `${progress}%` }} />
          </div>
          <p className="text-[10px] text-gray-400 mt-1">{deal.soldCount} sold of {deal.totalStock}</p>
        </div>
        <div className="flex items-center gap-2 mb-3">
          <span className="font-bold text-red-500">{formatPrice(deal.dealPrice)}</span>
          <span className="text-gray-400 text-xs line-through">{formatPrice(deal.originalPrice)}</span>
        </div>
        <button
          onClick={() => addItem(deal.product, 1)}
          className="w-full bg-[#0f172a] text-white py-2 rounded-xl text-xs font-semibold hover:bg-red-500 transition-colors"
        >
          Grab Deal
        </button>
      </div>
    </div>
  );
}

export default function DealsPage() {
  return (
    <div className="min-h-screen bg-[#fafaf8]">
      <div className="bg-gradient-to-br from-[#0f172a] to-[#1e293b] py-14 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/10 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-red-500 rounded-xl flex items-center justify-center">
              <Zap size={20} className="text-white fill-current" />
            </div>
            <span className="text-red-400 text-sm font-bold uppercase tracking-widest">Limited Time Offers</span>
          </div>
          <h1 className="font-display text-5xl font-bold text-white mb-3">Today&apos;s Deals</h1>
          <p className="text-white/60">Handpicked offers updated daily. Don&apos;t miss out.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-14">
        {/* Flash Deals */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <h2 className="font-display text-3xl font-bold text-[#0f172a]">Flash Deals</h2>
            <span className="bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full animate-pulse">LIVE</span>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {FLASH_DEALS.map((deal) => (
              <DealItem key={deal.product.id} deal={deal} />
            ))}
          </div>
        </section>

        {/* Sale Products */}
        <section>
          <h2 className="font-display text-3xl font-bold text-[#0f172a] mb-6">On Sale</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {PRODUCTS.filter(p => p.originalPrice && p.originalPrice > p.price).map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
