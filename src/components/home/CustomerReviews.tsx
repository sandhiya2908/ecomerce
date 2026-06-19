'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';

const REVIEWS = [
  { id: '1', name: 'Priya Sharma', avatar: 'https://i.pravatar.cc/80?img=47', rating: 5, title: 'Absolutely stunning quality', comment: 'I ordered the Merino Wool Overcoat and I am beyond impressed. The quality is exceptional — exactly like the photos, buttery soft, and the fit is perfect. Arrived in 2 days with beautiful packaging. This is now my go-to shop for premium fashion.', product: 'Merino Wool Overcoat', verified: true, date: 'Dec 2024', helpfulCount: 48 },
  { id: '2', name: 'Arjun Mehta', avatar: 'https://i.pravatar.cc/80?img=52', rating: 5, title: 'Best electronics platform hands down', comment: 'Bought the Sony WH-1000XM5 headphones. Genuine product, amazing sound quality, and the delivery was super fast. The packaging was immaculate. Customer support resolved my query within minutes. Will definitely order again!', product: 'Sony WH-1000XM5', verified: true, date: 'Jan 2025', helpfulCount: 62 },
  { id: '3', name: 'Neha Patel', avatar: 'https://i.pravatar.cc/80?img=44', rating: 5, title: 'The skincare selection is incredible', comment: 'Finally found a trusted source for premium skincare. The Vitamin C Serum is genuinely transformative. My skin looks brighter and more even-toned in just 2 weeks. Free delivery and the order tracking is seamless. Highly recommend!', product: 'Vitamin C Serum', verified: true, date: 'Nov 2024', helpfulCount: 35 },
  { id: '4', name: 'Rahul Verma', avatar: 'https://i.pravatar.cc/80?img=68', rating: 5, title: 'Furniture quality exceeded expectations', comment: 'The Nordic Linen Sofa is a showstopper. Solid oak legs, premium linen fabric, and the build quality is outstanding. The delivery team even helped with setup. My living room looks like a magazine page now. Worth every rupee.', product: 'Nordic 3-Seater Sofa', verified: true, date: 'Oct 2024', helpfulCount: 29 },
  { id: '5', name: 'Ananya Singh', avatar: 'https://i.pravatar.cc/80?img=39', rating: 5, title: 'Luxury experience from start to finish', comment: 'From browsing to delivery, LUXE provides a truly premium shopping experience. The iPhone 16 Pro Max arrived sealed, original, and in perfect condition. The website is beautiful and checkout was incredibly smooth. 10/10!', product: 'iPhone 16 Pro Max', verified: true, date: 'Feb 2025', helpfulCount: 91 },
];

export default function CustomerReviews() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent(c => (c - 1 + REVIEWS.length) % REVIEWS.length);
  const next = () => setCurrent(c => (c + 1) % REVIEWS.length);

  const avg = REVIEWS.reduce((s, r) => s + r.rating, 0) / REVIEWS.length;

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-[#10b981] text-sm font-semibold uppercase tracking-widest mb-3">What Our Customers Say</p>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-[#0f172a] mb-4">
            Loved by <span className="font-editorial text-[#10b981]">Thousands</span>
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="flex">
              {[1,2,3,4,5].map(s => <Star key={s} size={20} className="text-amber-400 fill-current" />)}
            </div>
            <span className="font-bold text-2xl text-[#0f172a]">{avg.toFixed(1)}</span>
            <span className="text-gray-500 text-sm">Based on 50,000+ reviews</span>
          </div>
        </motion.div>

        {/* Rating breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-14"
        >
          {/* Score card */}
          <div className="bg-[#0f172a] rounded-3xl p-8 text-center text-white">
            <p className="font-display text-7xl font-bold text-[#10b981]">{avg.toFixed(1)}</p>
            <div className="flex justify-center my-3">
              {[1,2,3,4,5].map(s => <Star key={s} size={18} className="text-amber-400 fill-current" />)}
            </div>
            <p className="text-white/60 text-sm">Overall Rating</p>
            <p className="text-white/40 text-xs mt-1">50,000+ verified reviews</p>
          </div>

          {/* Bar chart */}
          <div className="bg-gray-50 rounded-3xl p-8 space-y-3 lg:col-span-2">
            {[5,4,3,2,1].map((stars, i) => {
              const widths = [72, 18, 6, 2, 2];
              return (
                <div key={stars} className="flex items-center gap-3">
                  <div className="flex items-center gap-1 w-12 shrink-0">
                    <span className="text-sm font-medium text-gray-600">{stars}</span>
                    <Star size={12} className="text-amber-400 fill-current" />
                  </div>
                  <div className="flex-1 h-2.5 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${widths[i]}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: i * 0.1 }}
                      className="h-full bg-amber-400 rounded-full"
                    />
                  </div>
                  <span className="text-xs text-gray-400 w-8 text-right">{widths[i]}%</span>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Review carousel */}
        <div className="relative">
          <div className="overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -60 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {[0,1,2].map((offset) => {
                  const review = REVIEWS[(current + offset) % REVIEWS.length];
                  return (
                    <div key={review.id} className={`bg-gray-50 rounded-3xl p-6 ${offset === 1 ? 'ring-2 ring-[#10b981] bg-white shadow-lg' : ''}`}>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex">
                          {[1,2,3,4,5].map(s => (
                            <Star key={s} size={14} className={s <= review.rating ? 'text-amber-400 fill-current' : 'text-gray-200 fill-current'} />
                          ))}
                        </div>
                        <Quote size={20} className="text-[#10b981]/30" />
                      </div>
                      <h4 className="font-semibold text-gray-900 mb-2">{review.title}</h4>
                      <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">{review.comment}</p>
                      <div className="mt-4 pt-4 border-t border-gray-200 flex items-center gap-3">
                        <img src={review.avatar} alt={review.name} className="w-10 h-10 rounded-full object-cover" />
                        <div>
                          <div className="flex items-center gap-1.5">
                            <p className="font-semibold text-sm text-gray-900">{review.name}</p>
                            {review.verified && <CheckCircle2 size={13} className="text-[#10b981]" />}
                          </div>
                          <p className="text-xs text-gray-400">{review.product} · {review.date}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-[#0f172a] hover:text-white hover:border-[#0f172a] transition-all"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {REVIEWS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`rounded-full transition-all duration-300 ${i === current ? 'bg-[#0f172a] w-6 h-2' : 'bg-gray-300 w-2 h-2'}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-[#0f172a] hover:text-white hover:border-[#0f172a] transition-all"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
