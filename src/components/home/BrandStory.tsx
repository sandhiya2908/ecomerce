'use client';

import { motion } from 'framer-motion';
import { Shield, RefreshCw, Headphones, Award } from 'lucide-react';

const WHY_US = [
  {
    icon: Award,
    title: 'Premium Quality',
    desc: 'Every product is handpicked and verified for authenticity and quality.',
  },
  {
    icon: Shield,
    title: 'Secure Payment',
    desc: 'Shop with confidence. 256-bit SSL encryption on every transaction.',
  },
  {
    icon: RefreshCw,
    title: 'Easy Returns',
    desc: 'Not satisfied? Return within 30 days, no questions asked.',
  },
  {
    icon: Headphones,
    title: 'Customer Support',
    desc: 'Our expert team is available 24/7 to assist you with anything.',
  },
];

export default function BrandStory() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-[#8B5E3C] text-[11px] font-bold uppercase tracking-[0.2em] mb-2">Our Promise</p>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-[#1F1F1F]">Why Choose Us</h2>
          <p className="text-[#777] text-sm mt-3 max-w-md mx-auto">
            We combine premium quality with exceptional service to deliver a shopping experience you&apos;ll love.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_US.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group text-center p-6 rounded-2xl border border-[#E8D8C4]/60 hover:border-[#D4AF37]/50 hover:shadow-lg hover:shadow-[#8B5E3C]/5 transition-all duration-300 bg-[#FAF8F5] hover:bg-white"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-[#F5EFE6] to-[#E8D8C4] rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:from-[#8B5E3C] group-hover:to-[#D4AF37] transition-all duration-300">
                <Icon size={22} className="text-[#8B5E3C] group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="font-bold text-[#1F1F1F] text-sm mb-2">{title}</h3>
              <p className="text-[#777] text-xs leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-0 divide-x divide-[#E8D8C4]/60 bg-gradient-to-r from-[#8B5E3C] to-[#D4AF37] rounded-2xl overflow-hidden"
        >
          {[
            { value: '50K+', label: 'Happy Customers' },
            { value: '1200+', label: 'Premium Brands' },
            { value: '21+', label: 'Categories' },
            { value: '99.5%', label: 'Satisfaction Rate' },
          ].map((stat, i) => (
            <div key={stat.label} className="text-center py-7 px-4">
              <p className="font-display text-3xl font-bold text-white">{stat.value}</p>
              <p className="text-white/75 text-xs mt-1 font-medium">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
