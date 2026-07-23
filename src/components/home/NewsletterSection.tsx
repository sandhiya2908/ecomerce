'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowRight, Loader2 } from 'lucide-react';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');
    await new Promise(r => setTimeout(r, 900));
    setStatus('success');
    setEmail('');
  };

  return (
    <section className="py-10 bg-[#FAF8F5] border-t border-[#E8D8C4]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-start gap-4"
          >
            <div
              className="w-11 h-11 bg-white border border-[#E8D8C4] flex items-center justify-center shrink-0"
              style={{ borderRadius: 4 }}
            >
              <Mail size={18} className="text-[#8B5E3C]" />
            </div>
            <div>
              <p className="text-[#8B5E3C] text-[10px] font-bold uppercase tracking-[0.2em] mb-0.5">
                Stay Beautiful, Stay Updated
              </p>
              <h3 className="font-display text-[18px] font-bold text-[#1F1F1F]">
                Subscribe to our Newsletter
              </h3>
              <p className="text-[#777] text-[11px] mt-0.5">
                Subscribe to get special offers, beauty tips, and exclusive updates.
              </p>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-auto"
          >
            {status === 'success' ? (
              <div
                className="flex items-center gap-3 bg-white border border-[#D4AF37]/50 px-5 py-3.5"
                style={{ borderRadius: 4 }}
              >
                <div className="w-6 h-6 bg-[#D4AF37] flex items-center justify-center shrink-0" style={{ borderRadius: 3 }}>
                  <span className="text-white font-bold text-xs">✓</span>
                </div>
                <div>
                  <p className="font-bold text-[13px] text-[#1F1F1F]">You&apos;re subscribed!</p>
                  <p className="text-[11px] text-[#777]">Your 30% coupon has been sent to your email.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex gap-0 min-w-[320px] sm:min-w-[440px]">
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="flex-1 border border-[#E8D8C4] bg-white px-4 py-2.5 text-[13px] text-[#1F1F1F] placeholder-[#bbb] focus:outline-none focus:border-[#8B5E3C] transition-colors"
                  style={{ borderRadius: '4px 0 0 4px' }}
                />
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="bg-[#8B5E3C] hover:bg-[#7a5234] text-white px-5 py-2.5 text-[12px] font-bold transition-colors flex items-center gap-1.5 whitespace-nowrap disabled:opacity-70 border border-[#8B5E3C]"
                  style={{ borderRadius: '0 4px 4px 0' }}
                >
                  {status === 'loading'
                    ? <Loader2 size={14} className="animate-spin" />
                    : <><span>Subscribe</span><ArrowRight size={13} /></>
                  }
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
