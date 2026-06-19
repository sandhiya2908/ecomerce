'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, ShoppingCart, Heart, User, Menu, X, ChevronDown,
  MapPin, Bell, Package, LogOut, Settings, LayoutDashboard
} from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useSearchStore } from '@/store/useSearchStore';
import { useAuthStore } from '@/store/useAuthStore';
import { CATEGORIES } from '@/lib/data/products';
import AnnouncementBar from './AnnouncementBar';

const NAV_ITEMS = [
  { label: 'Collections', href: '/collections', hasMega: true },
  { label: 'Shop', href: '/shop', hasMega: false },
  { label: 'Deals', href: '/deals', hasMega: false },
  { label: 'About', href: '/about', hasMega: false },
  { label: 'Contact', href: '/contact', hasMega: false },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeMega, setActiveMega] = useState<string | null>(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const cartCount = useCartStore(s => s.getItemCount());
  const wishlistCount = useWishlistStore(s => s.getCount());
  const { openSearch } = useSearchStore();
  const { user, isAuthenticated, logout } = useAuthStore();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <AnnouncementBar />
      <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-lg shadow-sm border-b border-gray-100' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 shrink-0">
              <div className="w-8 h-8 bg-[#0f172a] rounded-sm flex items-center justify-center">
                <span className="text-white font-bold text-sm tracking-wider">L</span>
              </div>
              <span className="font-display text-xl font-bold text-[#0f172a] tracking-tight">LUXE</span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {NAV_ITEMS.map((item) => (
                <div key={item.label} className="relative" onMouseEnter={() => item.hasMega && setActiveMega(item.label)} onMouseLeave={() => setActiveMega(null)}>
                  <Link
                    href={item.href}
                    className={`flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors rounded-lg ${activeMega === item.label ? 'text-[#10b981] bg-emerald-50' : 'text-gray-700 hover:text-[#0f172a] hover:bg-gray-50'}`}
                  >
                    {item.label}
                    {item.hasMega && <ChevronDown size={14} className={`transition-transform duration-200 ${activeMega === item.label ? 'rotate-180' : ''}`} />}
                  </Link>
                </div>
              ))}
            </nav>

            {/* Desktop Search */}
            <button
              onClick={openSearch}
              className="hidden lg:flex items-center gap-3 bg-gray-50 hover:bg-gray-100 text-gray-500 rounded-full px-4 py-2.5 text-sm transition-all duration-200 min-w-[220px] border border-gray-200 hover:border-gray-300"
            >
              <Search size={16} />
              <span>Search products...</span>
            </button>

            {/* Actions */}
            <div className="flex items-center gap-1">
              <button onClick={openSearch} className="lg:hidden p-2.5 text-gray-700 hover:text-[#0f172a] hover:bg-gray-100 rounded-full transition-colors">
                <Search size={20} />
              </button>
              <Link href="/wishlist" className="relative p-2.5 text-gray-700 hover:text-[#0f172a] hover:bg-gray-100 rounded-full transition-colors">
                <Heart size={20} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[10px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center min-w-[18px] h-[18px] px-0.5">
                    {wishlistCount > 99 ? '99+' : wishlistCount}
                  </span>
                )}
              </Link>
              <button
                onClick={() => useCartStore.getState().openCart()}
                className="relative p-2.5 text-gray-700 hover:text-[#0f172a] hover:bg-gray-100 rounded-full transition-colors"
              >
                <ShoppingCart size={20} />
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 1.5 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-0.5 -right-0.5 bg-[#10b981] text-white text-[10px] font-bold rounded-full flex items-center justify-center min-w-[18px] h-[18px] px-0.5"
                  >
                    {cartCount > 99 ? '99+' : cartCount}
                  </motion.span>
                )}
              </button>

              {/* Profile */}
              <div className="relative">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="p-2.5 text-gray-700 hover:text-[#0f172a] hover:bg-gray-100 rounded-full transition-colors"
                >
                  {user?.avatar ? (
                    <img src={user.avatar} className="w-5 h-5 rounded-full" alt={user.name} />
                  ) : (
                    <User size={20} />
                  )}
                </button>
                <AnimatePresence>
                  {profileOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 top-full mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50"
                    >
                      {isAuthenticated ? (
                        <>
                          <div className="px-4 py-3 border-b border-gray-100">
                            <p className="font-semibold text-sm text-gray-900">{user?.name}</p>
                            <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                          </div>
                          <Link href="/dashboard" className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors" onClick={() => setProfileOpen(false)}>
                            <LayoutDashboard size={15} /> Dashboard
                          </Link>
                          <Link href="/dashboard/orders" className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors" onClick={() => setProfileOpen(false)}>
                            <Package size={15} /> My Orders
                          </Link>
                          <Link href="/dashboard/notifications" className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors" onClick={() => setProfileOpen(false)}>
                            <Bell size={15} /> Notifications
                          </Link>
                          <Link href="/dashboard/settings" className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors" onClick={() => setProfileOpen(false)}>
                            <Settings size={15} /> Settings
                          </Link>
                          <div className="border-t border-gray-100 mt-1">
                            <button onClick={() => { logout(); setProfileOpen(false); }} className="flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors w-full">
                              <LogOut size={15} /> Sign Out
                            </button>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="px-4 py-3">
                            <p className="text-sm text-gray-500 mb-3">Sign in to access your account</p>
                            <Link href="/auth/login" className="block w-full bg-[#0f172a] text-white text-center py-2 rounded-xl text-sm font-medium hover:bg-[#1e293b] transition-colors" onClick={() => setProfileOpen(false)}>
                              Sign In
                            </Link>
                            <Link href="/auth/register" className="block w-full border border-gray-200 text-center py-2 rounded-xl text-sm font-medium mt-2 hover:bg-gray-50 transition-colors" onClick={() => setProfileOpen(false)}>
                              Create Account
                            </Link>
                          </div>
                        </>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Mobile menu */}
              <button onClick={() => setIsMobileOpen(!isMobileOpen)} className="lg:hidden p-2.5 text-gray-700 hover:bg-gray-100 rounded-full transition-colors ml-1">
                {isMobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mega Menu */}
        <AnimatePresence>
          {activeMega && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute left-0 right-0 bg-white border-t border-gray-100 shadow-2xl z-40"
              onMouseEnter={() => setActiveMega(activeMega)}
              onMouseLeave={() => setActiveMega(null)}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
                <div className="grid grid-cols-6 gap-4">
                  {CATEGORIES.slice(0, 12).map((cat) => (
                    <Link
                      key={cat.id}
                      href={`/category/${cat.slug}`}
                      className="group flex flex-col items-center gap-3 p-4 rounded-xl hover:bg-gray-50 transition-colors text-center"
                      onClick={() => setActiveMega(null)}
                    >
                      <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-gray-100 group-hover:border-[#10b981] transition-colors">
                        <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                      </div>
                      <span className="text-xs font-medium text-gray-700 group-hover:text-[#0f172a] transition-colors">{cat.name}</span>
                    </Link>
                  ))}
                </div>
                <div className="mt-6 pt-6 border-t border-gray-100 flex gap-4">
                  <Link href="/shop" className="text-sm text-[#10b981] font-medium hover:underline" onClick={() => setActiveMega(null)}>
                    View All Categories →
                  </Link>
                  <Link href="/deals" className="text-sm text-[#10b981] font-medium hover:underline" onClick={() => setActiveMega(null)}>
                    Today's Deals →
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden overflow-hidden bg-white border-t border-gray-100"
            >
              <div className="px-4 py-4 space-y-1">
                {NAV_ITEMS.map((item) => (
                  <Link key={item.label} href={item.href} className="flex items-center justify-between py-3 px-3 text-gray-700 hover:text-[#0f172a] hover:bg-gray-50 rounded-lg transition-colors font-medium" onClick={() => setIsMobileOpen(false)}>
                    {item.label}
                  </Link>
                ))}
                <div className="pt-4 border-t border-gray-100 grid grid-cols-2 gap-2">
                  {isAuthenticated ? (
                    <Link href="/dashboard" className="flex items-center justify-center gap-2 py-2.5 bg-[#0f172a] text-white rounded-xl text-sm font-medium" onClick={() => setIsMobileOpen(false)}>
                      <User size={16} /> Dashboard
                    </Link>
                  ) : (
                    <>
                      <Link href="/auth/login" className="flex items-center justify-center py-2.5 border border-gray-200 rounded-xl text-sm font-medium" onClick={() => setIsMobileOpen(false)}>Sign In</Link>
                      <Link href="/auth/register" className="flex items-center justify-center py-2.5 bg-[#0f172a] text-white rounded-xl text-sm font-medium" onClick={() => setIsMobileOpen(false)}>Register</Link>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Overlay for dropdown close */}
      {profileOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setProfileOpen(false)} />
      )}
    </>
  );
}
