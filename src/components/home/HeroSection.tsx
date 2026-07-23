'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Star, Shield, Truck, RotateCcw, Headphones, ChevronLeft, ChevronRight, ShoppingCart } from 'lucide-react';

const SLIDES = [
  {
    id: 1,
    tag: 'New Collections',
    title: 'Timeless Beauty,',
    titleAccent: 'Perfected.',
    description: 'Elevate your skincare routine with luxurious, porcelain-inspired products.',
    ctaPrimary: { label: 'Shop Collection', href: '/collections' },
    ctaSecondary: { label: 'Explore More', href: '/shop' },
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=900&auto=format&fit=crop&q=80',
    floatImg: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=200&auto=format',
    floatName: 'Porcelain Skin Gift Set',
    floatPrice: '$120.00',
    bg: 'bg-[#F5EFE6]',
  },
  {
    id: 2,
    tag: 'Tech Essentials',
    title: 'Future-Ready',
    titleAccent: 'Technology.',
    description: 'Premium electronics and gadgets curated from the world\'s finest brands.',
    ctaPrimary: { label: 'Shop Electronics', href: '/category/electronics' },
    ctaSecondary: { label: 'View Deals', href: '/deals' },
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&auto=format&fit=crop&q=80',
    floatImg: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=200&auto=format',
    floatName: 'Sony WH-1000XM5',
    floatPrice: '₹34,999',
    bg: 'bg-[#EEF2F7]',
  },
  {
    id: 3,
    tag: 'Home & Living',
    title: 'Transform Your',
    titleAccent: 'Space.',
    description: 'Scandinavian-inspired furniture and decor for modern luxury living.',
    ctaPrimary: { label: 'Shop Furniture', href: '/category/furniture' },
    ctaSecondary: { label: 'Home Decor', href: '/category/home-decor' },
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900&auto=format&fit=crop&q=80',
    floatImg: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=200&auto=format',
    floatName: 'Nordic Linen Sofa',
    floatPrice: '₹89,999',
    bg: 'bg-[#F0EDE8]',
  },
];

