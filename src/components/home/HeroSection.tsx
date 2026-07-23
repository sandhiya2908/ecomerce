'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Star, Shield, Truck, RotateCcw, Headphones, ChevronLeft, ChevronRight } from 'lucide-react';

const SLIDES = [
  {
    id: 1,
    tag: 'New Collections',
    title: 'Timeless Beauty,',
    titleAccent: 'Perfected.',
    description: 'Elevate your lifestyle with luxurious, porcelain-inspired products crafted for daily elegance.',
    ctaPrimary: { label: 'Shop Collection', href: '/collections' },
    ctaSecondary: { label: 'Explore More', href: '/shop' },
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=900&auto=format&fit=crop',
    floatImg: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=200&auto=format',
    floatName: 'Glow Serum Set',
    floatPrice: '₹2,499',
    bg: 'bg-[#F5EFE6]',
    accent: '#8B5E3C',
  },
  {
    id: 2,
    tag: 'Tech Essentials',
    title: 'Future-Ready',
    titleAccent: 'Technology.',
    description: 'Premium electronics and gadgets curated from the world\'s finest brands for modern living.',
    ctaPrimary: { label: 'Shop Electronics', href: '/category/electronics' },
    ctaSecondary: { label: 'View Deals', href: '/deals' },
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&auto=format&fit=crop',
    floatImg: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=200&auto=format',
    floatName: 'Sony XM5',
    floatPrice: '₹34,999',
    bg: 'bg-[#EEF2F7]',
    accent: '#8B5E3C',
  },
  {
    id: 3,
    tag: 'Home & Living',
    title: 'Transform Your',
    titleAccent: 'Space.',
    description: 'Scandinavian-inspired furniture and decor. Timeless pieces that define modern luxury living.',
    ctaPrimary: { label: 'Shop Furniture', href: '/category/furniture' },
    ctaSecondary: { label: 'Home Decor', href: '/category/home-decor' },
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900&auto=format&fit=crop',
    floatImg: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=200&auto=format',
    floatName: 'Nordic Sofa',
    floatPrice: '₹89,999',
    bg: 'bg-[#F0EDE8]',
    accent: '#8B5E3C',
  },
];

