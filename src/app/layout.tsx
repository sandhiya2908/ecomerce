import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import CartSidebar from '@/components/cart/CartSidebar';
import SearchModal from '@/components/search/SearchModal';
import { Toaster } from 'sonner';

export const metadata: Metadata = {
  title: {
    default: 'LUXE — Premium Multi-Category Marketplace',
    template: '%s | LUXE',
  },
  description: 'Discover luxury products across electronics, fashion, furniture, beauty & more. Premium quality, world-class brands, exceptional experience.',
  keywords: ['luxury shopping', 'premium marketplace', 'electronics', 'fashion', 'furniture', 'beauty', 'ecommerce'],
  authors: [{ name: 'LUXE Commerce' }],
  creator: 'LUXE Commerce',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://luxe.com',
    title: 'LUXE — Premium Multi-Category Marketplace',
    description: 'Shop premium products from the world\'s finest brands.',
    siteName: 'LUXE',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LUXE — Premium Multi-Category Marketplace',
    description: 'Shop premium products from the world\'s finest brands.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,900;1,400;1,700&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <CartSidebar />
        <SearchModal />
        <Toaster
          position="top-right"
          toastOptions={{
            style: { background: '#0f172a', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' },
          }}
        />
      </body>
    </html>
  );
}
