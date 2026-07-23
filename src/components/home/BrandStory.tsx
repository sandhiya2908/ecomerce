'use client';

import { motion } from 'framer-motion';
import { Shield, RefreshCw, Headphones, Award } from 'lucide-react';

const WHY_US = [
  { icon: Award,      title: 'Premium Quality',   desc: 'Every product is handpicked and verified for authenticity and quality.' },
  { icon: Shield,     title: 'Secure Payment',    desc: 'Shop with confidence. 256-bit SSL encryption on every transaction.' },
  { icon: RefreshCw,  title: 'Easy Returns',      desc: 'Not satisfied? Return within 30 days, no questions asked.' },
  { icon: Headphones, title: 'Customer Support',  desc: 'Our expert team is available 24/7 to assist you with anything.' },
];

export default function BrandStory() {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <h2 className="text-[18px] font-bold text-[#1F1F1F] uppercase tracking-wide mb-1">Why Choose Us</h2>
          <p className="text-[#777] text-[12px]">We combine premium quality with exceptional service.</p>
        </motion.div>

        {/* 4 cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {WHY_US.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.09 }}
              className="group text-center p-5 border border-[#E8D8C4]/60 hover:border-[#D4AF37]/60 hover:shadow-md transition-all duration-300 bg-[#FAF8F5] hover:bg-white"
              style={{ borderRadius: 6 }}
            >
              <div
                className="w-12 h-12 bg-[#F5EFE6] border border-[#E8D8C4] flex items-center justify-center mx-auto mb-3 group-hover:bg-[#8B5E3C] group-hover:border-[#8B5E3C] transition-all duration-300"
                style={{ borderRadius: 6 }}
              >
                <Icon size={20} className="text-[#8B5E3C] group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="font-bold text-[13px] text-[#1F1F1F] mb-1.5">{title}</h3>
              <p className="text-[#777] text-[11px] leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 grid grid-cols-2 lg:grid-cols-4 divide-x divide-[#D4AF37]/30 bg-gradient-to-r from-[#8B5E3C] to-[#D4AF37] overflow-hidden"
          style={{ borderRadius: 6 }}
        >
          {[
            { value: '50K+',  label: 'Happy Customers' },
            { value: '1200+', label: 'Premium Brands' },
            { value: '21+',   label: 'Categories' },
            { value: '99.5%', label: 'Satisfaction Rate' },
          ].map((stat) => (
            <div key={stat.label} className="text-center py-6 px-4">
              <p className="font-display text-[28px] font-bold text-white leading-none">{stat.value}</p>
              <p className="text-white/75 text-[11px] mt-1 font-medium">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
