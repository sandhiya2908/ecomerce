'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ShoppingCart } from 'lucide-react';
import { PRODUCTS } from '@/lib/data/products';
import { useCartStore } from '@/store/useCartStore';
import { formatPrice } from '@/lib/utils';

function useCountdown(minutes: number) {
  const [end] = useState(() => Date.now() + minutes * 60 * 1000);
  const [t, setT] = useState({ d: 0, h: 0, m: 0, s: 0 });
  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, end - Date.now());
      setT({ d: Math.floor(diff / 86400000), h: Math.floor((diff % 86400000) / 3600000), m: Math.floor((diff % 3600000) / 60000), s: Math.floor((diff % 60000) / 1000) });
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
      <div className="bg-[#1F1F1F] text-white font-mono font-bold text-[15px] w-10 h-10 flex items-center justify-center" style={{ borderRadius: 4 }}>
        {String(value).padStart(2, '0')}
      </div>
      <span className="text-[9px] text-[#777] mt-0.5 block uppercase tracking-wide">{label}</span>
    </div>
  );
}

export default function FlashDeals() {
  const { d, h, m, s } = useCountdown(360);
  const addItem = useCartStore(st => st.addItem);
  const dealProduct = PRODUCTS[0];

  return (
    <section className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4">

        {/* ── Two promo banners ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Left — Green */}
          <motion.div initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            className="relative bg-[#2C4A3E] overflow-hidden flex items-center gap-4 p-6 min-h-[140px]"
            style={{ borderRadius: 6 }}>
            <div className="flex-1 z-10">
              <p className="text-[#D4AF37] text-[10px] font-bold uppercase tracking-[0.2em] mb-1">Summer Essentials</p>
              <h3 className="text-white font-display text-[22px] font-bold leading-tight mb-1">Up to 30% OFF</h3>
              <p className="text-white/70 text-[11px] mb-4">On Selected Products</p>
              <Link href="/deals"
                className="inline-flex items-center gap-1.5 bg-[#D4AF37] hover:bg-[#c9a130] text-white text-[11px] font-bold px-4 py-2 transition-colors"
                style={{ borderRadius: 3 }}>
                Shop Now <ArrowRight size={11} />
              </Link>
            </div>
            <div className="w-24 h-24 overflow-hidden opacity-80 shrink-0" style={{ borderRadius: 4 }}>
              <img src="https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=200&auto=format" alt="Promo" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -right-6 w-28 h-28 rounded-full bg-white/5" />
          </motion.div>

          {/* Right — Red */}
          <motion.div initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            className="relative bg-[#7a1515] overflow-hidden flex items-center gap-4 p-6 min-h-[140px]"
            style={{ borderRadius: 6 }}>
            <div className="flex-1 z-10">
              <p className="text-[#D4AF37] text-[10px] font-bold uppercase tracking-[0.2em] mb-1">Free Gift</p>
              <h3 className="text-white font-display text-[22px] font-bold leading-tight mb-1">On Orders Over ₹3,000</h3>
              <p className="text-white/70 text-[11px] mb-4">Limited time offer!</p>
              <Link href="/deals"
                className="inline-flex items-center gap-1.5 bg-[#D4AF37] hover:bg-[#c9a130] text-white text-[11px] font-bold px-4 py-2 transition-colors"
                style={{ borderRadius: 3 }}>
                Shop Now <ArrowRight size={11} />
              </Link>
            </div>
            <div className="w-24 h-24 overflow-hidden opacity-80 shrink-0" style={{ borderRadius: 4 }}>
              <img src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=200&auto=format" alt="Promo" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -right-6 w-28 h-28 rounded-full bg-white/5" />
          </motion.div>
        </div>

        {/* ── Deal of the Week ── */}
        <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="bg-[#F5EFE6] overflow-hidden border border-[#E8D8C4]/60"
          style={{ borderRadius: 6 }}>
          <div className="flex flex-col sm:flex-row items-center gap-5 p-5">
            {/* image */}
            <div className="w-20 h-20 overflow-hidden bg-white border border-[#E8D8C4] shrink-0" style={{ borderRadius: 4 }}>
              <img src={dealProduct.images[0]} alt={dealProduct.name} className="w-full h-full object-cover" />
            </div>

            {/* info */}
            <div className="flex-1 text-center sm:text-left">
              <p className="text-[#8B5E3C] text-[10px] font-bold uppercase tracking-[0.18em] mb-0.5">Deal of the Week</p>
              <h3 className="font-display text-[17px] font-bold text-[#1F1F1F] mb-1">{dealProduct.name}</h3>
              <p className="text-[#777] text-[11px] mb-2 max-w-xs line-clamp-2">{dealProduct.shortDescription}</p>
              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <span className="font-bold text-[18px] text-[#8B5E3C]">{formatPrice(dealProduct.price)}</span>
                {dealProduct.originalPrice && (
                  <span className="text-[#999] text-[12px] line-through">{formatPrice(dealProduct.originalPrice)}</span>
                )}
              </div>
            </div>

            {/* countdown */}
            <div className="shrink-0 text-center">
              <p className="text-[10px] text-[#777] uppercase tracking-wide mb-2">Offer Ends In</p>
              <div className="flex items-center gap-1.5 mb-4 justify-center">
                <TimeBox value={d} label="Days" />
                <span className="text-[#8B5E3C] font-bold text-sm pb-4">:</span>
                <TimeBox value={h} label="Hrs" />
                <span className="text-[#8B5E3C] font-bold text-sm pb-4">:</span>
                <TimeBox value={m} label="Mins" />
                <span className="text-[#8B5E3C] font-bold text-sm pb-4">:</span>
                <TimeBox value={s} label="Secs" />
              </div>
              <button onClick={() => addItem(dealProduct, 1)}
                className="flex items-center gap-1.5 bg-[#8B5E3C] text-white text-[11px] font-bold px-5 py-2 hover:bg-[#7a5234] transition-colors mx-auto"
                style={{ borderRadius: 3 }}>
                <ShoppingCart size={11} /> Shop the Deal
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
