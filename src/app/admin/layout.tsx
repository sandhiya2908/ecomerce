'use client';

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import AdminSidebar from '@/components/admin/AdminSidebar';
import AdminTopbar from '@/components/admin/AdminTopbar';
import { useAdminGuard } from '@/hooks/useAdminGuard';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { isAdmin, isLoading } = useAdminGuard();

  // Sidebar collapsed state — persisted to localStorage
  const [collapsed, setCollapsed] = useState(false);

  // Whether the screen is desktop-wide (lg = 1024px+).
  // Starts false to avoid SSR/hydration mismatch; set correctly after mount.
  const [isDesktop, setIsDesktop] = useState(false);

  // Mobile overlay state
  const [mobileOpen, setMobileOpen] = useState(false);

  // On mount: read persisted collapsed preference and detect screen width
  useEffect(() => {
    const saved = localStorage.getItem('admin-sidebar-collapsed');
    if (saved === 'true') setCollapsed(true);

    const mq = window.matchMedia('(min-width: 1024px)');
    setIsDesktop(mq.matches);

    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Persist collapsed state
  const handleToggle = () => {
    setCollapsed(prev => {
      const next = !prev;
      localStorage.setItem('admin-sidebar-collapsed', String(next));
      return next;
    });
  };

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile overlay is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  // ── Loading state ────────────────────────────────────────────
  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#FBF5EE] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="animate-pulse">
            <path d="M12 2L22 12L12 22L2 12Z" fill="#C9A96E" stroke="#8B5E3C" strokeWidth="0.5" />
            <path d="M12 6L18 12L12 18L6 12Z" fill="#FBF5EE" />
          </svg>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8B5E3C]">
            Loading Admin…
          </p>
        </div>
      </div>
    );
  }

  // ── Not admin: render nothing while the guard redirects ─────
  if (!isAdmin) return null;

  // Sidebar pixel width — only applied as marginLeft on desktop
  const sidebarWidth = collapsed ? 56 : 220;
  const contentMargin = isDesktop ? sidebarWidth : 0;

  return (
    <div className="min-h-screen bg-[#FBF5EE]">

      {/* ── Fixed sidebar — desktop only ── */}
      {isDesktop && (
        <AdminSidebar collapsed={collapsed} onToggle={handleToggle} />
      )}

      {/* ── Mobile sidebar overlay ── */}
      <AnimatePresence>
        {mobileOpen && !isDesktop && (
          <>
            {/* Scrim */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/50 z-30"
              onClick={() => setMobileOpen(false)}
            />
            {/* Sidebar drawer */}
            <motion.div
              initial={{ x: -220 }}
              animate={{ x: 0 }}
              exit={{ x: -220 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="fixed top-0 left-0 h-screen z-40"
            >
              <AdminSidebar collapsed={false} onToggle={() => setMobileOpen(false)} />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── Top navigation bar ── */}
      <AdminTopbar
        sidebarCollapsed={collapsed}
        onMobileMenuToggle={() => setMobileOpen(o => !o)}
        mobileMenuOpen={mobileOpen}
      />

      {/* ── Page content — single render, margin driven by JS state ── */}
      <main
        className="pt-14 min-h-screen transition-[margin-left] duration-300"
        style={{ marginLeft: contentMargin }}
      >
        <div className="min-h-[calc(100vh-56px)] p-4 lg:p-6">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            {children}
          </motion.div>
        </div>
      </main>

    </div>
  );
}
