'use client';
import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';

const LINKS = {
  Shop:  [{l:'All Products',h:'/shop'},{l:'Skincare',h:'/category/skincare'},{l:'Makeup',h:'/category/beauty'},{l:'Fragrances',h:'/shop'},{l:'Bath & Body',h:'/shop'},{l:'Tools & Accessories',h:'/shop'}],
  Help:  [{l:'FAQs',h:'/faq'},{l:'Shipping & Delivery',h:'/shipping'},{l:'Returns & Refunds',h:'/returns'},{l:'Track Your Order',h:'/track-order'},{l:'Terms & Conditions',h:'/terms'},{l:'Privacy Policy',h:'/privacy'}],
  About: [{l:'Our Story',h:'/about'},{l:'Ingredients',h:'/about'},{l:'Sustainability',h:'/about'},{l:'Careers',h:'/careers'},{l:'Blog',h:'/about'},{l:'Contact Us',h:'/contact'}],
};

const SOCIAL=[{c:'f',l:'Facebook'},{c:'tt',l:'TikTok'},{c:'P',l:'Pinterest'},{c:'in',l:'Instagram'}];

export default function Footer() {
  return (
    <footer style={{background:'#0A1A0A'}} className="text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4 group">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 2L22 12L12 22L2 12Z" fill="#C9A96E" stroke="#8B5E3C" strokeWidth="0.5"/><path d="M12 6L18 12L12 18L6 12Z" fill="#0A1A0A"/></svg>
              <div>
                <span className="font-display text-[16px] font-bold tracking-wider text-white group-hover:text-[#C9A96E] transition-colors block leading-none">LUXE</span>
                <span className="text-[7px] tracking-[0.3em] text-[#C9A96E]/70 uppercase font-bold">PREMIUM</span>
              </div>
            </Link>
            <p className="text-white/40 text-[10px] leading-relaxed mb-4 max-w-[200px]">Luxury skincare and beauty essentials crafted for timeless elegance and radiant skin.</p>
            <div className="flex gap-1.5 mb-4">
              {SOCIAL.map(s=>(
                <a key={s.l} href="#" aria-label={s.l} className="w-7 h-7 bg-white/10 hover:bg-[#C9A96E] flex items-center justify-center transition-colors text-[9px] font-bold text-white/60 hover:text-white">{s.c}</a>
              ))}
            </div>
            <div className="space-y-1.5">
              <a href="mailto:hello@luxe.com" className="flex items-center gap-1.5 text-white/40 hover:text-[#C9A96E] text-[10px] transition-colors"><Mail size={10}/> hello@luxe.com</a>
              <a href="tel:+918001234567" className="flex items-center gap-1.5 text-white/40 hover:text-[#C9A96E] text-[10px] transition-colors"><Phone size={10}/> +91 800 123 4567</a>
              <div className="flex items-center gap-1.5 text-white/40 text-[10px]"><MapPin size={10}/> Mumbai, Maharashtra, India</div>
            </div>
          </div>
          {/* Link cols */}
          {Object.entries(LINKS).map(([title,links])=>(
            <div key={title}>
              <h4 className="font-bold text-[10px] uppercase tracking-[0.15em] text-white/60 mb-3">{title}</h4>
              <ul className="space-y-1.5">
                {links.map(lk=>(
                  <li key={lk.l}><Link href={lk.h} className="text-white/35 hover:text-[#C9A96E] text-[10px] transition-colors">{lk.l}</Link></li>
                ))}
              </ul>
            </div>
          ))}
          {/* Payment */}
          <div>
            <h4 className="font-bold text-[10px] uppercase tracking-[0.15em] text-white/60 mb-3">We Accept</h4>
            <div className="grid grid-cols-2 gap-1 mb-4">
              {['VISA','MC','AMEX','PayPal'].map(p=>(
                <div key={p} className="bg-white/90 px-2 py-1.5 text-center"><span className="text-[8px] font-bold text-[#1a1a1a]">{p}</span></div>
              ))}
            </div>
            <div className="bg-white/5 border border-white/10 p-3">
              <p className="text-white/65 text-[10px] font-bold mb-0.5">🔒 Secure Shopping</p>
              <p className="text-white/30 text-[9px] leading-relaxed">Your data is protected with 256-bit SSL encryption.</p>
            </div>
          </div>
        </div>
      </div>
      {/* Bottom */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-white/25 text-[10px]">© 2025 LUXE Commerce. All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            {['Terms of Use','Privacy Policy','Sitemap'].map(t=>(
              <Link key={t} href="/terms" className="text-white/25 hover:text-white/60 text-[10px] transition-colors">{t}</Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
