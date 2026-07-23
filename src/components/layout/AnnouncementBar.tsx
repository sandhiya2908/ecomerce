'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Truck, Tag, Gift } from 'lucide-react';

const ANNOUNCEMENTS = [
  { icon: Truck, text: 'Free Shipping on orders above ₹999 — Shop Now →' },
  { icon: Tag,   text: 'Use code LUXE10 for 10% off your first order' },
  { icon: Gift,  text: 'New Arrivals: Premium Collection just dropped — Explore →' },
];

export default function AnnouncementBar() {
  const [visible, setVisible]   = useState(true);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setCurrent(c => (c + 1) % ANNOUNCEMENTS.length), 3500);
    return () => clearInterval(t);
  }, []);

  if (!visible) return null;

  const item = ANNOUNCEMENTS[current];

  return (
    <div className="relative bg-[#1F1F1F] text-white py-2 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* dots */}
        <div className="hidden sm:flex items-center gap-1.5 shrink-0">
          {ANNOUNCEMENTS.map((_, i) => (
            <button key={i} onClick={() => setCurrent(i)}
              className={`h-1.5 transition-all duration-300 rounded-full ${
                i === current ? 'bg-[#D4AF37] w-5' : 'bg-white/30 w-1.5'
              }`}
            />
          ))}
        </div>

        {/* center text */}
        <div className="flex-1 flex items-center justify-center overflow-hidden h-5">
          <AnimatePresence mode="wait">
            <motion.div key={current}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="flex items-center gap-2 whitespace-nowrap">
              <item.icon size={12} className="text-[#D4AF37] shrink-0" />
              <span className="text-[11px] font-medium tracking-wide text-white/90">{item.text}</span>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* close */}
        <button onClick={() => setVisible(false)}
          className="text-white/40 hover:text-white transition-colors shrink-0" aria-label="Dismiss">
          <X size={12} />
        </button>
      </div>
    </div>
  );
}
