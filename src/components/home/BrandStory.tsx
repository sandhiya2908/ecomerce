'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Award, Globe, Users, Leaf } from 'lucide-react';

const STATS = [
  { value: '50K+', label: 'Happy Customers', icon: Users },
  { value: '1200+', label: 'Premium Brands', icon: Award },
  { value: '21+', label: 'Categories', icon: Globe },
  { value: '100%', label: 'Authentic', icon: Leaf },
];

export default function BrandStory() {
  return (
    <section className="py-20 bg-[#fafaf8] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Images collage */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden aspect-[3/4] img-zoom-container">
                  <img src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600" alt="Premium furniture" className="w-full h-full object-cover" />
                </div>
                <div className="rounded-2xl overflow-hidden aspect-square img-zoom-container">
                  <img src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600" alt="Beauty products" className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="rounded-2xl overflow-hidden aspect-square img-zoom-container">
                  <img src="https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=600" alt="Fashion" className="w-full h-full object-cover" />
                </div>
                <div className="rounded-2xl overflow-hidden aspect-[3/4] img-zoom-container">
                  <img src="https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600" alt="Watches" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -bottom-4 -right-4 bg-[#0f172a] text-white rounded-2xl px-5 py-4 shadow-xl"
            >
              <p className="font-display text-3xl font-bold text-[#10b981]">2019</p>
              <p className="text-xs text-white/70">Est. Year</p>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <p className="text-[#10b981] text-sm font-semibold uppercase tracking-widest mb-4">Our Story</p>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-[#0f172a] mb-6 leading-tight">
              Where Luxury<br />
              Meets <span className="font-editorial text-[#10b981]">Accessibility.</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-5">
              LUXE was founded on a simple belief: premium quality should be accessible to everyone. We partner with the world's finest brands to bring you curated collections that combine exceptional craftsmanship with honest pricing.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Every product on our platform is handpicked by our experts, verified for authenticity, and backed by our world-class customer service. From fashion to electronics, furniture to skincare — we are your destination for the extraordinary.
            </p>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {STATS.map(({ value, label, icon: Icon }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="bg-white rounded-2xl p-4 border border-gray-100"
                >
                  <div className="w-9 h-9 bg-[#10b981]/10 rounded-xl flex items-center justify-center mb-3">
                    <Icon size={18} className="text-[#10b981]" />
                  </div>
                  <p className="font-display text-2xl font-bold text-[#0f172a]">{value}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{label}</p>
                </motion.div>
              ))}
            </div>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 bg-[#0f172a] text-white px-7 py-4 rounded-2xl font-semibold text-sm hover:bg-[#10b981] transition-all duration-300 magnetic-btn"
            >
              Learn More About Us <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
