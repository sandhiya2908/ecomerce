'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ShoppingCart } from 'lucide-react';
import { PRODUCTS } from '@/lib/data/products';
import { useCartStore } from '@/store/useCartStore';
import { formatPrice } from '@/lib/utils';

function useCountdown(mins: number) {
  const [end] = useState(() => Date.now() + mins * 60000);
  const [t, setT] = useState({ d: 0, h: 0, m: 0, s: 0 });
  useEffect(() => {
    const tick = () => {
      const d = Math.max(0, end - Date.now());
      setT({ d: Math.floor(d / 86400000), h: Math.floor((d % 86400000) / 3600000), m: Math.floor((d % 3600000) / 60000), s: Math.floor((d % 60000) / 1000) });
    };
    tick(); const id = setInterval(tick, 1000); return () => clearInterval(id);
  }, [end]);
  return t;
}

function TimeBox({ v, label }: { v: number; label: string }) {
  return (
    <div className="text-center">
      <div className="bg-[#1F1F1F] text-white font-mono font-bold text-[15px] w-9 h-9 flex items-center justify-center" style={{ borderRadius: 0 }}>
        {String(v).padStart(2, '0')}
      </div>
      <p className="text-[9px] text-[#777] mt-0.5 uppercase tracking-wide">{label}</p>
    </div>
  );
}

