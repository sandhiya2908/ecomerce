'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ShoppingCart } from 'lucide-react';
import { PRODUCTS } from '@/lib/data/products';
import { useCartStore } from '@/store/useCartStore';
import { formatPrice } from '@/lib/utils';

// Promotional banners — inline, no external deals dependency
const PROMO_LEFT = {
  tag: 'Summer Essentials',
  title: 'Up to 30% OFF',
  sub: 'On Selected Products',
  cta: 'Shop Now',
  href: '/deals',
  bg: 'bg-[#2C4A3E]',
  image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&auto=format',
};

const PROMO_RIGHT = {
  tag: 'Free Gift',
  title: 'On Orders Over ₹3,000',
  sub: 'Limited time offer!',
  cta: 'Shop Now',
  href: '/deals',
  bg: 'bg-[#7a1515]',
  image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=400&auto=format',
};

function useCountdown(minutes: number) {
  const end = useState(() => Date.now() + minutes * 60 * 1000)[0];
  const [t, setT] = useState({ d: 0, h: 0, m: 0, s: 0 });
  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, end - Date.now());
      setT({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [end]);
  return t;
}

function TimeBox({ value, label }: { value: number; label: string }) {
  return (
    <div className="text-center">
      <div className="bg-[#1F1F1F] text-white font-mono font-bold text-base w-10 h-10 rounded-lg flex items-center justify-center">
        {String(value).padStart(2, '0')}
      </div>
      <span className="text-[9px] text-[#777] mt-1 block uppercase tracking-wide">{label}</span>
    </div>
  );
}

export default function FlashDeals() {
  const { d, h, m, s } = useCountdown(360); // 6 hours
  const addItem = useCartStore(st => st.addItem);
  const dealProduct = PRODUCTS[0];

  return (
    <section className="py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-5">

        {/* Promo banners row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Left promo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className={`relative ${PROMO_LEFT.bg} rounded-2xl overflow-hidden flex items-center gap-4 p-6 min-h-[150px]`}
          >
            <div className="flex-1 z-10">
              <p className="text-[#D4AF37] text-[11px] font-bold uppercase tracking-widest mb-1">{PROMO_LEFT.tag}</p>
              <h3 className="text-white font-display text-2xl font-bold leading-tight mb-0.5">{PROMO_LEFT.title}</h3>
              <p className="text-white/70 text-xs mb-4">{PROMO_LEFT.sub}</p>
              <Link href={PROMO_LEFT.href}
                className="inline-flex items-center gap-1.5 bg-[#D4AF37] hover:bg-[#c9a130] text-white text-xs font-bold px-5 py-2.5 rounded-full transition-colors">
                {PROMO_LEFT.cta} <ArrowRight size={12} />
              </Link>
            </div>
            <div className="w-28 h-28 rounded-xl overflow-hidden opacity-80 shrink-0">
              <img src={PROMO_LEFT.image} alt="Promo" className="w-full h-full object-cover" />
            </div>
            {/* Decorative circle */}
            <div className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full bg-white/5" />
          </motion.div>

          {/* Right promo */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className={`relative ${PROMO_RIGHT.bg} rounded-2xl overflow-hidden flex items-center gap-4 p-6 min-h-[150px]`}
          >
            <div className="flex-1 z-10">
              <p className="text-[#D4AF37] text-[11px] font-bold uppercase tracking-widest mb-1">{PROMO_RIGHT.tag}</p>
              <h3 className="text-white font-display text-2xl font-bold leading-tight mb-0.5">{PROMO_RIGHT.title}</h3>
              <p className="text-white/70 text-xs mb-4">{PROMO_RIGHT.sub}</p>
              <Link href={PROMO_RIGHT.href}
                className="inline-flex items-center gap-1.5 bg-[#D4AF37] hover:bg-[#c9a130] text-white text-xs font-bold px-5 py-2.5 rounded-full transition-colors">
                {PROMO_RIGHT.cta} <ArrowRight size={12} />
              </Link>
            </div>
            <div className="w-28 h-28 rounded-xl overflow-hidden opacity-80 shrink-0">
              <img src={PROMO_RIGHT.image} alt="Promo" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full bg-white/5" />
          </motion.div>
        </div>

        {/* Deal of the Week */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#F5EFE6] rounded-2xl overflow-hidden"
        >
          <div className="flex flex-col sm:flex-row items-center gap-6 p-6">
            {/* Image */}
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden bg-white border border-[#E8D8C4] shrink-0">
              <img src={dealProduct.images[0]} alt={dealProduct.name} className="w-full h-full object-cover" />
            </div>

            {/* Info */}
            <div className="flex-1 text-center sm:text-left">
              <p className="text-[#8B5E3C] text-[11px] font-bold uppercase tracking-widest mb-1">Deal of the Week</p>
              <h3 className="font-display text-lg font-bold text-[#1F1F1F] mb-1">{dealProduct.name}</h3>
              <p className="text-[#777] text-xs mb-3 max-w-xs">{dealProduct.shortDescription}</p>
              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <span className="font-bold text-xl text-[#8B5E3C]">{formatPrice(dealProduct.price)}</span>
                {dealProduct.originalPrice && (
                  <span className="text-[#777] text-sm line-through">{formatPrice(dealProduct.originalPrice)}</span>
                )}
              </div>
            </div>

            {/* Countdown */}
            <div className="shrink-0 text-center">
              <p className="text-[11px] text-[#777] uppercase tracking-wide mb-2">Offer Ends In</p>
              <div className="flex items-center gap-1.5 mb-4">
                <TimeBox value={d} label="Days" />
                <span className="text-[#8B5E3C] font-bold text-sm mb-4">:</span>
                <TimeBox value={h} label="Hrs" />
                <span className="text-[#8B5E3C] font-bold text-sm mb-4">:</span>
                <TimeBox value={m} label="Mins" />
                <span className="text-[#8B5E3C] font-bold text-sm mb-4">:</span>
                <TimeBox value={s} label="Secs" />
              </div>
              <button
                onClick={() => addItem(dealProduct, 1)}
                className="flex items-center gap-2 bg-[#8B5E3C] text-white text-xs font-bold px-5 py-2.5 rounded-full hover:bg-[#7a5234] transition-colors mx-auto"
              >
                <ShoppingCart size={12} /> Shop the Deal
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
