'use client';
import { motion } from 'framer-motion';
import { Shield, RefreshCw, Headphones, Award } from 'lucide-react';

export default function BrandStory() {
  return (
    <section className="py-10 bg-white border-b border-[#E8D5BB]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div initial={{opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="text-center mb-7">
          <h2 className="text-[15px] font-bold text-[#1a1a1a] uppercase tracking-wide mb-1">Why Choose Us</h2>
          <p className="text-[#777] text-[11px]">Premium quality meets exceptional service</p>
        </motion.div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            {icon:Award,      t:'Premium Quality',  d:'Handpicked and verified for authenticity.'},
            {icon:Shield,     t:'Secure Payment',   d:'256-bit SSL on every transaction.'},
            {icon:RefreshCw,  t:'Easy Returns',     d:'Return within 30 days, no questions asked.'},
            {icon:Headphones, t:'24/7 Support',     d:'Expert team ready to assist you anytime.'},
          ].map(({icon:Icon,t,d},i)=>(
            <motion.div key={t} initial={{opacity:0,y:14}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*0.09}}
              className="group text-center p-5 border border-[#E8D5BB]/60 hover:border-[#C9A96E]/60 hover:shadow-sm bg-[#FBF5EE] hover:bg-white transition-all duration-300">
              <div className="w-11 h-11 bg-white border border-[#E8D5BB] flex items-center justify-center mx-auto mb-3 group-hover:bg-[#8B5E3C] group-hover:border-[#8B5E3C] transition-all duration-300">
                <Icon size={18} className="text-[#8B5E3C] group-hover:text-white transition-colors duration-300"/>
              </div>
              <h3 className="font-bold text-[12px] text-[#1a1a1a] mb-1">{t}</h3>
              <p className="text-[#777] text-[10px] leading-relaxed">{d}</p>
            </motion.div>
          ))}
        </div>
        {/* stats */}
        <motion.div initial={{opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true}}
          className="mt-8 grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/20 bg-gradient-to-r from-[#8B5E3C] to-[#C9A96E]">
          {[{v:'50K+',l:'Happy Customers'},{v:'1200+',l:'Premium Brands'},{v:'21+',l:'Categories'},{v:'99.5%',l:'Satisfaction Rate'}].map(s=>(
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
