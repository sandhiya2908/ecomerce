'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, ShoppingCart, Heart, User, Menu, X, ChevronDown,
  Bell, Package, LogOut, Settings, LayoutDashboard
} from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useSearchStore } from '@/store/useSearchStore';
import { useAuthStore } from '@/store/useAuthStore';
import { CATEGORIES } from '@/lib/data/products';
import AnnouncementBar from './AnnouncementBar';

const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop', hasMega: true },
  { label: 'Collections', href: '/collections' },
  { label: 'New Arrivals', href: '/new-arrivals' },
  { label: 'Best Sellers', href: '/best-sellers' },
  { label: 'Deals', href: '/deals' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeMega, setActiveMega] = useState<string | null>(null);
  const [profileOpen, setProfileOpen] = useState(false);

  const cartCount = useCartStore(s => s.getItemCount());
  const wishlistCount = useWishlistStore(s => s.getCount());
  const { openSearch } = useSearchStore();
  const { user, isAuthenticated, logout } = useAuthStore();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <AnnouncementBar />

      {/* Main Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-400 ${
          isScrolled
            ? 'bg-white/96 backdrop-blur-xl shadow-[0_2px_20px_rgba(139,94,60,0.08)] border-b border-[#E8D8C4]/60'
            : 'bg-white border-b border-[#E8D8C4]/40'
        }`}
      >
        {/* Top row: Logo | Search | Actions */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 lg:h-[72px] gap-6">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#8B5E3C] to-[#D4AF37] flex items-center justify-center shadow-sm">
                <span className="text-white font-bold text-sm tracking-widest font-display">L</span>
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display text-lg font-bold text-[#1F1F1F] tracking-tight group-hover:text-[#8B5E3C] transition-colors">LUXE</span>
                <span className="text-[8px] tracking-[0.2em] text-[#8B5E3C] uppercase font-medium hidden sm:block">Premium Store</span>
              </div>
            </Link>

            {/* Desktop Search */}
            <button
              onClick={openSearch}
              className="hidden lg:flex items-center gap-3 flex-1 max-w-sm bg-[#FAF8F5] hover:bg-[#F5EFE6] text-[#777] rounded-full px-4 py-2.5 text-sm transition-all duration-200 border border-[#E8D8C4] hover:border-[#D4AF37]/50 group"
            >
              <Search size={15} className="text-[#8B5E3C] group-hover:text-[#D4AF37] transition-colors" />
              <span className="flex-1 text-left text-[#999] text-xs">Search for products...</span>
            </button>

            {/* Actions */}
            <div className="flex items-center gap-0.5">
              {/* Mobile search */}
              <button onClick={openSearch} className="lg:hidden p-2 text-[#555] hover:text-[#8B5E3C] hover:bg-[#FAF8F5] rounded-xl transition-colors">
                <Search size={19} />
              </button>

              {/* My Account */}
              <div className="relative hidden sm:block">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-1.5 p-2 text-[#555] hover:text-[#8B5E3C] hover:bg-[#FAF8F5] rounded-xl transition-colors"
                >
                  {user?.avatar
                    ? <img src={user.avatar} className="w-5 h-5 rounded-full object-cover" alt={user.name} />
                    : <User size={19} />
                  }
                  <span className="text-xs font-medium hidden xl:block">
                    {isAuthenticated ? user?.name?.split(' ')[0] : 'My Account'}
                  </span>
                </button>

                <AnimatePresence>
                  {profileOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.96 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 top-full mt-2 w-52 bg-white rounded-2xl shadow-xl border border-[#E8D8C4] py-2 z-50"
                    >
                      {isAuthenticated ? (
                        <>
                          <div className="px-4 py-3 border-b border-[#F5EFE6]">
                            <p className="font-semibold text-sm text-[#1F1F1F]">{user?.name}</p>
                            <p className="text-xs text-[#777] truncate mt-0.5">{user?.email}</p>
                          </div>
                          {[
                            { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
                            { href: '/dashboard/orders', icon: Package, label: 'My Orders' },
                            { href: '/dashboard/notifications', icon: Bell, label: 'Notifications' },
                            { href: '/dashboard/settings', icon: Settings, label: 'Settings' },
                          ].map(item => (
                            <Link key={item.href} href={item.href} onClick={() => setProfileOpen(false)}
                              className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#555] hover:bg-[#FAF8F5] hover:text-[#8B5E3C] transition-colors">
                              <item.icon size={14} className="text-[#8B5E3C]" />
                              {item.label}
                            </Link>
                          ))}
                          <div className="border-t border-[#F5EFE6] mt-1">
                            <button onClick={() => { logout(); setProfileOpen(false); }}
                              className="flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors w-full">
                              <LogOut size={14} /> Sign Out
                            </button>
                          </div>
                        </>
                      ) : (
                        <div className="px-4 py-3">
                          <p className="text-xs text-[#777] mb-3">Sign in to access your account</p>
                          <Link href="/auth/login" onClick={() => setProfileOpen(false)}
                            className="block w-full bg-[#8B5E3C] text-white text-center py-2 rounded-xl text-xs font-semibold hover:bg-[#7a5234] transition-colors">
                            Sign In
                          </Link>
                          <Link href="/auth/register" onClick={() => setProfileOpen(false)}
                            className="block w-full border border-[#E8D8C4] text-center py-2 rounded-xl text-xs font-medium mt-2 hover:bg-[#FAF8F5] transition-colors text-[#555]">
                            Create Account
                          </Link>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Wishlist */}
              <Link href="/wishlist" className="relative p-2 text-[#555] hover:text-[#8B5E3C] hover:bg-[#FAF8F5] rounded-xl transition-colors">
                <Heart size={19} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-[#D4AF37] text-white text-[9px] font-bold min-w-[16px] h-4 rounded-full flex items-center justify-center px-0.5 leading-none">
                    {wishlistCount > 99 ? '99+' : wishlistCount}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <button
                onClick={() => useCartStore.getState().openCart()}
                className="relative p-2 text-[#555] hover:text-[#8B5E3C] hover:bg-[#FAF8F5] rounded-xl transition-colors"
              >
                <ShoppingCart size={19} />
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 1.4 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-0.5 -right-0.5 bg-[#8B5E3C] text-white text-[9px] font-bold min-w-[16px] h-4 rounded-full flex items-center justify-center px-0.5 leading-none"
                  >
                    {cartCount > 99 ? '99+' : cartCount}
                  </motion.span>
                )}
                {cartCount > 0 && (
                  <span className="hidden xl:block text-[10px] text-[#8B5E3C] font-semibold absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap">
                    Cart
                  </span>
                )}
              </button>

              {/* Mobile menu */}
              <button
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                className="lg:hidden p-2 text-[#555] hover:text-[#8B5E3C] hover:bg-[#FAF8F5] rounded-xl transition-colors ml-1"
              >
                {isMobileOpen ? <X size={19} /> : <Menu size={19} />}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom nav row */}
        <div className="hidden lg:block border-t border-[#E8D8C4]/50 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <nav className="flex items-center justify-center gap-0">
              {NAV_ITEMS.map(item => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => item.hasMega && setActiveMega(item.label)}
                  onMouseLeave={() => setActiveMega(null)}
                >
                  <Link
                    href={item.href}
                    className={`flex items-center gap-1 px-4 py-3 text-xs font-semibold uppercase tracking-wider transition-all duration-200 border-b-2 ${
                      activeMega === item.label
                        ? 'text-[#8B5E3C] border-[#8B5E3C]'
                        : 'text-[#555] hover:text-[#8B5E3C] border-transparent hover:border-[#D4AF37]'
                    }`}
                  >
                    {item.label}
                    {item.hasMega && (
                      <ChevronDown size={11} className={`transition-transform duration-200 ${activeMega === item.label ? 'rotate-180' : ''}`} />
                    )}
                  </Link>
                </div>
              ))}
            </nav>
          </div>
        </div>

        {/* Mega Menu */}
        <AnimatePresence>
          {activeMega && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="absolute left-0 right-0 bg-white border-t border-[#E8D8C4]/50 shadow-2xl z-40"
              onMouseEnter={() => setActiveMega(activeMega)}
              onMouseLeave={() => setActiveMega(null)}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
                <div className="grid grid-cols-6 gap-4">
                  {CATEGORIES.slice(0, 12).map(cat => (
                    <Link
                      key={cat.id}
                      href={`/category/${cat.slug}`}
                      onClick={() => setActiveMega(null)}
                      className="group flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-[#FAF8F5] transition-colors text-center"
                    >
                      <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-[#E8D8C4] group-hover:border-[#D4AF37] transition-colors">
                        <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                      </div>
                      <span className="text-[11px] font-semibold text-[#555] group-hover:text-[#8B5E3C] transition-colors">{cat.name}</span>
                    </Link>
                  ))}
                </div>
                <div className="mt-5 pt-5 border-t border-[#E8D8C4]/50 flex gap-4">
                  <Link href="/shop" onClick={() => setActiveMega(null)} className="text-xs text-[#8B5E3C] font-semibold hover:text-[#D4AF37] transition-colors">View All Categories →</Link>
                  <Link href="/deals" onClick={() => setActiveMega(null)} className="text-xs text-[#8B5E3C] font-semibold hover:text-[#D4AF37] transition-colors">Today&apos;s Deals →</Link>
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
              className="lg:hidden overflow-hidden bg-white border-t border-[#E8D8C4]/50"
            >
              <div className="px-4 py-4 space-y-0.5">
                {NAV_ITEMS.map(item => (
                  <Link key={item.label} href={item.href} onClick={() => setIsMobileOpen(false)}
                    className="flex items-center py-3 px-3 text-sm font-medium text-[#555] hover:text-[#8B5E3C] hover:bg-[#FAF8F5] rounded-xl transition-colors">
                    {item.label}
                  </Link>
                ))}
                <div className="pt-3 border-t border-[#E8D8C4]/50 grid grid-cols-2 gap-2 mt-2">
                  {isAuthenticated ? (
                    <Link href="/dashboard" onClick={() => setIsMobileOpen(false)}
                      className="col-span-2 flex items-center justify-center gap-2 py-3 bg-[#8B5E3C] text-white rounded-xl text-sm font-semibold">
                      <User size={15} /> My Dashboard
                    </Link>
                  ) : (
                    <>
                      <Link href="/auth/login" onClick={() => setIsMobileOpen(false)}
                        className="flex items-center justify-center py-3 border border-[#E8D8C4] rounded-xl text-sm font-medium text-[#555]">Sign In</Link>
                      <Link href="/auth/register" onClick={() => setIsMobileOpen(false)}
                        className="flex items-center justify-center py-3 bg-[#8B5E3C] text-white rounded-xl text-sm font-semibold">Register</Link>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {profileOpen && <div className="fixed inset-0 z-40" onClick={() => setProfileOpen(false)} />}
    </>
  );
}
