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
    await new Promise(r => setTimeout(r, 1000));
    setStatus('success');
    setEmail('');
  };

  return (
    <section className="py-14 bg-white border-t border-[#E8D8C4]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-start gap-4"
          >
            <div className="w-12 h-12 rounded-full bg-[#F5EFE6] border border-[#E8D8C4] flex items-center justify-center shrink-0">
              <Mail size={20} className="text-[#8B5E3C]" />
            </div>
            <div>
              <p className="text-[#8B5E3C] text-[11px] font-bold uppercase tracking-[0.2em] mb-1">
                Stay Beautiful, Stay Updated
              </p>
              <h3 className="font-display text-xl font-bold text-[#1F1F1F]">
                Subscribe to our Newsletter
              </h3>
              <p className="text-[#777] text-xs mt-1">
                Subscribe to get special offers, beauty tips, and exclusive updates.
              </p>
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-auto"
          >
            {status === 'success' ? (
              <div className="flex items-center gap-3 bg-[#F5EFE6] border border-[#D4AF37]/40 rounded-2xl px-6 py-4">
                <div className="w-7 h-7 rounded-full bg-[#D4AF37] flex items-center justify-center shrink-0">
                  <span className="text-white font-bold text-xs">✓</span>
                </div>
                <div>
                  <p className="font-semibold text-sm text-[#1F1F1F]">You&apos;re subscribed!</p>
                  <p className="text-xs text-[#777]">Your 30% coupon has been sent to your email.</p>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex gap-3 min-w-[320px] sm:min-w-[420px]"
              >
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="flex-1 border-2 border-[#E8D8C4] focus:border-[#D4AF37] bg-[#FAF8F5] rounded-full px-5 py-3 text-sm text-[#1F1F1F] placeholder-[#aaa] focus:outline-none transition-colors"
                />
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="bg-[#8B5E3C] hover:bg-[#7a5234] text-white px-6 py-3 rounded-full font-bold text-sm transition-colors flex items-center gap-2 whitespace-nowrap disabled:opacity-70 shadow-md shadow-[#8B5E3C]/20"
                >
                  {status === 'loading'
                    ? <Loader2 size={16} className="animate-spin" />
                    : <><span>Subscribe</span><ArrowRight size={14} /></>
                  }
                </button>
              </form>
            )}
            <p className="text-[10px] text-[#aaa] mt-2 pl-2">
              No spam. Unsubscribe anytime. We respect your privacy.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
