'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Star, Shield, Truck, RotateCcw } from 'lucide-react';

const SLIDES = [
  {
    id: 1,
    eyebrow: 'New Collection · 2025',
    title: 'Luxury\nRedefined',
    titleItalic: 'for You.',
    description: 'Discover premium products curated from the world\'s finest brands. Uncompromising quality, timeless design.',
    ctaPrimary: { label: 'Explore Collection', href: '/collections' },
    ctaSecondary: { label: 'View Deals', href: '/deals' },
    image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1200&auto=format',
    accent: '#10b981',
    bgGradient: 'from-[#f8f4ef] to-[#ede8e0]',
    stats: [{ value: '50K+', label: 'Happy Customers' }, { value: '1200+', label: 'Premium Brands' }, { value: '4.9★', label: 'Average Rating' }],
  },
  {
    id: 2,
    eyebrow: 'Tech Collection',
    title: 'Future-Ready\nTechnology',
    titleItalic: 'Awaits.',
    description: 'The latest in electronics, smartphones, and laptops. Premium tech, premium experience.',
    ctaPrimary: { label: 'Shop Electronics', href: '/category/electronics' },
    ctaSecondary: { label: 'View Laptops', href: '/category/laptops' },
    image: 'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=1200&auto=format',
    accent: '#10b981',
    bgGradient: 'from-[#eef2f7] to-[#e3eaf5]',
    stats: [{ value: '245+', label: 'Electronics' }, { value: '98+', label: 'Laptops' }, { value: '189+', label: 'Mobiles' }],
  },
  {
    id: 3,
    eyebrow: 'Home & Living',
    title: 'Transform\nYour Space',
    titleItalic: 'Beautifully.',
    description: 'Premium furniture and home decor that tells your story. Scandinavian craftsmanship meets modern design.',
    ctaPrimary: { label: 'Shop Furniture', href: '/category/furniture' },
    ctaSecondary: { label: 'Home Decor', href: '/category/home-decor' },
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&auto=format',
    accent: '#10b981',
    bgGradient: 'from-[#f0f0ec] to-[#e8e6df]',
    stats: [{ value: '87+', label: 'Furniture Items' }, { value: '203+', label: 'Decor Pieces' }, { value: '12+', label: 'Top Brands' }],
  },
];

const TRUST_BADGES = [
  { icon: Shield, label: '100% Authentic', sub: 'Verified Products' },
  { icon: Truck, label: 'Free Shipping', sub: 'Orders above ₹999' },
  { icon: RotateCcw, label: 'Easy Returns', sub: '30-day policy' },
  { icon: Star, label: '4.9 Rating', sub: '50K+ Reviews' },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const slide = SLIDES[current];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((c) => (c + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          className={`min-h-[85vh] lg:min-h-[90vh] bg-gradient-to-br ${slide.bgGradient} relative`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[85vh] lg:min-h-[90vh] py-16">
              {/* Content */}
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="z-10"
              >
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="inline-flex items-center gap-2 bg-[#10b981]/10 text-[#10b981] text-xs font-semibold px-4 py-2 rounded-full mb-6 border border-[#10b981]/20"
                >
                  <span className="w-1.5 h-1.5 bg-[#10b981] rounded-full animate-pulse" />
                  {slide.eyebrow}
                </motion.div>

                <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-[#0f172a] leading-tight mb-6">
                  {slide.title.split('\n').map((line, i) => (
                    <span key={i} className="block">{line}</span>
                  ))}
                  <span className="font-editorial text-[#10b981]">{slide.titleItalic}</span>
                </h1>

                <p className="text-gray-600 text-lg leading-relaxed max-w-md mb-8">
                  {slide.description}
                </p>

                <div className="flex flex-wrap gap-4 mb-12">
                  <Link
                    href={slide.ctaPrimary.href}
                    className="inline-flex items-center gap-2 bg-[#0f172a] text-white px-7 py-4 rounded-2xl font-semibold text-sm hover:bg-[#10b981] transition-all duration-300 magnetic-btn shadow-lg shadow-[#0f172a]/20"
                  >
                    {slide.ctaPrimary.label} <ArrowRight size={16} />
                  </Link>
                  <Link
                    href={slide.ctaSecondary.href}
                    className="inline-flex items-center gap-2 border-2 border-[#0f172a] text-[#0f172a] px-7 py-4 rounded-2xl font-semibold text-sm hover:bg-[#0f172a] hover:text-white transition-all duration-300 magnetic-btn"
                  >
                    {slide.ctaSecondary.label}
                  </Link>
                </div>

                {/* Stats */}
                <div className="flex gap-8">
                  {slide.stats.map((stat) => (
                    <div key={stat.label}>
                      <p className="font-display text-2xl font-bold text-[#0f172a]">{stat.value}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, x: 40 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="relative hidden lg:block"
              >
                <div className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-2xl">
                  <img
                    src={slide.image}
                    alt="Hero"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />

                  {/* Floating product card */}
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-xl max-w-[180px]"
                  >
                    <div className="flex items-center gap-1 mb-1">
                      {[1,2,3,4,5].map(i => <Star key={i} size={10} className="text-amber-400 fill-current" />)}
                    </div>
                    <p className="text-xs font-semibold text-gray-900">Premium Quality</p>
                    <p className="text-xs text-gray-500">4.9 · 50K+ reviews</p>
                  </motion.div>

                  {/* Sale badge */}
                  <motion.div
                    animate={{ rotate: [0, 5, 0, -5, 0] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="absolute top-6 right-6 bg-red-500 text-white w-16 h-16 rounded-full flex flex-col items-center justify-center shadow-lg"
                  >
                    <span className="text-[10px] font-bold">UP TO</span>
                    <span className="text-xl font-black leading-none">40%</span>
                    <span className="text-[10px] font-bold">OFF</span>
                  </motion.div>
                </div>

                {/* Background decoration */}
                <div className="absolute -inset-4 bg-gradient-to-br from-[#10b981]/10 to-transparent rounded-3xl -z-10" />
              </motion.div>
            </div>
          </div>

          {/* Slide indicators */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${i === current ? 'bg-[#0f172a] w-8' : 'bg-[#0f172a]/30 w-3'}`}
              />
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Trust Badges */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {TRUST_BADGES.map(({ icon: Icon, label, sub }) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-3"
              >
                <div className="w-10 h-10 bg-[#0f172a]/5 rounded-xl flex items-center justify-center shrink-0">
                  <Icon size={18} className="text-[#0f172a]" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">{label}</p>
                  <p className="text-xs text-gray-500">{sub}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
