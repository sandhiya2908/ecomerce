'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  ShoppingBag,
  Users,
  Package,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Truck,
  XCircle,
  Star,
  MoreHorizontal,
} from 'lucide-react';
import { useAdminStore } from '@/store/useAdminStore';
import { formatPrice } from '@/lib/utils';

// ── Mock analytics data ──────────────────────────────────────
const STATS = [
  {
    label: 'Total Revenue',
    value: '₹18,24,390',
    change: '+12.4%',
    up: true,
    icon: TrendingUp,
    iconBg: 'bg-[#1B3A2D]',
    iconColor: 'text-[#C9A96E]',
    sub: 'vs last month',
  },
  {
    label: 'Total Orders',
    value: '1,284',
    change: '+8.1%',
    up: true,
    icon: ShoppingBag,
    iconBg: 'bg-[#F8EDD8]',
    iconColor: 'text-[#8B5E3C]',
    sub: 'vs last month',
  },
  {
    label: 'Customers',
    value: '9,471',
    change: '+5.3%',
    up: true,
    icon: Users,
    iconBg: 'bg-[#F8EDD8]',
    iconColor: 'text-[#8B5E3C]',
    sub: 'registered users',
  },
  {
    label: 'Products',
    value: '—',  // will be replaced from store
    change: '+2',
    up: true,
    icon: Package,
    iconBg: 'bg-[#FBF5EE]',
    iconColor: 'text-[#555]',
    sub: 'active listings',
  },
];

// ── Mock recent orders (shown on dashboard, real data from store below) ──
const RECENT_ORDERS_STATIC = [
  { id: 'ORD-00291', customer: 'Priya Sharma', item: 'Sony WH-1000XM5', items: 1, total: 34999, status: 'pending', date: 'Today, 11:42 AM', avatar: 'https://i.pravatar.cc/32?img=47' },
  { id: 'ORD-00290', customer: 'Arjun Mehta', item: 'iPhone 16 Pro Max', items: 1, total: 134900, status: 'processing', date: 'Today, 10:15 AM', avatar: 'https://i.pravatar.cc/32?img=52' },
  { id: 'ORD-00289', customer: 'Neha Kapoor', item: 'MacBook Pro 16"', items: 1, total: 249900, status: 'shipped', date: 'Yesterday, 3:30 PM', avatar: 'https://i.pravatar.cc/32?img=44' },
  { id: 'ORD-00288', customer: 'Rahul Verma', item: 'Nordic Linen Sofa', items: 2, total: 179998, status: 'delivered', date: 'Yesterday, 1:00 PM', avatar: 'https://i.pravatar.cc/32?img=60' },
  { id: 'ORD-00287', customer: 'Ananya Singh', item: 'Vitamin C Serum', items: 3, total: 7497, status: 'cancelled', date: 'Jan 22, 2025', avatar: 'https://i.pravatar.cc/32?img=45' },
];

// ── Low stock products ───────────────────────────────────────
// (computed dynamically from store now)

// ── Monthly revenue (simple bar data) ───────────────────────
const MONTHLY_REVENUE = [
  { month: 'Aug', value: 920000, label: '₹9.2L' },
  { month: 'Sep', value: 1050000, label: '₹10.5L' },
  { month: 'Oct', value: 1180000, label: '₹11.8L' },
  { month: 'Nov', value: 1620000, label: '₹16.2L' },
  { month: 'Dec', value: 2140000, label: '₹21.4L' },
  { month: 'Jan', value: 1824390, label: '₹18.2L' },
];
const maxRevenue = Math.max(...MONTHLY_REVENUE.map(d => d.value));

// ── Status config ────────────────────────────────────────────
const STATUS_CONFIG: Record<string, { label: string; bg: string; text: string; icon: React.ElementType }> = {
  pending:   { label: 'Pending',   bg: 'bg-[#F8EDD8]', text: 'text-[#8B5E3C]', icon: Clock },
  confirmed: { label: 'Confirmed', bg: 'bg-[#e8f0eb]', text: 'text-[#1B3A2D]', icon: Package },
  packed:    { label: 'Packed',    bg: 'bg-blue-50',   text: 'text-blue-700',   icon: Package },
  shipped:   { label: 'Shipped',   bg: 'bg-blue-50',   text: 'text-blue-700',   icon: Truck },
  delivered: { label: 'Delivered', bg: 'bg-[#e8f0eb]', text: 'text-[#1B3A2D]', icon: CheckCircle2 },
  cancelled: { label: 'Cancelled', bg: 'bg-[#f8e8e8]', text: 'text-[#6B1111]', icon: XCircle },
};

