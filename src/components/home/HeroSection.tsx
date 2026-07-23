'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Star, Shield, Truck, RotateCcw, Headphones, ChevronLeft, ChevronRight } from 'lucide-react';

const SLIDES = [
  {
    id: 1,
    tag: 'New Collections',
    line1: 'Timeless Beauty,',
    line2: 'Perfected.',
    desc: 'Elevate your skincare routine with luxurious, porcelain-inspired products.',
    btn1: { label: 'Shop Collection →', href: '/collections' },
    btn2: { label: 'Explore More', href: '/shop' },
    img: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=900&q=80&fit=crop',
    cardImg: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=200&q=80',
    cardName: 'Porcelain Skin Gift Set',
    cardPrice: '$120.00',
    bg: '#F5EFE6',
  },
  {
    id: 2,
    tag: 'Tech Essentials',
    line1: 'Future-Ready',
    line2: 'Technology.',
    desc: 'Premium electronics and gadgets curated from the world\'s finest brands.',
    btn1: { label: 'Shop Electronics →', href: '/category/electronics' },
    btn2: { label: 'View Deals', href: '/deals' },
    img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&q=80&fit=crop',
    cardImg: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=200&q=80',
    cardName: 'Sony WH-1000XM5',
    cardPrice: '₹34,999',
    bg: '#EEF2F7',
  },
  {
    id: 3,
    tag: 'Home & Living',
    line1: 'Transform Your',
    line2: 'Space.',
    desc: 'Scandinavian-inspired furniture and decor for modern luxury living.',
    btn1: { label: 'Shop Furniture →', href: '/category/furniture' },
    btn2: { label: 'Home Decor', href: '/category/home-decor' },
    img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900&q=80&fit=crop',
    cardImg: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=200&q=80',
    cardName: 'Nordic Linen Sofa',
    cardPrice: '₹89,999',
    bg: '#F0EDE8',
  },
];

const BADGES = [
  { icon: Shield,     title: 'Premium Ingredients',  sub: 'Carefully Selected' },
  { icon: Truck,      title: 'Dermatologically Tested', sub: 'Safe for All Skin Types' },
  { icon: RotateCcw,  title: 'Cruelty Free',         sub: 'Ethical & Kind' },
  { icon: Headphones, title: 'Customer Support',      sub: '24/7 Available' },
];

