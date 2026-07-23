'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, CheckCircle2 } from 'lucide-react';

const REVIEWS = [
  { id: '1', name: 'Sophia L.', avatar: 'https://i.pravatar.cc/60?img=47', rating: 5, comment: 'LUXE has completely transformed my skincare routine. The quality is exceptional and my skin has never felt better!', date: 'Dec 2024', verified: true },
  { id: '2', name: 'Arjun M.',  avatar: 'https://i.pravatar.cc/60?img=52', rating: 5, comment: 'Bought Sony headphones — genuine product, amazing quality. Delivery was super fast. Will definitely order again!', date: 'Jan 2025', verified: true },
  { id: '3', name: 'Priya S.',  avatar: 'https://i.pravatar.cc/60?img=44', rating: 5, comment: 'The Nordic Sofa is a showstopper. Solid oak legs, premium linen fabric. My living room looks like a magazine page!', date: 'Nov 2024', verified: true },
  { id: '4', name: 'Rahul V.',  avatar: 'https://i.pravatar.cc/60?img=68', rating: 5, comment: 'From browsing to delivery, LUXE provides a truly premium experience. iPhone 16 arrived sealed, original, perfect condition.', date: 'Feb 2025', verified: true },
  { id: '5', name: 'Ananya K.', avatar: 'https://i.pravatar.cc/60?img=39', rating: 5, comment: 'The automatic dress watch is breathtaking. Swiss quality at a fair price. Exceeded all my expectations!', date: 'Jan 2025', verified: true },
];

export default function CustomerReviews() {
  const [cur, setCur] = useState(0);
  const r = REVIEWS[cur];

  return (
    <section className="py-10 bg-[#FAF8F5] border-t border-[#E8D8C4]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-7">
          <h2 className="text-[15px] font-bold text-[#1F1F1F] uppercase tracking-wide mb-1">What Our Customers Say</h2>
          <div className="flex items-center justify-center gap-1.5">
            {[1,2,3,4,5].map(i => <Star key={i} size={13} className="text-[#D4AF37] fill-current" />)}
            <span className="text-[11px] text-[#777] ml-1">5.0 · 50,000+ reviews</span>
          </div>
        </motion.div>

        {/* 3 cards like reference */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-5">
          <AnimatePresence mode="wait">
            <motion.div key={cur} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }} className="contents">
              {[0,1,2].map(offset => {
                const rev = REVIEWS[(cur + offset) % REVIEWS.length];
                return (
                  <div key={rev.id}
                    className={`bg-white border p-5 transition-all ${offset === 1 ? 'border-[#D4AF37]/60 shadow-md' : 'border-[#E8D8C4]/60'}`}
                    style={{ borderRadius: 0 }}>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex">
                        {[1,2,3,4,5].map(s => (
                          <Star key={s} size={11} className={s <= rev.rating ? 'text-[#D4AF37] fill-current' : 'text-[#ddd] fill-current'} />
                        ))}
                      </div>
                      <span className="text-[#D4AF37] text-[22px] font-display leading-none">&ldquo;</span>
                    </div>
                    <p className="text-[#555] text-[11px] leading-relaxed line-clamp-3 mb-4">{rev.comment}</p>
                    <div className="flex items-center gap-2.5 pt-3 border-t border-[#F5EFE6]">
                      <img src={rev.avatar} alt={rev.name} className="w-8 h-8 object-cover rounded-full border border-[#E8D8C4]" />
                      <div>
                        <div className="flex items-center gap-1">
                          <p className="font-bold text-[11px] text-[#1F1F1F]">{rev.name}</p>
                          {rev.verified && <CheckCircle2 size={10} className="text-[#8B5E3C]" />}
                        </div>
                        <p className="text-[10px] text-[#777]">{rev.date}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* dots */}
        <div className="flex justify-center items-center gap-2">
          {REVIEWS.map((_, i) => (
            <button key={i} onClick={() => setCur(i)}
              className={`rounded-full transition-all duration-300 ${i === cur ? 'bg-[#8B5E3C] w-4 h-1.5' : 'bg-[#E8D8C4] w-1.5 h-1.5'}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
