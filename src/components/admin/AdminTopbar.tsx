'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Bell,
  ChevronRight,
  Menu,
  X,
  LogOut,
  User,
  ExternalLink,
  Settings,
  Package,
  ShoppingBag,
  Star,
  AlertTriangle,
} from 'lucide-react';
import { useAdminAuthStore } from '@/store/useAdminAuthStore';

// ── Breadcrumb config ────────────────────────────────────────
const ROUTE_LABELS: Record<string, string> = {
  admin: 'Admin',
  dashboard: 'Dashboard',
  products: 'Products',
  new: 'Add Product',
  categories: 'Categories',
  brands: 'Brands',
  orders: 'Orders',
  customers: 'Customers',
  reviews: 'Reviews',
  payments: 'Payments',
  banners: 'Banners & Sliders',
  offers: 'Offers',
  'flash-sale': 'Flash Sale',
  coupons: 'Coupons',
  discounts: 'Discounts',
  inventory: 'Inventory',
  analytics: 'Analytics',
  shipping: 'Shipping',
  settings: 'Settings',
};

function useBreadcrumbs() {
  const pathname = usePathname();
  const segments = pathname.split('/').filter(Boolean);
  return segments.map((seg, i) => ({
    label: ROUTE_LABELS[seg] ?? seg.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
    href: '/' + segments.slice(0, i + 1).join('/'),
    isLast: i === segments.length - 1,
  }));
}

// ── Mock notifications ───────────────────────────────────────
const NOTIFICATIONS = [
  {
    id: '1',
    icon: ShoppingBag,
    color: 'text-[#8B5E3C]',
    bg: 'bg-[#F8EDD8]',
    title: 'New order received',
    body: 'Order #ORD-00291 · ₹34,999',
    time: '2 min ago',
    unread: true,
  },
  {
    id: '2',
    icon: AlertTriangle,
    color: 'text-[#6B1111]',
    bg: 'bg-[#f8e8e8]',
    title: 'Low stock alert',
    body: 'Nordic Sofa — only 3 left',
    time: '18 min ago',
    unread: true,
  },
  {
    id: '3',
    icon: Star,
    color: 'text-[#C9A96E]',
    bg: 'bg-[#FBF5EE]',
    title: 'New review posted',
    body: 'Sony WH-1000XM5 — 5 stars',
    time: '1 hr ago',
    unread: false,
  },
  {
    id: '4',
    icon: Package,
    color: 'text-[#1B3A2D]',
    bg: 'bg-[#e8f0eb]',
    title: 'Order delivered',
    body: 'Order #ORD-00288 delivered',
    time: '3 hr ago',
    unread: false,
  },
];

// ── Quick-search suggestions ─────────────────────────────────
const QUICK_LINKS = [
  { label: 'Add Product', href: '/admin/products/new' },
  { label: 'View Orders', href: '/admin/orders' },
  { label: 'Manage Coupons', href: '/admin/offers/coupons' },
  { label: 'Banners', href: '/admin/banners' },
  { label: 'Settings', href: '/admin/settings' },
];

// ── Props ────────────────────────────────────────────────────
interface AdminTopbarProps {
  sidebarCollapsed: boolean;
  onMobileMenuToggle: () => void;
  mobileMenuOpen: boolean;
}