// ── Component ────────────────────────────────────────────────
export default function AdminDashboardPage() {
  const { products, orders, customers } = useAdminStore();

  const LOW_STOCK   = products.filter(p => p.stock <= 45).slice(0, 5);
  const TOP_PRODUCTS = [...products].sort((a, b) => b.reviewCount - a.reviewCount).slice(0, 5);
  const RECENT_ORDERS = orders.slice().sort((a,b) => b.date.localeCompare(a.date)).slice(0, 5).map(o => ({
    id: o.id,
    customer: o.customer,
    item: o.items[0]?.name ?? '—',
    items: o.items.length,
    total: o.total,
    status: o.status,
    date: new Date(o.date).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }),
    avatar: o.avatar,
  }));

  const LIVE_STATS = STATS.map(s =>
    s.label === 'Products' ? { ...s, value: String(products.length) } :
    s.label === 'Total Orders' ? { ...s, value: orders.length.toLocaleString() } :
    s.label === 'Customers' ? { ...s, value: customers.length.toLocaleString() } :
    s
  );
  return (
    <div className="space-y-6 max-w-[1400px]">

      {/* ── Page header ── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-[22px] font-bold text-[#1a1a1a]">Dashboard</h1>
          <p className="text-[11px] text-[#888] mt-0.5">
            {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
        </div>
        <Link
          href="/admin/orders"
          className="flex items-center gap-1.5 bg-[#8B5E3C] hover:bg-[#C9A96E] text-white text-[11px] font-bold px-4 py-2 uppercase tracking-wide transition-colors"
        >
          View Orders <ArrowRight size={12} />
        </Link>
      </div>

      {/* ── Stat cards ── */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {LIVE_STATS.map((stat, i) => {
          const Icon = stat.icon;
          const TrendIcon = stat.up ? TrendingUp : TrendingDown;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="bg-white border border-[#E8D5BB]/60 p-5 hover:shadow-md transition-shadow duration-250"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-9 h-9 flex items-center justify-center ${stat.iconBg}`}>
                  <Icon size={16} className={stat.iconColor} />
                </div>
                <div className={`flex items-center gap-1 text-[10px] font-bold ${stat.up ? 'text-[#1B3A2D]' : 'text-[#6B1111]'}`}>
                  <TrendIcon size={10} />
                  {stat.change}
                </div>
              </div>
              <p className="font-display text-[22px] font-bold text-[#1a1a1a] leading-none mb-1">
                {stat.value}
              </p>
              <p className="text-[11px] font-bold text-[#555] uppercase tracking-wide">{stat.label}</p>
              <p className="text-[10px] text-[#888] mt-0.5">{stat.sub}</p>
            </motion.div>
          );
        })}
      </div>

      {/* ── Revenue chart + Top products ── */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">

        {/* Revenue bar chart */}
        <div className="xl:col-span-2 bg-white border border-[#E8D5BB]/60 p-5">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-[12px] font-bold text-[#1a1a1a] uppercase tracking-wide">Monthly Revenue</h2>
              <p className="text-[10px] text-[#888] mt-0.5">Last 6 months</p>
            </div>
            <span className="text-[9px] font-bold uppercase tracking-wide text-[#8B5E3C] bg-[#F8EDD8] px-2 py-1">
              INR ₹
            </span>
          </div>

          {/* Chart bars */}
          <div className="flex items-end gap-3 h-40">
            {MONTHLY_REVENUE.map((d, i) => {
              const heightPct = (d.value / maxRevenue) * 100;
              const isLast = i === MONTHLY_REVENUE.length - 1;
              return (
                <div key={d.month} className="flex-1 flex flex-col items-center gap-1.5">
                  <span className="text-[9px] text-[#888] font-bold">{d.label}</span>
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${heightPct}%` }}
                    transition={{ delay: 0.1 + i * 0.08, duration: 0.4, ease: 'easeOut' }}
                    className={`w-full min-h-[4px] transition-colors ${isLast ? 'bg-[#8B5E3C]' : 'bg-[#E8D5BB] hover:bg-[#C9A96E]'}`}
                    style={{ maxHeight: '100%' }}
                    title={d.label}
                  />
                  <span className="text-[9px] font-bold text-[#888] uppercase">{d.month}</span>
                </div>
              );
            })}
          </div>

          {/* Legend */}
          <div className="flex items-center gap-4 mt-4 pt-4 border-t border-[#E8D5BB]/40">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 bg-[#8B5E3C]" />
              <span className="text-[10px] text-[#555]">Current month</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 bg-[#E8D5BB]" />
              <span className="text-[10px] text-[#555]">Previous months</span>
            </div>
          </div>
        </div>

        {/* Top products */}
        <div className="bg-white border border-[#E8D5BB]/60 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[12px] font-bold text-[#1a1a1a] uppercase tracking-wide">Top Products</h2>
            <Link href="/admin/products" className="text-[10px] font-bold text-[#8B5E3C] hover:text-[#C9A96E] uppercase tracking-wide transition-colors">
              All →
            </Link>
          </div>
          <div className="space-y-3">
            {TOP_PRODUCTS.map((p, i) => (
              <div key={p.id} className="flex items-center gap-3">
                <span className="text-[10px] font-bold text-[#aaa] w-4 shrink-0">{i + 1}</span>
                <div className="w-9 h-9 border border-[#E8D5BB]/60 overflow-hidden bg-[#FBF5EE] shrink-0">
                  <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] font-bold text-[#1a1a1a] line-clamp-1">{p.name}</p>
                  <div className="flex items-center gap-0.5 mt-0.5">
                    <Star size={8} className="text-[#C9A96E] fill-current" />
                    <span className="text-[9px] text-[#888]">{p.rating} ({p.reviewCount.toLocaleString()})</span>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-[10px] font-bold text-[#1a1a1a]">{formatPrice(p.price)}</p>
                  <p className="text-[9px] text-[#888]">{p.stock} left</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Recent orders + Low stock ── */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">

        {/* Recent orders */}
        <div className="xl:col-span-2 bg-white border border-[#E8D5BB]/60">
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#E8D5BB]/40">
            <h2 className="text-[12px] font-bold text-[#1a1a1a] uppercase tracking-wide">Recent Orders</h2>
            <Link
              href="/admin/orders"
              className="text-[10px] font-bold text-[#8B5E3C] hover:text-[#C9A96E] uppercase tracking-wide transition-colors flex items-center gap-1"
            >
              View All <ArrowRight size={10} />
            </Link>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#E8D5BB]/40 bg-[#FBF5EE]">
                  {['Order', 'Customer', 'Product', 'Total', 'Status', ''].map(h => (
                    <th
                      key={h}
                      className="px-4 py-2.5 text-left text-[9px] font-bold uppercase tracking-[0.15em] text-[#888]"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F5EDE0]">
                {RECENT_ORDERS.map(order => {
                  const s = STATUS_CONFIG[order.status];
                  const SIcon = s.icon;
                  return (
                    <tr key={order.id} className="hover:bg-[#FBF5EE]/50 transition-colors">
                      <td className="px-4 py-3">
                        <span className="font-mono text-[10px] font-bold text-[#1a1a1a]">{order.id}</span>
                        <p className="text-[9px] text-[#888] mt-0.5">{order.date}</p>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <img src={order.avatar} alt="" className="w-6 h-6 object-cover shrink-0" />
                          <span className="text-[11px] text-[#555] font-bold whitespace-nowrap">{order.customer}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-[10px] text-[#555] line-clamp-1 max-w-[140px]">{order.item}</p>
                        <p className="text-[9px] text-[#888]">{order.items} item{order.items > 1 ? 's' : ''}</p>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-[11px] font-bold text-[#1a1a1a] whitespace-nowrap">
                          {formatPrice(order.total)}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide ${s.bg} ${s.text}`}>
                          <SIcon size={9} />
                          {s.label}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <Link
                          href={`/admin/orders/${order.id}`}
                          className="text-[#888] hover:text-[#8B5E3C] transition-colors"
                        >
                          <MoreHorizontal size={14} />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Low stock alerts */}
        <div className="bg-white border border-[#E8D5BB]/60">
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#E8D5BB]/40">
            <h2 className="text-[12px] font-bold text-[#1a1a1a] uppercase tracking-wide">Low Stock</h2>
            <Link
              href="/admin/inventory"
              className="text-[10px] font-bold text-[#8B5E3C] hover:text-[#C9A96E] uppercase tracking-wide transition-colors"
            >
              Manage →
            </Link>
          </div>

          {/* Alert header */}
          <div className="flex items-center gap-2 px-5 py-3 bg-[#f8e8e8] border-b border-[#E8D5BB]/40">
            <AlertTriangle size={12} className="text-[#6B1111] shrink-0" />
            <p className="text-[10px] font-bold text-[#6B1111]">
              {LOW_STOCK.length} products need restocking
            </p>
          </div>

          <div className="divide-y divide-[#F5EDE0]">
            {LOW_STOCK.map(p => {
              const stockPct = Math.min((p.stock / 50) * 100, 100);
              const isUrgent = p.stock <= 20;
              return (
                <div key={p.id} className="flex items-center gap-3 px-5 py-3 hover:bg-[#FBF5EE]/50 transition-colors">
                  <div className="w-8 h-8 border border-[#E8D5BB]/60 overflow-hidden bg-[#FBF5EE] shrink-0">
                    <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-bold text-[#1a1a1a] line-clamp-1">{p.name}</p>
                    {/* Stock bar */}
                    <div className="w-full h-1 bg-[#E8D5BB]/60 mt-1.5">
                      <div
                        className={`h-full ${isUrgent ? 'bg-[#6B1111]' : 'bg-[#C9A96E]'}`}
                        style={{ width: `${stockPct}%` }}
                      />
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <span className={`text-[10px] font-bold ${isUrgent ? 'text-[#6B1111]' : 'text-[#8B5E3C]'}`}>
                      {p.stock} left
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA */}
          <div className="px-5 py-3 border-t border-[#E8D5BB]/40">
            <Link
              href="/admin/inventory"
              className="block w-full text-center bg-[#1B3A2D] hover:bg-[#2a5040] text-white text-[10px] font-bold py-2 uppercase tracking-wide transition-colors"
            >
              Update Stock Levels
            </Link>
          </div>
        </div>
      </div>

      {/* ── Order status summary strip ── */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {[
          { label: 'Pending',    count: orders.filter(o=>o.status==='pending').length,   color: 'border-[#C9A96E]', bg: 'bg-[#F8EDD8]', text: 'text-[#8B5E3C]' },
          { label: 'Confirmed',  count: orders.filter(o=>o.status==='confirmed').length, color: 'border-[#1B3A2D]', bg: 'bg-[#e8f0eb]', text: 'text-[#1B3A2D]' },
          { label: 'Shipped',    count: orders.filter(o=>o.status==='shipped').length,   color: 'border-blue-300', bg: 'bg-blue-50',   text: 'text-blue-700' },
          { label: 'Delivered',  count: orders.filter(o=>o.status==='delivered').length, color: 'border-[#1B3A2D]', bg: 'bg-[#e8f0eb]', text: 'text-[#1B3A2D]' },
          { label: 'Cancelled',  count: orders.filter(o=>o.status==='cancelled').length, color: 'border-[#6B1111]', bg: 'bg-[#f8e8e8]', text: 'text-[#6B1111]' },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.06 }}
            className={`bg-white border-l-2 ${s.color} border border-[#E8D5BB]/60 px-4 py-3`}
          >
            <p className={`font-display text-[20px] font-bold ${s.text}`}>{s.count}</p>
            <p className="text-[10px] font-bold text-[#555] uppercase tracking-wide mt-0.5">{s.label}</p>
            <div className={`inline-block mt-1.5 px-1.5 py-0.5 text-[8px] font-bold uppercase ${s.bg} ${s.text}`}>
              Orders
            </div>
          </motion.div>
        ))}
      </div>

    </div>
  );
}
