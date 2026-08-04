'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const MSGS = [
  'Free Shipping on orders above ₹999 · Shop Now →',
  'Use code LUXE10 for 10% off your first order',
  'New Arrivals: Premium Collection just dropped · Explore →',
];

export default function AnnouncementBar() {
  const [i, setI] = useState(0);
  const [show, setShow] = useState(true);
  useEffect(() => { const t = setInterval(() => setI(c => (c+1)%MSGS.length), 3500); return () => clearInterval(t); }, []);
  if (!show) return null;
  return (
    <div className="bg-[#1B3A2D] text-white text-center py-2 px-4 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* left contact */}
        <span className="hidden sm:block text-[10px] text-white/60">📞 +91 800 123 4567</span>
        {/* center rotating */}
        <div className="flex-1 flex justify-center overflow-hidden h-5">
          <AnimatePresence mode="wait">
            <motion.span key={i} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}}
              transition={{duration:0.3}} className="text-[11px] font-medium tracking-wide text-white/90 whitespace-nowrap">
              {MSGS[i]}
            </motion.span>
          </AnimatePresence>
        </div>
        {/* right */}
        <div className="hidden sm:flex items-center gap-3">
          <span className="text-[10px] text-white/60">✉ hello@luxe.com</span>
          <button onClick={() => setShow(false)} className="text-white/40 hover:text-white ml-1"><X size={11}/></button>
        </div>
        <button onClick={() => setShow(false)} className="sm:hidden text-white/40 hover:text-white absolute right-3"><X size={11}/></button>
      </div>
    </div>
  );
}