export default function AdminTopbar({
  sidebarCollapsed,
  onMobileMenuToggle,
  mobileMenuOpen,
}: AdminTopbarProps) {
  const breadcrumbs = useBreadcrumbs();
  const { admin, adminLogout } = useAdminAuthStore();
  const router = useRouter();

  const handleLogout = () => {
    adminLogout();                  // clears admin-auth-store only
    router.replace('/admin-login');
  };

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const searchRef = useRef<HTMLInputElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const unreadCount = NOTIFICATIONS.filter(n => n.unread).length;

  // Focus search input when opened
  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const filteredLinks = searchQuery
    ? QUICK_LINKS.filter(l => l.label.toLowerCase().includes(searchQuery.toLowerCase()))
    : QUICK_LINKS;

  return (
    <header
      className="
        fixed top-0 right-0 z-30 h-14 bg-[#0A1A0A] border-b border-white/10
        flex items-center gap-4 px-4 transition-all duration-300
      "
      style={{ left: sidebarCollapsed ? 56 : 220 }}
    >
      {/* Mobile hamburger */}
      <button
        onClick={onMobileMenuToggle}
        className="lg:hidden p-1.5 text-white/50 hover:text-white transition-colors"
      >
        {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
      </button>

      {/* ── Breadcrumbs ── */}
      <nav className="hidden sm:flex items-center gap-1 flex-1 min-w-0">
        {breadcrumbs.map((crumb, i) => (
          <div key={crumb.href} className="flex items-center gap-1 min-w-0">
            {i > 0 && <ChevronRight size={10} className="text-white/25 shrink-0" />}
            {crumb.isLast ? (
              <span className="text-[11px] font-bold text-white/80 uppercase tracking-wide truncate">
                {crumb.label}
              </span>
            ) : (
              <Link
                href={crumb.href}
                className="text-[11px] font-bold text-white/35 hover:text-[#C9A96E] uppercase tracking-wide transition-colors truncate"
              >
                {crumb.label}
              </Link>
            )}
          </div>
        ))}
      </nav>

      {/* ── Right actions ── */}
      <div className="flex items-center gap-2 ml-auto shrink-0">

        {/* Search */}
        <div className="relative">
          <button
            onClick={() => setSearchOpen(o => !o)}
            className={`
              flex items-center gap-2 border text-[11px] px-3 py-1.5 transition-all duration-200
              ${searchOpen
                ? 'border-[#C9A96E] bg-white/10 text-white'
                : 'border-white/15 text-white/45 hover:border-white/30 hover:text-white/70'
              }
            `}
          >
            <Search size={12} />
            <span className="hidden md:block">Quick search…</span>
          </button>

          <AnimatePresence>
            {searchOpen && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.97 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-full mt-2 w-72 bg-white border border-[#E8D5BB] shadow-xl z-50"
              >
                {/* Input */}
                <div className="flex items-center gap-2 px-3 py-2.5 border-b border-[#E8D5BB]">
                  <Search size={13} className="text-[#8B5E3C] shrink-0" />
                  <input
                    ref={searchRef}
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder="Search pages, products…"
                    className="flex-1 text-[12px] text-[#1a1a1a] placeholder-[#888] bg-transparent outline-none"
                  />
                  {searchQuery && (
                    <button onClick={() => setSearchQuery('')} className="text-[#888] hover:text-[#555]">
                      <X size={11} />
                    </button>
                  )}
                </div>

                {/* Suggestions */}
                <div className="py-1">
                  <p className="px-3 py-1 text-[9px] font-bold uppercase tracking-[0.15em] text-[#888]">
                    {searchQuery ? 'Results' : 'Quick links'}
                  </p>
                  {filteredLinks.length > 0 ? (
                    filteredLinks.map(link => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
                        className="flex items-center gap-2.5 px-3 py-2 text-[11px] text-[#555] hover:bg-[#FBF5EE] hover:text-[#8B5E3C] transition-colors"
                      >
                        <ChevronRight size={10} className="text-[#C9A96E]" />
                        {link.label}
                      </Link>
                    ))
                  ) : (
                    <p className="px-3 py-3 text-[11px] text-[#888]">No results for "{searchQuery}"</p>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Backdrop */}
          {searchOpen && (
            <div className="fixed inset-0 z-40" onClick={() => { setSearchOpen(false); setSearchQuery(''); }} />
          )}
        </div>

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => { setNotifOpen(o => !o); setProfileOpen(false); }}
            className={`
              relative p-2 transition-colors
              ${notifOpen ? 'text-[#C9A96E]' : 'text-white/45 hover:text-white/80'}
            `}
          >
            <Bell size={16} />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-[14px] h-[14px] bg-[#6B1111] text-white text-[8px] font-bold flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          <AnimatePresence>
            {notifOpen && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-full mt-2 w-80 bg-white border border-[#E8D5BB] shadow-xl z-50"
              >
                {/* Header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-[#E8D5BB]">
                  <p className="text-[11px] font-bold uppercase tracking-wide text-[#1a1a1a]">
                    Notifications
                  </p>
                  {unreadCount > 0 && (
                    <span className="text-[9px] font-bold text-[#8B5E3C] bg-[#F8EDD8] px-2 py-0.5">
                      {unreadCount} New
                    </span>
                  )}
                </div>

                {/* Items */}
                <div className="divide-y divide-[#F5EDE0]">
                  {NOTIFICATIONS.map(notif => {
                    const Icon = notif.icon;
                    return (
                      <div
                        key={notif.id}
                        className={`flex gap-3 px-4 py-3 transition-colors hover:bg-[#FBF5EE] ${notif.unread ? 'bg-[#FBF5EE]/50' : ''}`}
                      >
                        <div className={`w-8 h-8 shrink-0 flex items-center justify-center ${notif.bg}`}>
                          <Icon size={14} className={notif.color} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className={`text-[11px] font-bold text-[#1a1a1a] ${notif.unread ? '' : 'opacity-60'}`}>
                            {notif.title}
                          </p>
                          <p className="text-[10px] text-[#888] truncate">{notif.body}</p>
                          <p className="text-[9px] text-[#aaa] mt-0.5">{notif.time}</p>
                        </div>
                        {notif.unread && (
                          <div className="w-1.5 h-1.5 bg-[#8B5E3C] rounded-full shrink-0 mt-1.5" />
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Footer */}
                <div className="px-4 py-2.5 border-t border-[#E8D5BB]">
                  <button className="text-[10px] font-bold text-[#8B5E3C] hover:text-[#C9A96E] uppercase tracking-wide transition-colors">
                    Mark all as read
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Profile */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => { setProfileOpen(o => !o); setNotifOpen(false); }}
            className="flex items-center gap-2 group"
          >
            <div className="w-7 h-7 bg-[#8B5E3C] flex items-center justify-center">
              {admin?.avatar ? (
                <img src={admin.avatar} alt={admin.name} className="w-full h-full object-cover" />
              ) : (
                <span className="text-white text-[11px] font-bold">
                  {admin?.name?.[0]?.toUpperCase() ?? 'A'}
                </span>
              )}
            </div>
            <div className="hidden md:block text-left">
              <p className="text-[11px] font-bold text-white/80 leading-none">
                {admin?.name?.split(' ')[0] ?? 'Admin'}
              </p>
              <p className="text-[9px] text-white/35 mt-0.5">Administrator</p>
            </div>
          </button>

          <AnimatePresence>
            {profileOpen && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-full mt-2 w-56 bg-white border border-[#E8D5BB] shadow-xl z-50"
              >
                {/* User info */}
                <div className="px-4 py-3 border-b border-[#F5EDE0] bg-[#FBF5EE]">
                  <p className="text-[12px] font-bold text-[#1a1a1a]">{admin?.name ?? 'Admin'}</p>
                  <p className="text-[10px] text-[#888] truncate">{admin?.email ?? ''}</p>
                  <span className="inline-block mt-1.5 text-[8px] font-bold uppercase tracking-[0.15em] bg-[#1B3A2D] text-[#C9A96E] px-2 py-0.5">
                    Administrator
                  </span>
                </div>

                {/* Links */}
                {[
                  { href: '/admin/settings', icon: Settings, label: 'Admin Settings' },
                  { href: '/dashboard', icon: User, label: 'My Account' },
                  { href: '/', icon: ExternalLink, label: 'View Storefront' },
                ].map(item => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2.5 text-[11px] text-[#555] hover:bg-[#FBF5EE] hover:text-[#8B5E3C] transition-colors"
                  >
                    <item.icon size={12} className="text-[#8B5E3C]" />
                    {item.label}
                  </Link>
                ))}

                {/* Logout */}
                <div className="border-t border-[#F5EDE0]">
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2.5 px-4 py-2.5 text-[11px] text-[#6B1111] hover:bg-red-50 transition-colors w-full"
                  >
                    <LogOut size={12} />
                    Sign Out
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
