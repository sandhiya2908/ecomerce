'use client';

import { usePathname } from 'next/navigation';
import Header from './Header';
import Footer from './Footer';
import CartSidebar from '@/components/cart/CartSidebar';
import SearchModal from '@/components/search/SearchModal';

/**
 * Renders the customer-facing chrome (Header, Footer, CartSidebar, SearchModal)
 * only on non-admin routes. Admin routes get their own layout shell.
 */
export default function CustomerShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith('/admin');

  if (isAdmin) {
    // Admin layout handles its own shell — render children bare
    return <>{children}</>;
  }

  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <CartSidebar />
      <SearchModal />
    </>
  );
}
