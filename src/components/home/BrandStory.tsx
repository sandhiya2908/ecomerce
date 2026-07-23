'use client';

import { motion } from 'framer-motion';
import { Shield, RefreshCw, Headphones, Award } from 'lucide-react';

const CARDS = [
  { icon: Award,      title: 'Premium Quality',   desc: 'Handpicked and verified for authenticity and quality.' },
  { icon: Shield,     title: 'Secure Payment',    desc: '256-bit SSL encryption on every transaction.' },
  { icon: RefreshCw,  title: 'Easy Returns',      desc: 'Return within 30 days, no questions asked.' },
  { icon: Headphones, title: 'Customer Support',  desc: 'Expert team available 24/7 to assist you.' },
];

export default function BrandStory() {
  return (
    <section className="py-10 bg-white border-t border-[#E8D8C4]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-7">
          <h2 className="text-[15px] font-bold text-[#1F1F1F] uppercase tracking-wide mb-1">Why Choose Us</h2>
          <p className="text-[#777] text-[11px]">Premium quality meets exceptional service.</p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {CARDS.map(({ icon: Icon, title, desc }, i) => (
            <motion.div key={title}
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.09 }}
              className="group text-center p-5 border border-[#E8D8C4]/60 hover:border-[#D4AF37]/60 hover:shadow-sm transition-all duration-300 bg-[#FAF8F5] hover:bg-white"
              style={{ borderRadius: 0 }}>
              <div className="w-11 h-11 bg-white border border-[#E8D8C4] flex items-center justify-center mx-auto mb-3 group-hover:bg-[#8B5E3C] group-hover:border-[#8B5E3C] transition-all duration-300">
                <Icon size={18} className="text-[#8B5E3C] group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="font-bold text-[12px] text-[#1F1F1F] mb-1">{title}</h3>
              <p className="text-[#777] text-[10px] leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Stats bar */}
        <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="mt-8 grid grid-cols-2 lg:grid-cols-4 divide-x divide-[#D4AF37]/20 bg-gradient-to-r from-[#8B5E3C] to-[#D4AF37]">
          {[
            { v: '50K+',  l: 'Happy Customers' },
            { v: '1200+', l: 'Premium Brands' },
            { v: '21+',   l: 'Categories' },
            { v: '99.5%', l: 'Satisfaction Rate' },
          ].map(s => (
            <div key={s.l} className="text-center py-5 px-4">
              <p className="font-display text-[26px] font-bold text-white leading-none">{s.v}</p>
              <p className="text-white/75 text-[10px] mt-1 font-medium">{s.l}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
