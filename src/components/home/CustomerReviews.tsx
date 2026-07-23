'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote, CheckCircle2 } from 'lucide-react';

const REVIEWS = [
  {
    id: '1',
    name: 'Sophia L.',
    avatar: 'https://i.pravatar.cc/60?img=47',
    rating: 5,
    title: 'Completely transformed my routine!',
    comment: 'LUXE has completely transformed my skincare routine. The quality is exceptional and my skin has never felt better! Fast delivery and beautiful packaging.',
    product: 'Vitamin C Serum',
    date: 'Dec 2024',
    verified: true,
  },
  {
    id: '2',
    name: 'Arjun M.',
    avatar: 'https://i.pravatar.cc/60?img=52',
    rating: 5,
    title: 'Best electronics platform!',
    comment: 'Bought Sony headphones — genuine product, amazing quality. Delivery was super fast. Customer support resolved my query within minutes. Will definitely order again!',
    product: 'Sony WH-1000XM5',
    date: 'Jan 2025',
    verified: true,
  },
  {
    id: '3',
    name: 'Priya S.',
    avatar: 'https://i.pravatar.cc/60?img=44',
    rating: 5,
    title: 'Furniture quality exceeded expectations',
    comment: 'The Nordic Sofa is a showstopper. Solid oak legs, premium linen fabric. My living room looks like a magazine page now. Worth every rupee!',
    product: 'Nordic 3-Seater Sofa',
    date: 'Nov 2024',
    verified: true,
  },
  {
    id: '4',
    name: 'Rahul V.',
    avatar: 'https://i.pravatar.cc/60?img=68',
    rating: 5,
    title: 'Luxury experience from start to finish',
    comment: 'From browsing to delivery, LUXE provides a truly premium experience. iPhone 16 arrived sealed, original, and in perfect condition. Checkout was incredibly smooth.',
    product: 'iPhone 16 Pro Max',
    date: 'Feb 2025',
    verified: true,
  },
  {
    id: '5',
    name: 'Ananya K.',
    avatar: 'https://i.pravatar.cc/60?img=39',
    rating: 5,
    title: 'Premium watch — stunned by quality',
    comment: 'The automatic dress watch is breathtaking. Swiss quality at a fair price. The leather strap is buttery soft. Exceeded all my expectations. Highly recommended!',
    product: 'Grand Complication Watch',
    date: 'Jan 2025',
    verified: true,
  },
];

export default function CustomerReviews() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent(c => (c - 1 + REVIEWS.length) % REVIEWS.length);
  const next = () => setCurrent(c => (c + 1) % REVIEWS.length);

  // Show 3 reviews at a time on desktop
  const visible = [0, 1, 2].map(offset => REVIEWS[(current + offset) % REVIEWS.length]);

  return (
    <section className="py-16 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <p className="text-[#8B5E3C] text-[11px] font-bold uppercase tracking-[0.2em] mb-2">Testimonials</p>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-[#1F1F1F]">
            What Our Customers Say
          </h2>
          {/* Stars summary */}
          <div className="flex items-center justify-center gap-2 mt-3">
            {[1,2,3,4,5].map(s => <Star key={s} size={16} className="text-[#D4AF37] fill-current" />)}
            <span className="text-sm font-bold text-[#1F1F1F]">5.0</span>
            <span className="text-[#777] text-xs">· 50,000+ reviews</span>
          </div>
        </motion.div>

        {/* Carousel */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-5"
            >
              {visible.map((review, idx) => (
                <div
                  key={review.id}
                  className={`bg-white rounded-2xl p-6 border transition-all duration-300 ${
                    idx === 1
                      ? 'border-[#D4AF37]/50 shadow-lg shadow-[#D4AF37]/10 scale-[1.02]'
                      : 'border-[#E8D8C4]/60'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex">
                      {[1,2,3,4,5].map(s => (
                        <Star key={s} size={13} className={s <= review.rating ? 'text-[#D4AF37] fill-current' : 'text-[#E8D8C4] fill-current'} />
                      ))}
                    </div>
                    <Quote size={18} className="text-[#D4AF37]/40" />
                  </div>

                  <h4 className="font-bold text-sm text-[#1F1F1F] mb-2">{review.title}</h4>
                  <p className="text-[#555] text-xs leading-relaxed line-clamp-3 mb-4">{review.comment}</p>

                  <div className="flex items-center gap-3 pt-4 border-t border-[#F5EFE6]">
                    <img
                      src={review.avatar}
                      alt={review.name}
                      className="w-9 h-9 rounded-full object-cover border-2 border-[#E8D8C4]"
                    />
                    <div>
                      <div className="flex items-center gap-1">
                        <p className="font-bold text-xs text-[#1F1F1F]">{review.name}</p>
                        {review.verified && <CheckCircle2 size={11} className="text-[#8B5E3C]" />}
                      </div>
                      <p className="text-[10px] text-[#777]">{review.product} · {review.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-9 h-9 rounded-full border border-[#E8D8C4] bg-white flex items-center justify-center hover:border-[#D4AF37] hover:text-[#8B5E3C] transition-all text-[#555] shadow-sm"
            >
              <ChevronLeft size={16} />
            </button>
            <div className="flex gap-2">
              {REVIEWS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === current ? 'bg-[#8B5E3C] w-5 h-2' : 'bg-[#E8D8C4] w-2 h-2'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-9 h-9 rounded-full border border-[#8B5E3C] bg-[#8B5E3C] flex items-center justify-center hover:bg-[#7a5234] transition-all text-white shadow-sm"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
