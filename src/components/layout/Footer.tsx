'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';

const FOOTER_LINKS = {
  Shop: [
    { label: 'All Products', href: '/shop' },
    { label: 'New Arrivals', href: '/new-arrivals' },
    { label: 'Best Sellers', href: '/best-sellers' },
    { label: 'Sale & Deals', href: '/deals' },
    { label: 'Collections', href: '/collections' },
  ],
  Help: [
    { label: 'FAQs', href: '/faq' },
    { label: 'Shipping & Delivery', href: '/shipping' },
    { label: 'Returns & Refunds', href: '/returns' },
    { label: 'Track Your Order', href: '/track-order' },
    { label: 'Contact Us', href: '/contact' },
  ],
  About: [
    { label: 'Our Story', href: '/about' },
    { label: 'Ingredients', href: '/about' },
    { label: 'Sustainability', href: '/about' },
    { label: 'Careers', href: '/careers' },
    { label: 'Blog', href: '/blog' },
  ],
};

const SOCIAL = [
  { char: 'f', label: 'Facebook', href: '#' },
  { char: 'tt', label: 'TikTok', href: '#' },
  { char: 'P', label: 'Pinterest', href: '#' },
  { char: 'in', label: 'Instagram', href: '#' },
];

const PAYMENT = ['VISA', 'MC', 'AMEX', 'PayPal', 'UPI', 'COD'];

export default function Footer() {
  return (
    <footer className="bg-[#1F1F1F] text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">
          {/* Brand col */}
          <div className="lg:col-span-2">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 mb-5 group">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#8B5E3C] to-[#D4AF37] flex items-center justify-center shadow-sm">
                <span className="text-white font-bold text-sm font-display">L</span>
              </div>
              <div>
                <span className="font-display text-xl font-bold tracking-tight text-white group-hover:text-[#D4AF37] transition-colors">LUXE</span>
                <span className="block text-[8px] tracking-[0.2em] text-[#D4AF37]/80 uppercase font-medium">Premium Store</span>
              </div>
            </Link>

            <p className="text-white/50 text-xs leading-relaxed mb-5 max-w-xs">
              Luxury skincare and beauty essentials crafted for timeless elegance and radiant skin. Premium quality, every day.
            </p>

            {/* Social icons */}
            <div className="flex gap-2 mb-6">
              {SOCIAL.map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#D4AF37] flex items-center justify-center transition-colors text-[9px] font-bold text-white/70 hover:text-white"
                >
                  {s.char}
                </a>
              ))}
            </div>

            {/* Contact */}
            <div className="space-y-2">
              <a href="mailto:hello@luxe.com" className="flex items-center gap-2 text-white/50 hover:text-[#D4AF37] text-xs transition-colors">
                <Mail size={12} /> hello@luxe.com
              </a>
              <a href="tel:+918001234567" className="flex items-center gap-2 text-white/50 hover:text-[#D4AF37] text-xs transition-colors">
                <Phone size={12} /> +91 800 123 4567
              </a>
              <div className="flex items-center gap-2 text-white/50 text-xs">
                <MapPin size={12} /> Mumbai, Maharashtra, India
              </div>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-bold text-xs uppercase tracking-[0.15em] text-white/80 mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map(link => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-white/45 hover:text-[#D4AF37] text-xs transition-colors hover:translate-x-0.5 inline-block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Payment col */}
          <div>
            <h4 className="font-bold text-xs uppercase tracking-[0.15em] text-white/80 mb-4">We Accept</h4>
            <div className="grid grid-cols-3 gap-1.5 mb-5">
              {PAYMENT.map(p => (
                <div key={p} className="bg-white/10 rounded-lg px-1.5 py-1.5 text-center">
                  <span className="text-[9px] font-bold text-white/70">{p}</span>
                </div>
              ))}
            </div>
            <div className="bg-white/5 rounded-xl p-3 border border-white/10">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-5 h-5 rounded-full bg-[#D4AF37]/20 flex items-center justify-center">
                  <span className="text-[#D4AF37] text-[10px] font-bold">🔒</span>
                </div>
                <p className="text-white/80 text-[10px] font-semibold">Secure Shopping</p>
              </div>
              <p className="text-white/40 text-[9px] leading-relaxed">
                Your data is protected with 256-bit SSL encryption.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/35 text-[11px]">© 2025 LUXE Commerce. All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            {['Terms of Use', 'Privacy Policy', 'Sitemap'].map(label => (
              <Link key={label} href="/terms" className="text-white/35 hover:text-white/70 text-[11px] transition-colors">
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
