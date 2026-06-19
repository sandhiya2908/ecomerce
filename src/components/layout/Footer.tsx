'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, ArrowRight, Send } from 'lucide-react';
import { useState } from 'react';

const FOOTER_LINKS = {
  'Company': [
    { label: 'About Us', href: '/about' },
    { label: 'Careers', href: '/careers' },
    { label: 'Press', href: '/press' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact Us', href: '/contact' },
  ],
  'Shop': [
    { label: 'All Products', href: '/shop' },
    { label: 'New Arrivals', href: '/new-arrivals' },
    { label: 'Best Sellers', href: '/best-sellers' },
    { label: 'Sale', href: '/deals' },
    { label: 'Collections', href: '/collections' },
  ],
  'Customer Service': [
    { label: 'My Account', href: '/dashboard' },
    { label: 'Track Order', href: '/track-order' },
    { label: 'Returns & Exchanges', href: '/returns' },
    { label: 'Shipping Info', href: '/shipping' },
    { label: 'FAQ', href: '/faq' },
  ],
  'Legal': [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Cookie Policy', href: '/cookies' },
    { label: 'Accessibility', href: '/accessibility' },
  ],
};

// Social link icons via SVG since lucide-react v1 doesn't export social icons
const SOCIAL_LINKS = [
  { label: 'Instagram', href: '#', char: 'Ig' },
  { label: 'Twitter', href: '#', char: 'Tw' },
  { label: 'Facebook', href: '#', char: 'Fb' },
  { label: 'YouTube', href: '#', char: 'Yt' },
  { label: 'LinkedIn', href: '#', char: 'Li' },
];

const PAYMENT_METHODS = ['Visa', 'Mastercard', 'Razorpay', 'UPI', 'NetBanking', 'COD'];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#0f172a] text-white">
      {/* Newsletter Section */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="font-display text-3xl font-bold mb-2">Stay in the loop</h3>
              <p className="text-white/60 text-sm">Get exclusive offers, new arrivals, and style inspiration delivered to you.</p>
            </div>
            {subscribed ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex items-center gap-2 bg-emerald-500/20 border border-emerald-500/30 rounded-2xl px-6 py-4"
              >
                <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center">✓</div>
                <span className="text-emerald-400 font-medium">You're subscribed. Thank you!</span>
              </motion.div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-3 w-full max-w-md">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#10b981] transition-colors"
                  required
                />
                <button
                  type="submit"
                  className="bg-[#10b981] hover:bg-[#059669] text-white px-5 py-3 rounded-xl text-sm font-medium transition-colors flex items-center gap-2 whitespace-nowrap"
                >
                  Subscribe <Send size={14} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 bg-[#10b981] rounded-sm flex items-center justify-center">
                <span className="text-white font-bold text-base tracking-wider">L</span>
              </div>
              <span className="font-display text-2xl font-bold tracking-tight">LUXE</span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-xs">
              Premium multi-category marketplace offering curated collections from the world's finest brands.
            </p>
            <div className="space-y-2 mb-6">
              <a href="mailto:hello@luxe.com" className="flex items-center gap-2 text-white/50 hover:text-white text-sm transition-colors">
                <Mail size={14} /> hello@luxe.com
              </a>
              <a href="tel:+918001234567" className="flex items-center gap-2 text-white/50 hover:text-white text-sm transition-colors">
                <Phone size={14} /> +91 800 123 4567
              </a>
              <div className="flex items-center gap-2 text-white/50 text-sm">
                <MapPin size={14} /> Mumbai, Maharashtra, India
              </div>
            </div>
            <div className="flex gap-3">
              {SOCIAL_LINKS.map(({ char, href, label }) => (
                <a key={label} href={href} aria-label={label} className="w-9 h-9 bg-white/10 hover:bg-[#10b981] rounded-full flex items-center justify-center transition-colors text-xs font-bold text-white/70 hover:text-white">
                  {char}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-sm tracking-wider uppercase text-white/80 mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-white/50 hover:text-white text-sm transition-colors hover:translate-x-1 inline-block">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs">
            © 2025 LUXE Commerce. All rights reserved.
          </p>
          <div className="flex items-center gap-3 flex-wrap justify-center">
            {PAYMENT_METHODS.map((method) => (
              <span key={method} className="bg-white/10 text-white/60 text-xs px-2.5 py-1 rounded-md font-medium">{method}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