export default function HeroSection() {
  const [idx, setIdx] = useState(0);
  const s = SLIDES[idx];

  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % SLIDES.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section>
      {/* ── HERO ── */}
      <div style={{ background: s.bg }} className="transition-colors duration-700 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-4 py-12 min-h-[490px]">

            {/* LEFT */}
            <AnimatePresence mode="wait">
              <motion.div key={s.id + '-l'}
                initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.4 }}
                className="order-2 lg:order-1 z-10">

                {/* tag */}
                <p className="text-[#8B5E3C] text-[11px] font-bold uppercase tracking-[0.25em] mb-4 flex items-center gap-2">
                  {s.tag} <span className="inline-block h-px w-8 bg-[#D4AF37]" />
                </p>

                {/* headline — matches reference exactly */}
                <h1 className="font-display leading-[1.08] mb-5 text-[#1F1F1F]"
                  style={{ fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 700 }}>
                  {s.line1}<br />
                  <span className="italic text-[#8B5E3C]">{s.line2}</span>
                </h1>

                <p className="text-[#555] text-[13px] leading-relaxed max-w-[340px] mb-7">{s.desc}</p>

                {/* CTAs — reference style: filled dark + outlined */}
                <div className="flex flex-wrap gap-3 mb-8">
                  <Link href={s.btn1.href}
                    className="inline-flex items-center bg-[#5C1B1B] hover:bg-[#7a2222] text-white text-[12px] font-bold px-5 py-2.5 transition-colors"
                    style={{ borderRadius: 2 }}>
                    {s.btn1.label}
                  </Link>
                  <Link href={s.btn2.href}
                    className="inline-flex items-center border border-[#1F1F1F]/30 text-[#1F1F1F] text-[12px] font-semibold px-5 py-2.5 hover:border-[#8B5E3C] hover:text-[#8B5E3C] transition-colors"
                    style={{ borderRadius: 2 }}>
                    {s.btn2.label}
                  </Link>
                </div>

                {/* 3 mini trust points */}
                <div className="flex flex-wrap gap-5">
                  {['Premium Ingredients', 'Dermatologically Tested', 'Cruelty Free'].map(b => (
                    <div key={b} className="flex items-center gap-1.5">
                      <div className="w-3.5 h-3.5 rounded-full bg-[#D4AF37]/20 flex items-center justify-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                      </div>
                      <span className="text-[11px] text-[#666]">{b}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* RIGHT — image + floating card */}
            <AnimatePresence mode="wait">
              <motion.div key={s.id + '-r'}
                initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.4 }}
                className="order-1 lg:order-2 relative flex justify-center">

                {/* Main image — tall portrait, no radius like reference */}
                <div className="relative overflow-hidden w-full max-w-[420px]"
                  style={{ aspectRatio: '4/4.5' }}>
                  <img src={s.img} alt="" className="w-full h-full object-cover object-top" />

                  {/* Exclusive label top right */}
                  <div className="absolute top-3 right-3 bg-[#2C4A3E] text-white text-[9px] font-bold px-2.5 py-1.5 uppercase tracking-wider">
                    Exclusive Gift Set
                  </div>
                </div>

                {/* Floating product card — bottom right, matching reference */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute bottom-6 right-2 lg:right-0 lg:translate-x-4 bg-white border border-[#E8D8C4] shadow-lg p-3 w-[160px]"
                  style={{ borderRadius: 4 }}>
                  <div className="flex items-start gap-2">
                    <img src={s.cardImg} alt="" className="w-10 h-10 object-cover shrink-0" style={{ borderRadius: 3 }} />
                    <div>
                      <p className="text-[10px] font-bold text-[#1F1F1F] leading-tight">{s.cardName}</p>
                      <div className="flex my-1">
                        {[1,2,3,4,5].map(i => <Star key={i} size={8} className="text-[#D4AF37] fill-current" />)}
                      </div>
                      <p className="text-[11px] font-bold text-[#8B5E3C]">{s.cardPrice}</p>
                    </div>
                  </div>
                  <button className="mt-2 w-full bg-[#2C4A3E] text-white text-[9px] font-bold py-1.5 tracking-wider hover:bg-[#3d6355] transition-colors"
                    style={{ borderRadius: 2 }}>
                    ADD TO CART
                  </button>
                </motion.div>

                {/* Prev / Next arrows */}
                <button onClick={() => setIdx(i => (i - 1 + SLIDES.length) % SLIDES.length)}
                  className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 w-8 h-8 bg-white border border-[#ddd] flex items-center justify-center hover:border-[#8B5E3C] hover:text-[#8B5E3C] transition-all shadow-sm text-[#555]"
                  style={{ borderRadius: 50 }}>
                  <ChevronLeft size={14} />
                </button>
                <button onClick={() => setIdx(i => (i + 1) % SLIDES.length)}
                  className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 w-8 h-8 bg-white border border-[#ddd] flex items-center justify-center hover:border-[#8B5E3C] hover:text-[#8B5E3C] transition-all shadow-sm text-[#555]"
                  style={{ borderRadius: 50 }}>
                  <ChevronRight size={14} />
                </button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* dots */}
        <div className="flex justify-center gap-2 pb-5">
          {SLIDES.map((_, i) => (
            <button key={i} onClick={() => setIdx(i)}
              className={`rounded-full transition-all duration-300 ${i === idx ? 'bg-[#8B5E3C] w-5 h-2' : 'bg-[#8B5E3C]/25 w-2 h-2'}`} />
          ))}
        </div>
      </div>

      {/* ── TRUST STRIP ── */}
      <div className="bg-white border-y border-[#E8D8C4]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#E8D8C4]/40">
            {BADGES.map(({ icon: Icon, title, sub }) => (
              <div key={title} className="flex items-center gap-3 px-4 py-2.5">
                <Icon size={17} className="text-[#8B5E3C] shrink-0" />
                <div>
                  <p className="text-[11px] font-bold text-[#1F1F1F]">{title}</p>
                  <p className="text-[10px] text-[#777]">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
