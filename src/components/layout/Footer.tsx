'use client';

import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';

const FOOTER_LINKS = {
  Shop: [
    { label: 'All Products',   href: '/shop' },
    { label: 'New Arrivals',   href: '/new-arrivals' },
    { label: 'Best Sellers',   href: '/best-sellers' },
    { label: 'Sale & Deals',   href: '/deals' },
    { label: 'Collections',    href: '/collections' },
  ],
  Help: [
    { label: 'FAQs',              href: '/faq' },
    { label: 'Shipping & Delivery', href: '/shipping' },
    { label: 'Returns & Refunds', href: '/returns' },
    { label: 'Track Your Order',  href: '/track-order' },
    { label: 'Contact Us',        href: '/contact' },
  ],
  About: [
    { label: 'Our Story',      href: '/about' },
    { label: 'Ingredients',    href: '/about' },
    { label: 'Sustainability', href: '/about' },
    { label: 'Careers',        href: '/careers' },
    { label: 'Blog',           href: '/blog' },
  ],
};

const SOCIAL = [
  { char: 'f',  label: 'Facebook',  href: '#' },
  { char: 'tt', label: 'TikTok',    href: '#' },
  { char: 'P',  label: 'Pinterest', href: '#' },
  { char: 'in', label: 'Instagram', href: '#' },
];

const PAYMENT = ['VISA', 'MC', 'AMEX', 'PayPal'];

export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-white">
      {/* Main */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4 group">
              <div className="w-8 h-8 bg-gradient-to-br from-[#8B5E3C] to-[#D4AF37] flex items-center justify-center" style={{ borderRadius: 4 }}>
                <span className="text-white font-bold text-sm font-display">L</span>
              </div>
              <div>
                <span className="font-display text-[18px] font-bold tracking-tight text-white group-hover:text-[#D4AF37] transition-colors">LUXE</span>
                <span className="block text-[8px] tracking-[0.2em] text-[#D4AF37]/70 uppercase font-medium">Premium Store</span>
              </div>
            </Link>

            <p className="text-white/45 text-[11px] leading-relaxed mb-4 max-w-[220px]">
              Luxury skincare and beauty essentials crafted for timeless elegance and radiant skin.
            </p>

            {/* Social */}
            <div className="flex gap-1.5 mb-5">
              {SOCIAL.map(s => (
                <a key={s.label} href={s.href} aria-label={s.label}
                  className="w-7 h-7 bg-white/10 hover:bg-[#D4AF37] flex items-center justify-center transition-colors text-[9px] font-bold text-white/60 hover:text-white"
                  style={{ borderRadius: 3 }}>
                  {s.char}
                </a>
              ))}
            </div>

            <div className="space-y-1.5">
              <a href="mailto:hello@luxe.com" className="flex items-center gap-1.5 text-white/45 hover:text-[#D4AF37] text-[11px] transition-colors">
                <Mail size={11} /> hello@luxe.com
              </a>
              <a href="tel:+918001234567" className="flex items-center gap-1.5 text-white/45 hover:text-[#D4AF37] text-[11px] transition-colors">
                <Phone size={11} /> +91 800 123 4567
              </a>
              <div className="flex items-center gap-1.5 text-white/45 text-[11px]">
                <MapPin size={11} /> Mumbai, Maharashtra, India
              </div>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-bold text-[11px] uppercase tracking-[0.15em] text-white/70 mb-4">{title}</h4>
              <ul className="space-y-2">
                {links.map(link => (
                  <li key={link.label}>
                    <Link href={link.href}
                      className="text-white/40 hover:text-[#D4AF37] text-[11px] transition-colors inline-block hover:translate-x-0.5">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Payment */}
          <div>
            <h4 className="font-bold text-[11px] uppercase tracking-[0.15em] text-white/70 mb-4">We Accept</h4>
            <div className="grid grid-cols-2 gap-1.5 mb-4">
              {PAYMENT.map(p => (
                <div key={p} className="bg-white/10 px-2 py-1.5 text-center" style={{ borderRadius: 3 }}>
                  <span className="text-[9px] font-bold text-white/60">{p}</span>
                </div>
              ))}
            </div>
            <div className="bg-white/5 border border-white/10 p-3" style={{ borderRadius: 4 }}>
              <p className="text-white/70 text-[10px] font-bold mb-0.5 flex items-center gap-1">🔒 Secure Shopping</p>
              <p className="text-white/35 text-[9px] leading-relaxed">Your data is protected with 256-bit SSL encryption.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-white/30 text-[10px]">© 2025 LUXE Commerce. All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            {['Terms of Use', 'Privacy Policy', 'Sitemap'].map(label => (
              <Link key={label} href="/terms"
                className="text-white/30 hover:text-white/60 text-[10px] transition-colors">
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
