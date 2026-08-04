'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Zap, Clock, Tag } from 'lucide-react';
import { FLASH_DEALS, PRODUCTS } from '@/lib/data/products';
import { useCartStore } from '@/store/useCartStore';
import { formatPrice } from '@/lib/utils';
import ProductCard from '@/components/ui/ProductCard';

function useCountdown(endTime: string) {
  const [t] = useState(() => {
    const diff = new Date(endTime).getTime() - Date.now();
    if (diff <= 0) return { h: 0, m: 0, s: 0 };
    return {
      h: Math.floor(diff / 3600000),
      m: Math.floor((diff % 3600000) / 60000),
      s: Math.floor((diff % 60000) / 1000),
    };
  });
  return t;
}

function DealItem({ deal }: { deal: typeof FLASH_DEALS[0] }) {
  const addItem = useCartStore(s => s.addItem);
  const { h, m, s } = useCountdown(deal.endsAt);
  const discountPct = Math.round((1 - deal.dealPrice / deal.originalPrice) * 100);
  const progress = (deal.soldCount / deal.totalStock) * 100;

  return (
    <div
      className="overflow-hidden hover:shadow-md transition-shadow"
      style={{ borderRadius: 0, border: '1px solid rgba(232,213,187,0.6)', backgroundColor: '#fff' }}
    >
      <Link href={`/product/${deal.product.slug}`} className="relative block aspect-square overflow-hidden" style={{ backgroundColor: '#FBF5EE' }}>
        <img
          src={deal.product.images[0]}
          alt={deal.product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 flex gap-1.5">
          <span
            className="flex items-center gap-1 font-bold"
            style={{ backgroundColor: '#c0392b', color: '#fff', fontSize: '10px', padding: '2px 7px', borderRadius: '2px' }}
          >
            <Zap size={9} fill="currentColor" /> FLASH
          </span>
          <span
            className="font-bold"
            style={{ backgroundColor: '#1B3A2D', color: '#fff', fontSize: '10px', padding: '2px 7px', borderRadius: '2px' }}
          >
            -{discountPct}%
          </span>
        </div>
      </Link>
      <div className="p-4">
        <p
          className="font-bold tracking-[0.22em] mb-1"
          style={{ color: '#8B5E3C', fontSize: '10px', textTransform: 'uppercase' }}
        >
          {deal.product.brand}
        </p>
        <h3
          className="line-clamp-2 mb-3"
          style={{ color: '#1a1a1a', fontSize: '0.82rem', fontFamily: 'Lato, sans-serif', fontWeight: 500 }}
        >
          {deal.product.name}
        </h3>

        {/* Countdown */}
        <div className="flex items-center gap-1.5 mb-2 font-mono font-bold" style={{ color: '#c0392b', fontSize: '0.75rem' }}>
          <Clock size={11} />
          {String(h).padStart(2, '0')}:{String(m).padStart(2, '0')}:{String(s).padStart(2, '0')}
        </div>

        {/* Progress bar */}
        <div className="mb-3">
          <div className="h-1.5 overflow-hidden" style={{ backgroundColor: '#E8D5BB', borderRadius: 0 }}>
            <div className="h-full" style={{ width: `${progress}%`, backgroundColor: '#c0392b', borderRadius: 0 }} />
          </div>
          <p style={{ color: '#999', fontSize: '10px', marginTop: '3px' }}>{deal.soldCount} sold of {deal.totalStock}</p>
        </div>

        <div className="flex items-center gap-2 mb-3">
          <span className="font-bold" style={{ color: '#c0392b', fontSize: '0.95rem' }}>{formatPrice(deal.dealPrice)}</span>
          <span className="line-through" style={{ color: '#aaa', fontSize: '0.78rem' }}>{formatPrice(deal.originalPrice)}</span>
        </div>

        <button
          onClick={() => addItem(deal.product, 1)}
          className="w-full font-bold text-xs transition-all duration-200 hover:opacity-90"
          style={{ backgroundColor: '#1B3A2D', color: '#fff', padding: '0.55rem 0', borderRadius: '2px', textTransform: 'uppercase', letterSpacing: '0.08em' }}
        >
          Grab Deal
        </button>
      </div>
    </div>
  );
}

export default function DealsPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FBF5EE', fontFamily: 'Lato, sans-serif' }}>

      {/* Hero Banner */}
      <div style={{ backgroundColor: '#1B3A2D' }} className="py-14 relative overflow-hidden">
        {/* Decorative red accent */}
        <div className="absolute top-0 right-0 w-72 h-72 opacity-10 blur-3xl" style={{ backgroundColor: '#c0392b', borderRadius: '50%' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div
              className="w-10 h-10 flex items-center justify-center"
              style={{ backgroundColor: '#c0392b', borderRadius: '2px' }}
            >
              <Zap size={20} className="text-white fill-current" />
            </div>
            <span
              className="font-bold tracking-widest"
              style={{ color: '#C9A96E', fontSize: '10px', textTransform: 'uppercase' }}
            >
              Limited Time Offers
            </span>
          </div>
          <h1
            style={{ fontFamily: 'Playfair Display, serif', color: '#fff', fontSize: '2.75rem', fontWeight: 700 }}
          >
            Today&apos;s Deals
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.6)', marginTop: '0.5rem' }}>
            Handpicked offers updated daily. Don&apos;t miss out.
          </p>
        </div>
      </div>

      {/* Promo Banners */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          {/* Green promo */}
          <div
            className="flex items-center gap-5 p-5"
            style={{ backgroundColor: '#1B3A2D', borderRadius: 0 }}
          >
            <div
              className="w-12 h-12 flex items-center justify-center shrink-0"
              style={{ backgroundColor: '#C9A96E', borderRadius: '2px' }}
            >
              <Tag size={22} className="text-white" />
            </div>
            <div>
              <p
                className="font-bold tracking-[0.22em]"
                style={{ color: '#C9A96E', fontSize: '10px', textTransform: 'uppercase' }}
              >
                Member Exclusive
              </p>
              <p
                style={{ fontFamily: 'Playfair Display, serif', color: '#fff', fontWeight: 700, fontSize: '1.1rem' }}
              >
                Extra 15% off sitewide
              </p>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem' }}>
                Use code: <span className="font-mono font-bold text-white">WELCOME15</span>
              </p>
            </div>
          </div>
          {/* Red promo */}
          <div
            className="flex items-center gap-5 p-5"
            style={{ backgroundColor: '#7f1d1d', borderRadius: 0 }}
          >
            <div
              className="w-12 h-12 flex items-center justify-center shrink-0"
              style={{ backgroundColor: '#c0392b', borderRadius: '2px' }}
            >
              <Zap size={22} className="text-white fill-current" />
            </div>
            <div>
              <p
                className="font-bold tracking-[0.22em]"
                style={{ color: '#fca5a5', fontSize: '10px', textTransform: 'uppercase' }}
              >
                Flash Sale — Ends Tonight
              </p>
              <p
                style={{ fontFamily: 'Playfair Display, serif', color: '#fff', fontWeight: 700, fontSize: '1.1rem' }}
              >
                Up to 30% off electronics
              </p>
              <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.8rem' }}>Limited stock — hurry!</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-14 space-y-14">
        {/* Flash Deals */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <h2
              className="font-bold tracking-wide"
              style={{ fontSize: '15px', textTransform: 'uppercase', color: '#1a1a1a', fontFamily: 'Lato, sans-serif' }}
            >
              Flash Deals
            </h2>
            <span
              className="font-bold animate-pulse"
              style={{ backgroundColor: '#c0392b', color: '#fff', fontSize: '10px', padding: '2px 8px', borderRadius: '2px' }}
            >
              LIVE
            </span>
            <div className="flex-1 h-px" style={{ backgroundColor: '#E8D5BB' }} />
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {FLASH_DEALS.map(deal => (
              <DealItem key={deal.product.id} deal={deal} />
            ))}
          </div>
        </section>

        {/* On Sale */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <h2
              className="font-bold tracking-wide"
              style={{ fontSize: '15px', textTransform: 'uppercase', color: '#1a1a1a', fontFamily: 'Lato, sans-serif' }}
            >
              On Sale
            </h2>
            <div className="flex-1 h-px" style={{ backgroundColor: '#E8D5BB' }} />
          </div>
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
