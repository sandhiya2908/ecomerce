'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowRight, Loader2 } from 'lucide-react';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');
    await new Promise(r => setTimeout(r, 900));
    setStatus('success');
    setEmail('');
  };

  return (
    <section className="bg-[#1F1F1F] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          {/* Left */}
          <motion.div initial={{ opacity: 0, x: -14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            className="flex items-start gap-4">
            <div className="w-10 h-10 border border-[#D4AF37]/40 flex items-center justify-center shrink-0">
              <Mail size={16} className="text-[#D4AF37]" />
            </div>
            <div>
              <p className="text-[#D4AF37] text-[10px] font-bold uppercase tracking-[0.22em] mb-0.5">Stay Beautiful, Stay Updated</p>
              <p className="text-white font-bold text-[15px]">Subscribe to get special offers, beauty tips, and exclusive updates.</p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div initial={{ opacity: 0, x: 14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            className="w-full lg:w-auto">
            {status === 'success' ? (
              <div className="border border-[#D4AF37]/40 px-5 py-3 text-[#D4AF37] text-sm font-semibold">
                ✓ You&apos;re subscribed!
              </div>
            ) : (
              <form onSubmit={submit} className="flex min-w-[340px] sm:min-w-[460px]">
                <input
                  type="email" value={email} onChange={e => setEmail(e.target.value)}
                  placeholder="Enter your email address" required
                  className="flex-1 bg-white/5 border border-white/20 px-4 py-2.5 text-[12px] text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] transition-colors"
                  style={{ borderRadius: 0 }}
                />
                <button type="submit" disabled={status === 'loading'}
                  className="bg-[#8B5E3C] hover:bg-[#7a5234] text-white px-5 py-2.5 text-[11px] font-bold transition-colors flex items-center gap-1.5 whitespace-nowrap border-l-0 disabled:opacity-70"
                  style={{ borderRadius: 0 }}>
                  {status === 'loading'
                    ? <Loader2 size={13} className="animate-spin" />
                    : <><span>Subscribe</span><ArrowRight size={12} /></>}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
