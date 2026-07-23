'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';

const REVIEWS = [
  { id: '1', name: 'Sophia L.', avatar: 'https://i.pravatar.cc/60?img=47', rating: 5, comment: 'LUXE has completely transformed my skincare routine. The quality is exceptional and my skin has never felt better! Fast delivery and beautiful packaging.', product: 'Vitamin C Serum', date: 'Dec 2024', verified: true },
  { id: '2', name: 'Arjun M.', avatar: 'https://i.pravatar.cc/60?img=52', rating: 5, comment: 'Bought Sony headphones — genuine product, amazing quality. Delivery was super fast. Customer support resolved my query within minutes. Will definitely order again!', product: 'Sony WH-1000XM5', date: 'Jan 2025', verified: true },
  { id: '3', name: 'Priya S.', avatar: 'https://i.pravatar.cc/60?img=44', rating: 5, comment: 'The Nordic Sofa is a showstopper. Solid oak legs, premium linen fabric. My living room looks like a magazine page now. Worth every rupee!', product: 'Nordic 3-Seater Sofa', date: 'Nov 2024', verified: true },
  { id: '4', name: 'Rahul V.', avatar: 'https://i.pravatar.cc/60?img=68', rating: 5, comment: 'From browsing to delivery, LUXE provides a truly premium experience. iPhone 16 arrived sealed, original, and in perfect condition. Checkout was incredibly smooth.', product: 'iPhone 16 Pro Max', date: 'Feb 2025', verified: true },
  { id: '5', name: 'Ananya K.', avatar: 'https://i.pravatar.cc/60?img=39', rating: 5, comment: 'The automatic dress watch is breathtaking. Swiss quality at a fair price. The leather strap is buttery soft. Exceeded all my expectations. Highly recommended!', product: 'Grand Complication Watch', date: 'Jan 2025', verified: true },
];

export default function CustomerReviews() {
  const [current, setCurrent] = useState(0);
  const review = REVIEWS[current];

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left — heading + rating */}
          <motion.div initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <p className="text-[#8B5E3C] text-[11px] font-bold uppercase tracking-[0.2em] mb-2">Testimonials</p>
            <h2 className="font-display text-[28px] lg:text-[34px] font-bold text-[#1F1F1F] mb-4">What Our Customers Say</h2>
            <div className="flex items-center gap-2 mb-6">
              {[1,2,3,4,5].map(s => <Star key={s} size={16} className="text-[#D4AF37] fill-current" />)}
              <span className="text-sm font-bold text-[#1F1F1F]">5.0</span>
              <span className="text-[#777] text-xs">· 50,000+ reviews</span>
            </div>

            {/* quote block */}
            <div className="relative border-l-4 border-[#D4AF37] pl-5">
              <p className="text-[13px] text-[#555] leading-relaxed italic mb-4">
                &ldquo;{review.comment}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <img src={review.avatar} alt={review.name} className="w-10 h-10 object-cover border-2 border-[#E8D8C4]" style={{ borderRadius: 4 }} />
                <div>
                  <div className="flex items-center gap-1">
                    <p className="font-bold text-[13px] text-[#1F1F1F]">{review.name}</p>
                    {review.verified && <CheckCircle2 size={12} className="text-[#8B5E3C]" />}
                  </div>
                  <p className="text-[11px] text-[#777]">{review.product} · {review.date}</p>
                </div>
              </div>
            </div>

            {/* dots + arrows */}
            <div className="flex items-center gap-3 mt-6">
              <button onClick={() => setCurrent(c => (c - 1 + REVIEWS.length) % REVIEWS.length)}
                className="w-8 h-8 border border-[#E8D8C4] bg-white flex items-center justify-center hover:border-[#8B5E3C] hover:text-[#8B5E3C] transition-all text-[#555]"
                style={{ borderRadius: 4 }}>
                <ChevronLeft size={15} />
              </button>
              <div className="flex gap-1.5">
                {REVIEWS.map((_, i) => (
                  <button key={i} onClick={() => setCurrent(i)}
                    className={`rounded-full transition-all duration-300 ${i === current ? 'bg-[#8B5E3C] w-4 h-1.5' : 'bg-[#E8D8C4] w-1.5 h-1.5'}`} />
                ))}
              </div>
              <button onClick={() => setCurrent(c => (c + 1) % REVIEWS.length)}
                className="w-8 h-8 bg-[#8B5E3C] border border-[#8B5E3C] flex items-center justify-center hover:bg-[#7a5234] transition-all text-white"
                style={{ borderRadius: 4 }}>
                <ChevronRight size={15} />
              </button>
            </div>
          </motion.div>

          {/* Right — stacked mini cards */}
          <motion.div initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            className="space-y-2.5">
            {REVIEWS.slice(0, 3).map((r, i) => (
              <button key={r.id} onClick={() => setCurrent(i)}
                className={`w-full text-left p-4 border transition-all duration-200 flex items-start gap-3 ${
                  current === i ? 'border-[#D4AF37] bg-[#FAF8F5]' : 'border-[#E8D8C4]/60 bg-white hover:border-[#D4AF37]/50'
                }`}
                style={{ borderRadius: 6 }}>
                <img src={r.avatar} alt={r.name} className="w-9 h-9 object-cover shrink-0" style={{ borderRadius: 4 }} />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <div className="flex">
                      {[1,2,3,4,5].map(s => <Star key={s} size={9} className="text-[#D4AF37] fill-current" />)}
                    </div>
                    <span className="text-[10px] text-[#777]">{r.date}</span>
                  </div>
                  <p className="text-[12px] font-semibold text-[#1F1F1F] mb-0.5">{r.name}</p>
                  <p className="text-[11px] text-[#555] line-clamp-2">{r.comment}</p>
                </div>
              </button>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