export default function FlashDeals() {
  const { d, h, m, s } = useCountdown(360);
  const addItem = useCartStore(st => st.addItem);
  const deal = PRODUCTS[0];

  return (
    <section className="py-8 bg-white border-t border-[#E8D8C4]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4">

        {/* ── Row 1: Two promo banners side by side ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* GREEN — Summer Essentials */}
          <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="relative overflow-hidden flex items-center gap-4 p-6 min-h-[130px]"
            style={{ background: '#1B3A30', borderRadius: 0 }}>
            <div className="flex-1 z-10">
              <p className="text-[#D4AF37] text-[10px] font-bold uppercase tracking-[0.2em] mb-1">Summer Essentials</p>
              <h3 className="text-white font-display text-[20px] font-bold leading-tight">Up to 30% OFF</h3>
              <p className="text-white/65 text-[11px] mb-3">On Selected Products</p>
              <Link href="/deals"
                className="inline-flex items-center gap-1.5 bg-[#D4AF37] text-white text-[11px] font-bold px-4 py-2 hover:bg-[#c9a130] transition-colors"
                style={{ borderRadius: 2 }}>
                Shop Now <ArrowRight size={10} />
              </Link>
            </div>
            <div className="w-20 h-20 overflow-hidden opacity-85 shrink-0">
              <img src="https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=160&q=80&fit=crop" alt="" className="w-full h-full object-cover" />
            </div>
            {/* leaf decoration */}
            <div className="absolute right-0 top-0 bottom-0 w-24 opacity-10"
              style={{ background: 'radial-gradient(circle at right, #D4AF37, transparent)' }} />
          </motion.div>

          {/* RED — Free Gift */}
          <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="relative overflow-hidden flex items-center gap-4 p-6 min-h-[130px]"
            style={{ background: '#6B1111', borderRadius: 0 }}>
            <div className="flex-1 z-10">
              <p className="text-[#D4AF37] text-[10px] font-bold uppercase tracking-[0.2em] mb-1">Free Gift</p>
              <h3 className="text-white font-display text-[20px] font-bold leading-tight">On Orders Over $100</h3>
              <p className="text-white/65 text-[11px] mb-3">Limited time offer!</p>
              <Link href="/deals"
                className="inline-flex items-center gap-1.5 bg-[#D4AF37] text-white text-[11px] font-bold px-4 py-2 hover:bg-[#c9a130] transition-colors"
                style={{ borderRadius: 2 }}>
                Shop Now <ArrowRight size={10} />
              </Link>
            </div>
            <div className="w-20 h-20 overflow-hidden opacity-85 shrink-0">
              <img src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=160&q=80&fit=crop" alt="" className="w-full h-full object-cover" />
            </div>
            <div className="absolute right-0 top-0 bottom-0 w-24 opacity-10"
              style={{ background: 'radial-gradient(circle at right, #D4AF37, transparent)' }} />
          </motion.div>
        </div>

        {/* ── Row 2: Deal of the Week + Reviews heading ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Deal of the Week — brown bg like reference */}
          <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="flex items-center gap-5 p-5 border border-[#E8D8C4]/60"
            style={{ background: '#F5EFE6', borderRadius: 0 }}>
            <div className="w-16 h-16 overflow-hidden bg-white border border-[#E8D8C4] shrink-0">
              <img src={deal.images[0]} alt={deal.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[#8B5E3C] text-[9px] font-bold uppercase tracking-[0.2em] mb-0.5">Deal of the Week</p>
              <h4 className="font-bold text-[13px] text-[#1F1F1F] mb-0.5 line-clamp-1">{deal.name}</h4>
              <p className="text-[#777] text-[10px] mb-1.5 line-clamp-1">{deal.shortDescription}</p>
              <div className="flex items-center gap-2">
                <span className="font-bold text-[15px] text-[#8B5E3C]">{formatPrice(deal.price)}</span>
                {deal.originalPrice && <span className="text-[11px] text-[#aaa] line-through">{formatPrice(deal.originalPrice)}</span>}
              </div>
            </div>
            <div className="shrink-0 text-center">
              <p className="text-[9px] text-[#777] uppercase tracking-wide mb-1.5">Ends In</p>
              <div className="flex items-end gap-1 mb-3">
                <TimeBox v={d} label="Days" />
                <span className="text-[#8B5E3C] font-bold pb-4 text-sm">:</span>
                <TimeBox v={h} label="Hrs" />
                <span className="text-[#8B5E3C] font-bold pb-4 text-sm">:</span>
                <TimeBox v={m} label="Mins" />
                <span className="text-[#8B5E3C] font-bold pb-4 text-sm">:</span>
                <TimeBox v={s} label="Secs" />
              </div>
              <button onClick={() => addItem(deal, 1)}
                className="bg-[#8B5E3C] text-white text-[10px] font-bold px-4 py-2 hover:bg-[#7a5234] transition-colors whitespace-nowrap flex items-center gap-1 mx-auto"
                style={{ borderRadius: 2 }}>
                <ShoppingCart size={10} /> Shop the Deal
              </button>
            </div>
          </motion.div>

          {/* "What Our Customers Say" teaser */}
          <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="flex flex-col justify-center p-6 border border-[#E8D8C4]/60 bg-white"
            style={{ borderRadius: 0 }}>
            <p className="text-[#8B5E3C] text-[10px] font-bold uppercase tracking-[0.2em] mb-2">What Our Customers Say</p>
            <div className="flex items-start gap-3">
              <div className="text-[#D4AF37] text-4xl font-display leading-none mt-1">&ldquo;</div>
              <p className="text-[#555] text-[12px] leading-relaxed italic">
                LUXE has completely transformed my skincare routine. The quality is exceptional and my skin has never felt better!
              </p>
            </div>
            <div className="flex items-center gap-3 mt-4 pt-4 border-t border-[#E8D8C4]/50">
              <img src="https://i.pravatar.cc/40?img=47" alt="" className="w-9 h-9 object-cover rounded-full border border-[#E8D8C4]" />
              <div>
                <p className="text-[12px] font-bold text-[#1F1F1F]">Sophia L.</p>
                <div className="flex mt-0.5">
                  {[1,2,3,4,5].map(i => <span key={i} className="text-[#D4AF37] text-[11px]">★</span>)}
                </div>
              </div>
              <div className="ml-auto flex items-center gap-2">
                <button className="w-7 h-7 border border-[#E8D8C4] flex items-center justify-center text-[#555] hover:border-[#8B5E3C] text-xs">‹</button>
                <button className="w-7 h-7 border border-[#E8D8C4] flex items-center justify-center text-[#555] hover:border-[#8B5E3C] text-xs">›</button>
              </div>
            </div>
            <div className="flex gap-1 mt-3">
              {[1,2,3].map(i => <div key={i} className={`h-1.5 rounded-full ${i === 1 ? 'w-4 bg-[#8B5E3C]' : 'w-1.5 bg-[#E8D8C4]'}`} />)}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
