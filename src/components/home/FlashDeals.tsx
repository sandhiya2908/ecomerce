'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Zap, ArrowRight, Clock } from 'lucide-react';
import { FLASH_DEALS } from '@/lib/data/products';
import { useCartStore } from '@/store/useCartStore';
import { formatPrice } from '@/lib/utils';

function useCountdown(endTime: string) {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const update = () => {
      const diff = new Date(endTime).getTime() - Date.now();
      if (diff <= 0) return setTimeLeft({ hours: 0, minutes: 0, seconds: 0 });
      const hours = Math.floor(diff / 3600000);
      const minutes = Math.floor((diff % 3600000) / 60000);
      const seconds = Math.floor((diff % 60000) / 1000);
      setTimeLeft({ hours, minutes, seconds });
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [endTime]);

  return timeLeft;
}

function TimeUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="bg-[#0f172a] text-white font-mono font-bold text-xl w-12 h-12 rounded-xl flex items-center justify-center">
        {String(value).padStart(2, '0')}
      </div>
      <span className="text-[10px] text-gray-400 mt-1 uppercase tracking-wide">{label}</span>
    </div>
  );
}

function DealCard({ deal }: { deal: typeof FLASH_DEALS[0] }) {
  const { hours, minutes, seconds } = useCountdown(deal.endsAt);
  const addItem = useCartStore(s => s.addItem);
  const progress = (deal.soldCount / deal.totalStock) * 100;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300"
    >
      <Link href={`/product/${deal.product.slug}`}>
        <div className="relative aspect-product overflow-hidden bg-gray-50 img-zoom-container">
          <img src={deal.product.images[0]} alt={deal.product.name} className="w-full h-full object-cover" />
          <div className="absolute top-3 left-3 flex gap-1.5">
            <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-md flex items-center gap-1">
              <Zap size={10} fill="currentColor" /> FLASH
            </span>
            <span className="bg-[#0f172a] text-white text-xs font-bold px-2 py-1 rounded-md">
              -{Math.round((1 - deal.dealPrice / deal.originalPrice) * 100)}%
            </span>
          </div>
        </div>
      </Link>

      <div className="p-4">
        <p className="text-xs text-[#10b981] font-semibold mb-1">{deal.product.brand}</p>
        <Link href={`/product/${deal.product.slug}`}>
          <h3 className="font-medium text-gray-900 text-sm line-clamp-2 mb-3 hover:text-[#0f172a]">{deal.product.name}</h3>
        </Link>

        {/* Countdown */}
        <div className="flex items-center gap-2 mb-3">
          <Clock size={12} className="text-red-500" />
          <div className="flex items-center gap-1 text-xs font-mono font-bold text-red-500">
            <span>{String(hours).padStart(2, '0')}</span>:<span>{String(minutes).padStart(2, '0')}</span>:<span>{String(seconds).padStart(2, '0')}</span>
          </div>
          <span className="text-xs text-gray-400">remaining</span>
        </div>

        {/* Progress */}
        <div className="mb-3">
          <div className="flex justify-between text-[10px] text-gray-400 mb-1">
            <span>Sold: {deal.soldCount}</span>
            <span>Available: {deal.totalStock - deal.soldCount}</span>
          </div>
          <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${progress}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-red-400 to-red-500 rounded-full"
            />
          </div>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mb-4">
          <span className="font-bold text-lg text-red-500">{formatPrice(deal.dealPrice)}</span>
          <span className="text-gray-400 text-sm line-through">{formatPrice(deal.originalPrice)}</span>
        </div>

        <button
          onClick={() => addItem(deal.product, 1)}
          className="w-full bg-[#0f172a] text-white py-2.5 rounded-xl text-sm font-medium hover:bg-red-500 transition-colors flex items-center justify-center gap-2"
        >
          <Zap size={14} /> Grab Deal
        </button>
      </div>
    </motion.div>
  );
}

export default function FlashDeals() {
  const { hours, minutes, seconds } = useCountdown(FLASH_DEALS[0].endsAt);

  return (
    <section className="py-20 bg-gradient-to-br from-[#0f172a] to-[#1e293b] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#10b981]/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-10 gap-6"
        >
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 bg-red-500 rounded-xl flex items-center justify-center">
                <Zap size={16} className="text-white fill-current" />
              </div>
              <p className="text-red-400 text-sm font-bold uppercase tracking-widest">Limited Time Offers</p>
            </div>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-white">
              Flash <span className="font-editorial text-red-400">Deals</span>
            </h2>
            <p className="text-white/50 mt-2 text-sm">Prices drop every hour. Don't miss out.</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <TimeUnit value={hours} label="Hours" />
              <span className="text-white/30 font-bold text-xl mb-6">:</span>
              <TimeUnit value={minutes} label="Mins" />
              <span className="text-white/30 font-bold text-xl mb-6">:</span>
              <TimeUnit value={seconds} label="Secs" />
            </div>
          </div>
        </motion.div>

        {/* Deals Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {FLASH_DEALS.map((deal, i) => (
            <motion.div
              key={deal.product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <DealCard deal={deal} />
            </motion.div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link href="/deals" className="inline-flex items-center gap-2 border border-white/20 text-white hover:bg-white/10 px-6 py-3 rounded-xl text-sm font-medium transition-colors">
            View All Flash Deals <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