const TRUST_BADGES = [
  { icon: Shield, label: 'Premium Quality', sub: 'Carefully Selected' },
  { icon: Truck, label: 'Fast Delivery', sub: 'Orders above ₹999' },
  { icon: RotateCcw, label: 'Easy Returns', sub: '30-day policy' },
  { icon: Headphones, label: 'Customer Support', sub: '24/7 Available' },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const slide = SLIDES[current];

  useEffect(() => {
    const t = setInterval(() => setCurrent(c => (c + 1) % SLIDES.length), 5000);
    return () => clearInterval(t);
  }, []);

  const prev = () => setCurrent(c => (c - 1 + SLIDES.length) % SLIDES.length);
  const next = () => setCurrent(c => (c + 1) % SLIDES.length);

  return (
    <section>
      {/* Hero */}
      <div className={`relative overflow-hidden ${slide.bg} transition-colors duration-700`}>
        {/* Subtle floral decoration */}
        <div className="absolute inset-0 opacity-5 pointer-events-none"
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%238B5E3C' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center min-h-[520px] lg:min-h-[560px] py-12 lg:py-16">

            {/* Left content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`content-${slide.id}`}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="z-10 order-2 lg:order-1"
              >
                {/* Tag */}
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="inline-flex items-center gap-2 mb-5"
                >
                  <span className="text-[#8B5E3C] text-xs font-bold uppercase tracking-[0.2em]">
                    {slide.tag}
                  </span>
                  <span className="flex-1 h-px w-10 bg-[#D4AF37]" />
                </motion.div>

                {/* Headline */}
                <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold leading-tight text-[#1F1F1F] mb-4">
                  {slide.title}
                  <br />
                  <span className="text-[#8B5E3C] font-display italic">{slide.titleAccent}</span>
                </h1>

                <p className="text-[#555] text-base leading-relaxed max-w-sm mb-8">
                  {slide.description}
                </p>

                {/* CTAs */}
                <div className="flex flex-wrap gap-3 mb-10">
                  <Link
                    href={slide.ctaPrimary.href}
                    className="inline-flex items-center gap-2 bg-[#8B5E3C] text-white px-6 py-3.5 rounded-full font-semibold text-sm hover:bg-[#7a5234] hover:shadow-lg hover:shadow-[#8B5E3C]/20 transition-all duration-300 group"
                  >
                    {slide.ctaPrimary.label}
                    <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link
                    href={slide.ctaSecondary.href}
                    className="inline-flex items-center gap-2 border-2 border-[#1F1F1F]/20 text-[#1F1F1F] px-6 py-3.5 rounded-full font-semibold text-sm hover:border-[#8B5E3C] hover:text-[#8B5E3C] transition-all duration-300"
                  >
                    {slide.ctaSecondary.label}
                  </Link>
                </div>

                {/* Trust mini-badges */}
                <div className="flex flex-wrap gap-4">
                  {[
                    { text: 'Premium Ingredients' },
                    { text: 'Dermatologically Tested' },
                    { text: 'Cruelty Free' },
                  ].map(b => (
                    <div key={b.text} className="flex items-center gap-1.5">
                      <div className="w-4 h-4 rounded-full bg-[#D4AF37]/20 flex items-center justify-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                      </div>
                      <span className="text-[11px] font-medium text-[#777]">{b.text}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Right image */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`image-${slide.id}`}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5 }}
                className="relative order-1 lg:order-2 flex items-center justify-center"
              >
                {/* Main image */}
                <div className="relative w-full max-w-md mx-auto">
                  <div className="rounded-[28px] overflow-hidden aspect-[4/4.5] shadow-2xl shadow-[#8B5E3C]/15">
                    <img
                      src={slide.image}
                      alt="Hero"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Floating product card */}
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute bottom-6 right-0 translate-x-4 bg-white rounded-2xl shadow-xl p-3.5 min-w-[160px] border border-[#E8D8C4]"
                  >
                    <div className="flex items-start gap-2.5">
                      <div className="w-11 h-11 rounded-xl overflow-hidden bg-[#FAF8F5] shrink-0">
                        <img src={slide.floatImg} alt={slide.floatName} className="w-full h-full object-cover" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold text-[#1F1F1F] line-clamp-1">{slide.floatName}</p>
                        <div className="flex my-0.5">
                          {[1,2,3,4,5].map(s => <Star key={s} size={9} className="text-[#D4AF37] fill-current" />)}
                        </div>
                        <p className="text-[11px] font-bold text-[#8B5E3C]">{slide.floatPrice}</p>
                      </div>
                    </div>
                    <button className="mt-2.5 w-full bg-[#1F1F1F] text-white text-[10px] font-bold py-1.5 rounded-lg hover:bg-[#8B5E3C] transition-colors">
                      ADD TO CART
                    </button>
                  </motion.div>

                  {/* Exclusive badge */}
                  <div className="absolute top-4 right-0 translate-x-3 bg-[#8B5E3C] text-white text-[10px] font-bold px-3 py-1.5 rounded-full shadow-lg tracking-wide uppercase">
                    Exclusive Gift Set
                  </div>
                </div>

                {/* Slider arrows */}
                <div className="absolute left-0 bottom-1/2 translate-y-1/2 -translate-x-3 flex flex-col gap-2">
                  <button onClick={prev} className="w-9 h-9 rounded-full bg-white shadow-md border border-[#E8D8C4] flex items-center justify-center text-[#555] hover:text-[#8B5E3C] hover:border-[#D4AF37] transition-all">
                    <ChevronLeft size={16} />
                  </button>
                  <button onClick={next} className="w-9 h-9 rounded-full bg-white shadow-md border border-[#E8D8C4] flex items-center justify-center text-[#555] hover:text-[#8B5E3C] hover:border-[#D4AF37] transition-all">
                    <ChevronRight size={16} />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Slide dots */}
        <div className="flex justify-center gap-2 pb-6">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`rounded-full transition-all duration-300 ${i === current ? 'bg-[#8B5E3C] w-6 h-2' : 'bg-[#8B5E3C]/25 w-2 h-2'}`}
            />
          ))}
        </div>
      </div>

      {/* Trust badges strip */}
      <div className="bg-white border-y border-[#E8D8C4]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 divide-y lg:divide-y-0 lg:divide-x divide-[#E8D8C4]/40">
            {TRUST_BADGES.map(({ icon: Icon, label, sub }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="flex items-center gap-3 px-4 py-2 lg:py-0"
              >
                <div className="w-10 h-10 rounded-full bg-[#FAF8F5] border border-[#E8D8C4] flex items-center justify-center shrink-0">
                  <Icon size={17} className="text-[#8B5E3C]" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#1F1F1F]">{label}</p>
                  <p className="text-[11px] text-[#777] mt-0.5">{sub}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
