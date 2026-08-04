'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShoppingCart, Heart, User, Menu, X, ChevronDown, Bell, Package, LogOut, Settings, LayoutDashboard } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useSearchStore } from '@/store/useSearchStore';
import { useAuthStore } from '@/store/useAuthStore';
import { CATEGORIES } from '@/lib/data/products';
import AnnouncementBar from './AnnouncementBar';

const NAV = [
  { label: 'Home',         href: '/' },
  { label: 'Shop',         href: '/shop', mega: true },
  { label: 'Categories',   href: '/shop', mega: true },
  { label: 'New Arrivals', href: '/new-arrivals' },
  { label: 'Best Sellers', href: '/best-sellers' },
  { label: 'Blog',         href: '/about' },
  { label: 'About Us',     href: '/about' },
  { label: 'Contact Us',   href: '/contact' },
];

export default function Header() {
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mega, setMega]             = useState<string|null>(null);
  const [profOpen, setProfOpen]     = useState(false);

  const cartCount     = useCartStore(s => s.getItemCount());
  const wishCount     = useWishlistStore(s => s.getCount());
  const { openSearch }= useSearchStore();
  const { user, isAuthenticated, logout } = useAuthStore();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', fn, { passive:true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <>
      <AnnouncementBar />
      <header className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${scrolled ? 'shadow-md' : 'border-b border-[#E8D5BB]/60'}`}>
        {/* ── TOP ROW ── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-4">
          {/* Search */}
          <button onClick={openSearch}
            className="hidden lg:flex items-center gap-2 border border-[#E8D5BB] bg-[#FBF5EE] px-3 py-2 text-[12px] text-[#999] w-52 hover:border-[#C9A96E] transition-colors">
            <Search size={13} className="text-[#8B5E3C]" />
            <span>Search for products...</span>
          </button>

          {/* Logo — center */}
          <div className="flex-1 flex justify-center">
            <Link href="/" className="flex flex-col items-center group">
              <div className="flex items-center gap-2">
                {/* Diamond logo like Sorcelain */}
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L22 12L12 22L2 12Z" fill="#C9A96E" stroke="#8B5E3C" strokeWidth="0.5"/>
                  <path d="M12 6L18 12L12 18L6 12Z" fill="#FBF5EE"/>
                </svg>
                <div>
                  <span className="font-display text-[20px] font-bold text-[#1a1a1a] tracking-wider leading-none block group-hover:text-[#8B5E3C] transition-colors">LUXE</span>
                  <span className="text-[7px] tracking-[0.3em] text-[#8B5E3C] uppercase font-bold block text-center">PREMIUM</span>
                </div>
              </div>
            </Link>
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-1">
            <button onClick={openSearch} className="lg:hidden p-2 text-[#555] hover:text-[#8B5E3C]"><Search size={18}/></button>

            {/* Account */}
            <div className="relative">
              <button onClick={() => setProfOpen(!profOpen)}
                className="hidden sm:flex items-center gap-1 p-2 text-[#555] hover:text-[#8B5E3C] transition-colors">
                <User size={18}/>
                <span className="text-[11px] font-bold hidden lg:block">{isAuthenticated ? user?.name?.split(' ')[0] : 'My Account'}</span>
              </button>
              <AnimatePresence>
                {profOpen && (
                  <motion.div initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} exit={{opacity:0,y:6}}
                    transition={{duration:0.14}}
                    className="absolute right-0 top-full mt-1 w-52 bg-white border border-[#E8D5BB] shadow-xl py-1.5 z-50">
                    {isAuthenticated ? (
                      <>
                        <div className="px-4 py-2.5 border-b border-[#F5EDE0]">
                          <p className="font-bold text-[12px] text-[#1a1a1a]">{user?.name}</p>
                          <p className="text-[10px] text-[#777] truncate">{user?.email}</p>
                        </div>
                        {[{href:'/dashboard',icon:LayoutDashboard,l:'Dashboard'},{href:'/dashboard/orders',icon:Package,l:'My Orders'},{href:'/dashboard/notifications',icon:Bell,l:'Notifications'},{href:'/dashboard/settings',icon:Settings,l:'Settings'}].map(it=>(
                          <Link key={it.href} href={it.href} onClick={()=>setProfOpen(false)}
                            className="flex items-center gap-2.5 px-4 py-2 text-[11px] text-[#555] hover:bg-[#FBF5EE] hover:text-[#8B5E3C] transition-colors">
                            <it.icon size={12} className="text-[#8B5E3C]"/> {it.l}
                          </Link>
                        ))}
                        <div className="border-t border-[#F5EDE0] mt-1">
                          <button onClick={()=>{logout();setProfOpen(false);}}
                            className="flex items-center gap-2.5 px-4 py-2 text-[11px] text-red-500 hover:bg-red-50 transition-colors w-full">
                            <LogOut size={12}/> Sign Out
                          </button>
                        </div>
                      </>
                    ) : (
                      <div className="px-4 py-3">
                        <p className="text-[11px] text-[#777] mb-2">Sign in to access your account</p>
                        <Link href="/auth/login" onClick={()=>setProfOpen(false)}
                          className="block w-full bg-[#8B5E3C] text-white text-center py-2 text-[11px] font-bold hover:bg-[#7a5234] transition-colors mb-1.5">Sign In</Link>
                        <Link href="/auth/register" onClick={()=>setProfOpen(false)}
                          className="block w-full border border-[#E8D5BB] text-center py-2 text-[11px] font-medium hover:bg-[#FBF5EE] transition-colors text-[#555]">Create Account</Link>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Wishlist */}
            <Link href="/wishlist" className="relative p-2 text-[#555] hover:text-[#8B5E3C] transition-colors">
              <Heart size={18}/>
              {wishCount>0 && <span className="absolute -top-0.5 -right-0.5 bg-[#C9A96E] text-white text-[8px] font-bold min-w-[14px] h-[14px] rounded-full flex items-center justify-center px-0.5">{wishCount}</span>}
              <span className="hidden lg:block text-[10px] font-bold text-center">Wishlist</span>
            </Link>

            {/* Cart */}
            <button onClick={() => useCartStore.getState().openCart()}
              className="relative p-2 text-[#555] hover:text-[#8B5E3C] transition-colors">
              <ShoppingCart size={18}/>
              {cartCount>0 && (
                <motion.span key={cartCount} initial={{scale:1.4}} animate={{scale:1}}
                  className="absolute -top-0.5 -right-0.5 bg-[#8B5E3C] text-white text-[8px] font-bold min-w-[14px] h-[14px] rounded-full flex items-center justify-center px-0.5">
                  {cartCount}
                </motion.span>
              )}
              <span className="hidden lg:block text-[10px] font-bold text-center">Cart / ₹{useCartStore.getState().getSubtotal().toLocaleString('en-IN')}</span>
            </button>

            <button onClick={()=>setMobileOpen(!mobileOpen)} className="lg:hidden p-2 text-[#555] hover:text-[#8B5E3C] ml-1">
              {mobileOpen ? <X size={18}/> : <Menu size={18}/>}
            </button>
          </div>
        </div>

        {/* ── NAV ROW ── */}
        <div className="hidden lg:block bg-[#1B3A2D]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <nav className="flex items-center justify-center">
              {NAV.map(item => (
                <div key={item.label} className="relative"
                  onMouseEnter={() => item.mega && setMega(item.label)}
                  onMouseLeave={() => setMega(null)}>
                  <Link href={item.href}
                    className="flex items-center gap-1 px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-white/85 hover:text-[#C9A96E] transition-colors border-b-2 border-transparent hover:border-[#C9A96E]">
                    {item.label}
                    {item.mega && <ChevronDown size={10} className={`transition-transform ${mega===item.label?'rotate-180':''}`}/>}
                  </Link>
                </div>
              ))}
            </nav>
          </div>
        </div>

        {/* Mega Menu */}
        <AnimatePresence>
          {mega && (
            <motion.div initial={{opacity:0,y:-6}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-6}}
              transition={{duration:0.16}}
              className="absolute left-0 right-0 bg-white border-t border-[#E8D5BB]/50 shadow-xl z-40"
              onMouseEnter={() => setMega(mega)} onMouseLeave={() => setMega(null)}>
              <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
                <div className="grid grid-cols-6 gap-3">
                  {CATEGORIES.slice(0, 12).map(cat => (
                    <Link key={cat.id} href={`/category/${cat.slug}`} onClick={() => setMega(null)}
                      className="group flex flex-col items-center gap-2 p-2 hover:bg-[#FBF5EE] transition-colors text-center">
                      <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#E8D5BB] group-hover:border-[#C9A96E] transition-colors">
                        <img src={cat.image} alt={cat.name} className="w-full h-full object-cover"/>
                      </div>
                      <span className="text-[10px] font-bold text-[#555] group-hover:text-[#8B5E3C] transition-colors">{cat.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}} exit={{opacity:0,height:0}}
              className="lg:hidden overflow-hidden bg-white border-t border-[#E8D5BB]/50">
              <div className="px-4 py-3 space-y-0.5">
                {NAV.map(item => (
                  <Link key={item.label} href={item.href} onClick={() => setMobileOpen(false)}
                    className="block py-2.5 px-3 text-[12px] font-bold text-[#555] hover:text-[#8B5E3C] hover:bg-[#FBF5EE] transition-colors uppercase tracking-wide">
                    {item.label}
                  </Link>
                ))}
                <div className="pt-3 border-t border-[#E8D5BB]/50 grid grid-cols-2 gap-2 mt-1">
                  <Link href="/auth/login" onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center py-2.5 border border-[#E8D5BB] text-[12px] font-bold text-[#555]">Sign In</Link>
                  <Link href="/auth/register" onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center py-2.5 bg-[#8B5E3C] text-white text-[12px] font-bold">Register</Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      {profOpen && <div className="fixed inset-0 z-40" onClick={() => setProfOpen(false)}/>}
    </>
  );
}