const TRUST_BADGES = [
  { icon: Shield,     label: 'Premium Ingredients', sub: 'Carefully Selected' },
  { icon: Truck,      label: 'Fast Delivery',        sub: 'Orders above ₹999' },
  { icon: RotateCcw,  label: 'Easy Returns',         sub: '30-day policy' },
  { icon: Headphones, label: 'Customer Support',     sub: '24/7 Available' },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const slide = SLIDES[current];

  useEffect(() => {
    const t = setInterval(() => setCurrent(c => (c + 1) % SLIDES.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section>
      {/* ── Hero Banner ── */}
      <div className={`relative overflow-hidden transition-colors duration-700 ${slide.bg}`}>
        {/* subtle dot pattern */}
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(#8B5E3C 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center min-h-[480px] lg:min-h-[520px] py-10 lg:py-14">

            {/* ── Left Content ── */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`c-${slide.id}`}
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.45 }}
                className="z-10 order-2 lg:order-1"
              >
                {/* Tag line */}
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-[#8B5E3C] text-[11px] font-bold uppercase tracking-[0.22em]">{slide.tag}</span>
                  <div className="h-px w-8 bg-[#D4AF37]" />
                </div>

                {/* Headline */}
                <h1 className="font-display text-4xl sm:text-[48px] lg:text-[54px] font-bold leading-[1.1] text-[#1F1F1F] mb-4">
                  {slide.title}
                  <br />
                  <span className="italic text-[#8B5E3C]">{slide.titleAccent}</span>
                </h1>

                <p className="text-[#555] text-[14px] leading-relaxed max-w-sm mb-7">
                  {slide.description}
                </p>

                {/* CTAs */}
                <div className="flex flex-wrap gap-3 mb-8">
                  <Link href={slide.ctaPrimary.href}
                    className="inline-flex items-center gap-2 bg-[#8B5E3C] text-white px-6 py-2.5 rounded text-sm font-bold hover:bg-[#7a5234] transition-colors group shadow-sm">
                    {slide.ctaPrimary.label}
                    <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                  <Link href={slide.ctaSecondary.href}
                    className="inline-flex items-center gap-2 border border-[#1F1F1F]/25 text-[#1F1F1F] px-6 py-2.5 rounded text-sm font-semibold hover:border-[#8B5E3C] hover:text-[#8B5E3C] transition-colors">
                    {slide.ctaSecondary.label}
                  </Link>
                </div>

                {/* Mini trust badges */}
                <div className="flex flex-wrap gap-5">
                  {['Premium Ingredients', 'Dermatologically Tested', 'Cruelty Free'].map(b => (
                    <div key={b} className="flex items-center gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-[#D4AF37]/30 flex items-center justify-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                      </div>
                      <span className="text-[11px] text-[#666] font-medium">{b}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* ── Right Image ── */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`img-${slide.id}`}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.45 }}
                className="relative order-1 lg:order-2 flex justify-center"
              >
                <div className="relative w-full max-w-[420px]">
                  {/* Main image — NO rounded corners to match reference */}
                  <div className="overflow-hidden aspect-[4/4.2] shadow-xl">
                    <img src={slide.image} alt="Hero" className="w-full h-full object-cover" />
                  </div>

                  {/* Floating product card */}
                  <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute bottom-5 right-0 translate-x-3 bg-white shadow-lg p-3 min-w-[170px] border border-[#E8D8C4]"
                    style={{ borderRadius: 6 }}
                  >
                    <div className="flex items-start gap-2.5">
                      <div className="w-11 h-11 overflow-hidden bg-[#FAF8F5] shrink-0" style={{ borderRadius: 4 }}>
                        <img src={slide.floatImg} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="text-[11px] font-bold text-[#1F1F1F] leading-tight mb-0.5">{slide.floatName}</p>
                        <div className="flex mb-1">
                          {[1,2,3,4,5].map(s => <Star key={s} size={8} className="text-[#D4AF37] fill-current" />)}
                        </div>
                        <p className="text-[11px] font-bold text-[#8B5E3C]">{slide.floatPrice}</p>
                      </div>
                    </div>
                    <button className="mt-2 w-full bg-[#1F1F1F] text-white text-[10px] font-bold py-1.5 hover:bg-[#8B5E3C] transition-colors" style={{ borderRadius: 3 }}>
                      ADD TO CART
                    </button>
                  </motion.div>

                  {/* Exclusive badge */}
                  <div className="absolute top-3 right-0 translate-x-2 bg-[#2C4A3E] text-white text-[10px] font-bold px-3 py-1.5 tracking-wide uppercase shadow-md">
                    Exclusive Gift Set
                  </div>

                  {/* Slide nav arrows */}
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 flex flex-col gap-2">
                    <button onClick={() => setCurrent(c => (c - 1 + SLIDES.length) % SLIDES.length)}
                      className="w-8 h-8 bg-white border border-[#E8D8C4] flex items-center justify-center text-[#555] hover:border-[#8B5E3C] hover:text-[#8B5E3C] transition-all shadow-sm"
                      style={{ borderRadius: 4 }}>
                      <ChevronLeft size={14} />
                    </button>
                    <button onClick={() => setCurrent(c => (c + 1) % SLIDES.length)}
                      className="w-8 h-8 bg-white border border-[#E8D8C4] flex items-center justify-center text-[#555] hover:border-[#8B5E3C] hover:text-[#8B5E3C] transition-all shadow-sm"
                      style={{ borderRadius: 4 }}>
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Slide dots */}
        <div className="flex justify-center gap-2 pb-5">
          {SLIDES.map((_, i) => (
            <button key={i} onClick={() => setCurrent(i)}
              className={`rounded-full transition-all duration-300 ${i === current ? 'bg-[#8B5E3C] w-5 h-1.5' : 'bg-[#8B5E3C]/25 w-1.5 h-1.5'}`} />
          ))}
        </div>
      </div>

      {/* ── Trust Badges Strip ── */}
      <div className="bg-white border-y border-[#E8D8C4]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-0 divide-y lg:divide-y-0 lg:divide-x divide-[#E8D8C4]/40">
            {TRUST_BADGES.map(({ icon: Icon, label, sub }, i) => (
              <motion.div key={label} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                className="flex items-center gap-3 px-4 py-3">
                <Icon size={18} className="text-[#8B5E3C] shrink-0" />
                <div>
                  <p className="text-[12px] font-bold text-[#1F1F1F]">{label}</p>
                  <p className="text-[10px] text-[#777]">{sub}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
