'use client';

import React from 'react';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Package,
  Tags,
  Bookmark,
  ShoppingBag,
  Users,
  Star,
  Image,
  Zap,
  BarChart2,
  CreditCard,
  Truck,
  Settings,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  LogOut,
  ExternalLink,
} from 'lucide-react';
import { useAdminAuthStore } from '@/store/useAdminAuthStore';
import { useRouter } from 'next/navigation';

// ── Nav structure ────────────────────────────────────────────
interface NavItem {
  label: string;
  href?: string;
  icon: React.ElementType;
  children?: { label: string; href: string }[];
}

const NAV_GROUPS: { title: string; items: NavItem[] }[] = [
  {
    title: 'Overview',
    items: [
      { label: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
      { label: 'Analytics', href: '/admin/analytics', icon: BarChart2 },
    ],
  },
  {
    title: 'Catalogue',
    items: [
      {
        label: 'Products',
        icon: Package,
        children: [
          { label: 'All Products', href: '/admin/products' },
          { label: 'Add Product', href: '/admin/products/new' },
          { label: 'Inventory', href: '/admin/inventory' },
        ],
      },
      { label: 'Categories', href: '/admin/categories', icon: Tags },
      { label: 'Brands', href: '/admin/brands', icon: Bookmark },
    ],
  },
  {
    title: 'Sales',
    items: [
      { label: 'Orders', href: '/admin/orders', icon: ShoppingBag },
      { label: 'Customers', href: '/admin/customers', icon: Users },
      { label: 'Reviews', href: '/admin/reviews', icon: Star },
      { label: 'Payments', href: '/admin/payments', icon: CreditCard },
    ],
  },
  {
    title: 'Marketing',
    items: [
      { label: 'Banners & Sliders', href: '/admin/banners', icon: Image },
      {
        label: 'Offers',
        icon: Zap,
        children: [
          { label: 'Flash Sale', href: '/admin/offers/flash-sale' },
          { label: 'Coupons', href: '/admin/offers/coupons' },
          { label: 'Discounts', href: '/admin/offers/discounts' },
        ],
      },
    ],
  },
  {
    title: 'Configuration',
    items: [
      { label: 'Shipping', href: '/admin/settings?tab=shipping', icon: Truck },
      { label: 'Settings', href: '/admin/settings', icon: Settings },
    ],
  },
];

// ── Props ────────────────────────────────────────────────────
interface AdminSidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

// ── Single nav item renderer ─────────────────────────────────
function NavLeaf({
  label,
  href,
  icon: Icon,
  active,
  collapsed,
}: {
  label: string;
  href: string;
  icon: React.ElementType;
  active: boolean;
  collapsed: boolean;
}) {
  return (
    <Link
      href={href}
      title={collapsed ? label : undefined}
      className={`
        flex items-center gap-3 px-3 py-2 text-[11px] font-bold uppercase tracking-wide
        transition-all duration-150 group relative
        ${active
          ? 'bg-[#8B5E3C] text-white border-l-2 border-[#C9A96E]'
          : 'text-white/65 hover:bg-white/10 hover:text-white border-l-2 border-transparent'
        }
      `}
    >
      <Icon size={14} className="shrink-0" />
      {!collapsed && <span className="truncate">{label}</span>}
      {/* Tooltip when collapsed */}
      {collapsed && (
        <span className="
          absolute left-full ml-2 px-2 py-1 bg-[#1a1a1a] text-white text-[10px]
          font-bold whitespace-nowrap opacity-0 group-hover:opacity-100
          pointer-events-none transition-opacity duration-150 z-50
        ">
          {label}
        </span>
      )}
    </Link>
  );
}

// ── Collapsible group item ───────────────────────────────────
function NavGroup({
  item,
  collapsed,
  pathname,
}: {
  item: NavItem;
  collapsed: boolean;
  pathname: string;
}) {
  const isChildActive = item.children?.some(c => pathname.startsWith(c.href)) ?? false;
  const [open, setOpen] = useState(isChildActive);
  const Icon = item.icon;

  if (!item.children) {
    return (
      <NavLeaf
        label={item.label}
        href={item.href!}
        icon={Icon}
        active={pathname === item.href || pathname.startsWith(item.href + '/')}
        collapsed={collapsed}
      />
    );
  }

  return (
    <div>
      <button
        onClick={() => !collapsed && setOpen(o => !o)}
        title={collapsed ? item.label : undefined}
        className={`
          w-full flex items-center gap-3 px-3 py-2 text-[11px] font-bold uppercase tracking-wide
          transition-all duration-150 group relative
          ${isChildActive
            ? 'text-white bg-white/10 border-l-2 border-[#C9A96E]'
            : 'text-white/65 hover:bg-white/10 hover:text-white border-l-2 border-transparent'
          }
        `}
      >
        <Icon size={14} className="shrink-0" />
        {!collapsed && (
          <>
            <span className="flex-1 text-left truncate">{item.label}</span>
            <ChevronDown
              size={12}
              className={`shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
            />
          </>
        )}
        {collapsed && (
          <span className="
            absolute left-full ml-2 px-2 py-1 bg-[#1a1a1a] text-white text-[10px]
            font-bold whitespace-nowrap opacity-0 group-hover:opacity-100
            pointer-events-none transition-opacity duration-150 z-50
          ">
            {item.label}
          </span>
        )}
      </button>

      <AnimatePresence initial={false}>
        {open && !collapsed && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="pl-[34px] border-l border-white/10 ml-[22px]">
              {item.children.map(child => (
                <Link
                  key={child.href}
                  href={child.href}
                  className={`
                    block py-1.5 text-[10px] font-bold uppercase tracking-wide transition-colors
                    ${pathname.startsWith(child.href)
                      ? 'text-[#C9A96E]'
                      : 'text-white/50 hover:text-white'
                    }
                  `}
                >
                  {child.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Main sidebar ─────────────────────────────────────────────
export default function AdminSidebar({ collapsed, onToggle }: AdminSidebarProps) {
  const pathname = usePathname();
  const { admin, adminLogout } = useAdminAuthStore();
  const router = useRouter();

  const handleLogout = () => {
    adminLogout();                  // clears admin-auth-store only
    router.replace('/admin-login');
  };

  return (
    <aside
      className={`
        fixed top-0 left-0 h-screen flex flex-col z-40
        bg-[#1B3A2D] transition-all duration-300
        ${collapsed ? 'w-[56px]' : 'w-[220px]'}
      `}
    >
      {/* ── Logo ── */}
      <div className={`
        flex items-center border-b border-white/10 shrink-0
        ${collapsed ? 'justify-center h-14 px-0' : 'justify-between h-14 px-4'}
      `}>
        {!collapsed && (
          <Link href="/" className="flex items-center gap-2 group">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L22 12L12 22L2 12Z" fill="#C9A96E" stroke="#8B5E3C" strokeWidth="0.5" />
              <path d="M12 6L18 12L12 18L6 12Z" fill="#1B3A2D" />
            </svg>
            <div>
              <span className="font-display text-[14px] font-bold tracking-wider text-white leading-none block group-hover:text-[#C9A96E] transition-colors">
                LUXE
              </span>
              <span className="text-[7px] tracking-[0.25em] text-[#C9A96E]/70 uppercase font-bold">
                Admin
              </span>
            </div>
          </Link>
        )}

        {collapsed && (
          <Link href="/" title="LUXE">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L22 12L12 22L2 12Z" fill="#C9A96E" stroke="#8B5E3C" strokeWidth="0.5" />
              <path d="M12 6L18 12L12 18L6 12Z" fill="#1B3A2D" />
            </svg>
          </Link>
        )}

        {/* Collapse toggle — only visible when expanded */}
        {!collapsed && (
          <button
            onClick={onToggle}
            className="w-6 h-6 flex items-center justify-center text-white/40 hover:text-white transition-colors"
            title="Collapse sidebar"
          >
            <ChevronLeft size={14} />
          </button>
        )}
      </div>

      {/* ── Expand toggle when collapsed ── */}
      {collapsed && (
        <button
          onClick={onToggle}
          className="flex items-center justify-center h-8 w-full text-white/40 hover:text-white hover:bg-white/10 transition-colors border-b border-white/10"
          title="Expand sidebar"
        >
          <ChevronRight size={14} />
        </button>
      )}

      {/* ── Navigation ── */}
      <nav className="flex-1 overflow-y-auto overflow-x-hidden py-3 no-scrollbar">
        {NAV_GROUPS.map(group => (
          <div key={group.title} className="mb-4">
            {/* Group title — hidden when collapsed */}
            {!collapsed && (
              <p className="px-4 mb-1 text-[9px] font-bold uppercase tracking-[0.2em] text-[#C9A96E]/50">
                {group.title}
              </p>
            )}
            {collapsed && (
              <div className="mx-3 mb-1 border-t border-white/10" />
            )}
            <div className="space-y-0.5">
              {group.items.map(item => (
                <NavGroup
                  key={item.label}
                  item={item}
                  collapsed={collapsed}
                  pathname={pathname}
                />
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* ── User profile strip ── */}
      <div className="shrink-0 border-t border-white/10">
        {/* View storefront link */}
        <Link
          href="/"
          target="_blank"
          title={collapsed ? 'View Storefront' : undefined}
          className={`
            flex items-center gap-3 px-3 py-2.5 text-[10px] font-bold uppercase tracking-wide
            text-white/40 hover:text-white hover:bg-white/10 transition-colors
          `}
        >
          <ExternalLink size={13} className="shrink-0" />
          {!collapsed && <span>View Storefront</span>}
        </Link>

        {/* User row */}
        <div className={`flex items-center gap-2.5 px-3 py-3 border-t border-white/10 ${collapsed ? 'justify-center' : ''}`}>
          <div className="w-7 h-7 bg-[#8B5E3C] shrink-0 flex items-center justify-center">
            {admin?.avatar ? (
              <img src={admin.avatar} alt={admin.name} className="w-full h-full object-cover" />
            ) : (
              <span className="text-white text-[11px] font-bold">
                {admin?.name?.[0]?.toUpperCase() ?? 'A'}
              </span>
            )}
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-[11px] font-bold text-white truncate">{admin?.name ?? 'Admin'}</p>
              <p className="text-[9px] text-white/40 truncate">{admin?.email ?? ''}</p>
            </div>
          )}
          {!collapsed && (
            <button
              onClick={handleLogout}
              title="Sign out"
              className="text-white/30 hover:text-red-400 transition-colors ml-auto"
            >
              <LogOut size={13} />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}
