'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Package, Heart, MapPin, Bell, ShoppingBag, TrendingUp, Gift, ChevronRight, Star } from 'lucide-react';
import { useAuthStore } from '@/store/useAuthStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import { formatPrice } from '@/lib/utils';

const MOCK_ORDERS = [
  { id: 'ORD-29481', status: 'Delivered', date: 'Jan 15, 2025', total: 34999, item: 'Sony WH-1000XM5', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=80' },
  { id: 'ORD-29123', status: 'Shipped', date: 'Feb 2, 2025', total: 24999, item: 'Apple AirPods Pro', image: 'https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?w=80' },
  { id: 'ORD-28944', status: 'Processing', date: 'Feb 10, 2025', total: 12999, item: 'Silk Blend Midi Dress', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=80' },
];

const statusColors: Record<string, string> = {
  Delivered: 'bg-green-100 text-green-700',
  Shipped: 'bg-blue-100 text-blue-700',
  Processing: 'bg-amber-100 text-amber-700',
  Cancelled: 'bg-red-100 text-red-700',
};

export default function DashboardPage() {
  const user = useAuthStore(s => s.user);
  const wishlistCount = useWishlistStore(s => s.getCount());

  const stats = [
    { label: 'Total Orders', value: '12', icon: Package, color: 'bg-blue-50 text-blue-600' },
    { label: 'Wishlist Items', value: wishlistCount.toString(), icon: Heart, color: 'bg-red-50 text-red-500' },
    { label: 'Total Spent', value: formatPrice(89450), icon: TrendingUp, color: 'bg-green-50 text-[#10b981]' },
    { label: 'Reward Points', value: '1,240', icon: Gift, color: 'bg-purple-50 text-purple-600' },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="bg-gradient-to-br from-[#0f172a] to-[#1e293b] rounded-3xl p-7 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-[#10b981]/10 rounded-full blur-3xl" />
        <div className="relative z-10">
          <p className="text-white/60 text-sm mb-1">Welcome back,</p>
          <h1 className="font-display text-2xl font-bold mb-1">{user?.name} 👋</h1>
          <p className="text-white/50 text-sm">You have 2 orders awaiting delivery.</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="bg-white rounded-2xl border border-gray-100 p-5"
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${stat.color}`}>
              <stat.icon size={18} />
            </div>
            <p className="font-display text-2xl font-bold text-[#0f172a]">{stat.value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-3xl border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-semibold text-gray-900">Recent Orders</h2>
          <Link href="/dashboard/orders" className="text-xs text-[#10b981] font-medium hover:underline flex items-center gap-1">
            View All <ChevronRight size={13} />
          </Link>
        </div>
        <div className="space-y-4">
          {MOCK_ORDERS.map(order => (
            <div key={order.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl">
              <div className="w-12 h-12 rounded-xl overflow-hidden bg-white shrink-0">
                <img src={order.image} alt={order.item} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm text-gray-800 line-clamp-1">{order.item}</p>
                <p className="text-xs text-gray-400">{order.id} · {order.date}</p>
              </div>
              <div className="text-right shrink-0">
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusColors[order.status]}`}>{order.status}</span>
                <p className="font-bold text-sm text-gray-900 mt-1">{formatPrice(order.total)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-2 gap-4">
        {[
          { href: '/dashboard/addresses', icon: MapPin, label: 'Manage Addresses', sub: 'View & edit delivery addresses' },
          { href: '/dashboard/notifications', icon: Bell, label: 'Notifications', sub: '3 unread notifications' },
        ].map(item => (
          <Link key={item.href} href={item.href} className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-md transition-shadow group">
            <div className="w-10 h-10 bg-[#0f172a] rounded-xl flex items-center justify-center mb-3 group-hover:bg-[#10b981] transition-colors">
              <item.icon size={18} className="text-white" />
            </div>
            <p className="font-semibold text-sm text-gray-800">{item.label}</p>
            <p className="text-xs text-gray-400 mt-0.5">{item.sub}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
