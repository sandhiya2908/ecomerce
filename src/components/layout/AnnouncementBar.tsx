'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Truck, Tag, Gift } from 'lucide-react';

const announcements = [
  { icon: Truck, text: 'Free shipping on orders above ₹999 · Shop now →', highlight: 'Free shipping' },
  { icon: Tag, text: 'Use code LUXURY10 for 10% off your first order', highlight: 'LUXURY10' },
  { icon: Gift, text: 'New arrivals: Premium collection just dropped · Explore →', highlight: 'New arrivals' },
];

export default function AnnouncementBar() {
  const [isVisible, setIsVisible] = useState(true);
  const [current, setCurrent] = useState(0);

  if (!isVisible) return null;

  return (
    <div className="relative bg-[#0f172a] text-white text-sm py-2.5 px-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex-1 flex items-center justify-center gap-2">
          {announcements.map((item, i) => (
            <AnimatePresence key={i} mode="wait">
              {current === i && (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex items-center gap-2"
                >
                  <item.icon size={14} className="text-emerald-400 shrink-0" />
                  <span className="text-white/90 text-xs tracking-wide">{item.text}</span>
                </motion.div>
              )}
            </AnimatePresence>
          ))}
        </div>
        <div className="flex items-center gap-3 ml-4">
          <div className="flex gap-1">
            {announcements.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${i === current ? 'bg-emerald-400 w-4' : 'bg-white/40'}`}
              />
            ))}
          </div>
          <button
            onClick={() => setIsVisible(false)}
            className="text-white/60 hover:text-white transition-colors ml-1"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      {/* Auto-advance */}
      <AutoAdvance current={current} setCurrent={setCurrent} total={announcements.length} />
    </div>
  );
}

function AutoAdvance({ current, setCurrent, total }: { current: number; setCurrent: (n: number) => void; total: number }) {
  // Using useEffect via a client component trick
  if (typeof window !== 'undefined') {
    // handled inline with setTimeout in parent ideally
  }
  return null;
}
