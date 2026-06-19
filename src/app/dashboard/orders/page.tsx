'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, ChevronDown, Truck, CheckCircle2, Clock, X, RotateCcw, ExternalLink } from 'lucide-react';
import { formatPrice } from '@/lib/utils';

const ORDERS = [
  { id: 'ORD-29481', status: 'delivered', date: '2025-01-15', total: 34999, items: [{ name: 'Sony WH-1000XM5 Headphones', qty: 1, price: 34999, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=80' }], tracking: 'FE28491023IN', address: 'Bandra West, Mumbai', timeline: [{ label: 'Order Placed', date: 'Jan 15, 10:30 AM', done: true }, { label: 'Confirmed', date: 'Jan 15, 11:00 AM', done: true }, { label: 'Packed', date: 'Jan 15, 3:00 PM', done: true }, { label: 'Shipped', date: 'Jan 16, 9:00 AM', done: true }, { label: 'Delivered', date: 'Jan 18, 2:00 PM', done: true }] },
  { id: 'ORD-29123', status: 'shipped', date: '2025-02-02', total: 24999, items: [{ name: 'Apple AirPods Pro (2nd Gen)', qty: 1, price: 24999, image: 'https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?w=80' }], tracking: 'FE28501022IN', address: 'Koramangala, Bangalore', timeline: [{ label: 'Order Placed', date: 'Feb 2, 9:00 AM', done: true }, { label: 'Confirmed', date: 'Feb 2, 10:00 AM', done: true }, { label: 'Packed', date: 'Feb 2, 4:00 PM', done: true }, { label: 'Shipped', date: 'Feb 3, 8:00 AM', done: true }, { label: 'Delivered', date: 'Expected Feb 6', done: false }] },
  { id: 'ORD-28944', status: 'processing', date: '2025-02-10', total: 12999, items: [{ name: 'Silk Blend Midi Dress', qty: 1, price: 12999, image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=80' }], tracking: null, address: 'Andheri East, Mumbai', timeline: [{ label: 'Order Placed', date: 'Feb 10, 2:00 PM', done: true }, { label: 'Confirmed', date: 'Feb 10, 2:30 PM', done: true }, { label: 'Packed', date: 'In Progress', done: false }, { label: 'Shipped', date: 'Expected Feb 11', done: false }, { label: 'Delivered', date: 'Expected Feb 14', done: false }] },
];

const STATUS_META: Record<string, { label: string; color: string; icon: typeof CheckCircle2 }> = {
  delivered: { label: 'Delivered', color: 'bg-green-100 text-green-700', icon: CheckCircle2 },
  shipped: { label: 'Shipped', color: 'bg-blue-100 text-blue-700', icon: Truck },
  processing: { label: 'Processing', color: 'bg-amber-100 text-amber-700', icon: Clock },
  cancelled: { label: 'Cancelled', color: 'bg-red-100 text-red-700', icon: X },
};

export default function OrdersPage() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold text-[#0f172a]">My Orders</h1>
        <span className="text-sm text-gray-500">{ORDERS.length} orders</span>
      </div>

      {ORDERS.map(order => {
        const meta = STATUS_META[order.status];
        const isExpanded = expanded === order.id;
        return (
          <div key={order.id} className="bg-white rounded-3xl border border-gray-100 overflow-hidden">
            <div className="p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="font-mono text-xs text-gray-400">{order.id}</p>
                  <p className="text-sm text-gray-500 mt-0.5">{new Date(order.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5 ${meta.color}`}>
                    <meta.icon size={12} /> {meta.label}
                  </span>
                  <button onClick={() => setExpanded(isExpanded ? null : order.id)} className="text-gray-400 hover:text-gray-600 transition-colors">
                    <ChevronDown size={18} className={`transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                  </button>
                </div>
              </div>

              {order.items.map(item => (
                <div key={item.name} className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl overflow-hidden bg-gray-50 shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm text-gray-800 line-clamp-2">{item.name}</p>
                    <p className="text-xs text-gray-400 mt-0.5">Qty: {item.qty}</p>
                  </div>
                  <p className="font-bold text-sm text-gray-900 shrink-0">{formatPrice(item.price)}</p>
                </div>
              ))}

              <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                <p className="text-sm text-gray-500">Total: <span className="font-bold text-gray-900">{formatPrice(order.total)}</span></p>
                <div className="flex gap-2">
                  {order.status === 'delivered' && (
                    <button className="flex items-center gap-1 text-xs text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg hover:bg-blue-100 transition-colors">
                      <RotateCcw size={12} /> Return
                    </button>
                  )}
                  {order.tracking && (
                    <button className="flex items-center gap-1 text-xs text-[#10b981] bg-[#10b981]/10 px-3 py-1.5 rounded-lg hover:bg-[#10b981]/20 transition-colors">
                      <ExternalLink size={12} /> Track
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Expanded Timeline */}
            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden border-t border-gray-100"
                >
                  <div className="p-5 bg-gray-50">
                    <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-4">Order Timeline</p>
                    <div className="space-y-0">
                      {order.timeline.map((event, i) => (
                        <div key={i} className="flex gap-4 pb-4 last:pb-0">
                          <div className="flex flex-col items-center">
                            <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${event.done ? 'bg-[#10b981] text-white' : 'bg-gray-200 text-gray-400'}`}>
                              {event.done ? <CheckCircle2 size={13} /> : <Clock size={13} />}
                            </div>
                            {i < order.timeline.length - 1 && (
                              <div className={`w-0.5 flex-1 mt-1 ${event.done ? 'bg-[#10b981]' : 'bg-gray-200'}`} style={{ minHeight: 20 }} />
                            )}
                          </div>
                          <div className="pt-1">
                            <p className={`text-sm font-medium ${event.done ? 'text-gray-800' : 'text-gray-400'}`}>{event.label}</p>
                            <p className="text-xs text-gray-400">{event.date}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    {order.tracking && (
                      <div className="mt-4 bg-white rounded-xl p-3 flex items-center gap-2">
                        <Package size={14} className="text-[#10b981]" />
                        <span className="text-xs text-gray-500">Tracking: </span>
                        <span className="font-mono text-xs font-semibold text-gray-800">{order.tracking}</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
