'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { CheckCircle2, Package, Truck, MapPin, ArrowRight, Home } from 'lucide-react';

interface Props {
  orderId: string;
}

const TIMELINE = [
  { icon: CheckCircle2, label: 'Order Confirmed', sub: 'Just now', done: true },
  { icon: Package, label: 'Being Packed', sub: 'Within 2 hours', done: false },
  { icon: Truck, label: 'Out for Delivery', sub: 'In 3-5 days', done: false },
  { icon: MapPin, label: 'Delivered', sub: 'Estimated delivery', done: false },
];

export default function OrderSuccessPage({ orderId }: Props) {
  return (
    <div className="min-h-screen bg-[#fafaf8] flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className="max-w-lg w-full"
      >
        {/* Success Card */}
        <div className="bg-white rounded-3xl border border-gray-100 p-8 text-center mb-6">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 300, delay: 0.2 }}
            className="w-20 h-20 bg-[#10b981] rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle2 size={40} className="text-white" />
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <h1 className="font-display text-3xl font-bold text-[#0f172a] mb-2">Order Placed!</h1>
            <p className="text-gray-500 mb-4">Thank you for shopping with LUXE. Your order is confirmed.</p>
            <div className="inline-block bg-gray-100 rounded-xl px-5 py-2.5 mb-6">
              <p className="text-xs text-gray-500 mb-0.5">Order ID</p>
              <p className="font-mono font-bold text-[#0f172a] text-sm">{orderId}</p>
            </div>
          </motion.div>

          {/* Order Timeline */}
          <div className="text-left mb-6">
            {TIMELINE.map((step, i) => (
              <motion.div
                key={step.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="flex items-start gap-4 pb-5 last:pb-0"
              >
                <div className="relative flex flex-col items-center">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center ${step.done ? 'bg-[#10b981] text-white' : 'bg-gray-100 text-gray-400'}`}>
                    <step.icon size={16} />
                  </div>
                  {i < TIMELINE.length - 1 && (
                    <div className={`w-0.5 h-5 mt-1 ${step.done ? 'bg-[#10b981]' : 'bg-gray-200'}`} />
                  )}
                </div>
                <div className="pt-1.5">
                  <p className={`text-sm font-semibold ${step.done ? 'text-gray-900' : 'text-gray-400'}`}>{step.label}</p>
                  <p className="text-xs text-gray-400">{step.sub}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <p className="text-xs text-gray-400 mb-6">
            A confirmation email has been sent to your registered email address.
          </p>

          <div className="flex gap-3">
            <Link href="/dashboard/orders" className="flex-1 flex items-center justify-center gap-2 border-2 border-[#0f172a] text-[#0f172a] py-3 rounded-2xl text-sm font-semibold hover:bg-[#0f172a] hover:text-white transition-all">
              Track Order <ArrowRight size={15} />
            </Link>
            <Link href="/" className="flex-1 flex items-center justify-center gap-2 bg-[#0f172a] text-white py-3 rounded-2xl text-sm font-semibold hover:bg-[#10b981] transition-all">
              <Home size={15} /> Continue Shopping
            </Link>
          </div>
        </div>

        {/* Confetti-like decorative elements */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: [0, 1, 0], y: -60, x: (i % 2 === 0 ? 1 : -1) * 20 }}
            transition={{ delay: 0.3 + i * 0.15, duration: 1.5 }}
            className="absolute pointer-events-none"
            style={{ left: `${15 + i * 12}%`, top: '40%' }}
          >
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: ['#10b981', '#0f172a', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'][i] }} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
