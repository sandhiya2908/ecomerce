'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Gift, Tag, Bell } from 'lucide-react';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');
    await new Promise(r => setTimeout(r, 1000));
    setStatus('success');
    setEmail('');
  };

  return (
    <section className="py-20 bg-[#fafaf8]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-[#0f172a] to-[#1e293b] rounded-3xl p-10 lg:p-16 text-center relative overflow-hidden"
        >
          {/* Background elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#10b981]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-[#10b981]/20 text-[#10b981] text-xs font-semibold px-4 py-2 rounded-full mb-6 border border-[#10b981]/30">
              <Gift size={12} /> Exclusive Member Benefits
            </div>

            <h2 className="font-display text-4xl lg:text-5xl font-bold text-white mb-4">
              Get <span className="font-editorial text-[#10b981]">30% Off</span> Your First Order
            </h2>
            <p className="text-white/60 text-lg mb-8 max-w-lg mx-auto">
              Join 50,000+ members. Get exclusive deals, new arrivals, and style tips delivered to your inbox.
            </p>

            {/* Benefits */}
            <div className="flex flex-wrap justify-center gap-6 mb-10">
              {[
                { icon: Tag, text: '30% off first order' },
                { icon: Bell, text: 'Early access to sales' },
                { icon: Gift, text: 'Birthday rewards' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-white/70 text-sm">
                  <Icon size={14} className="text-[#10b981]" />
                  {text}
                </div>
              ))}
            </div>

            {status === 'success' ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-[#10b981]/20 border border-[#10b981]/30 rounded-2xl px-8 py-5 inline-flex items-center gap-3"
              >
                <div className="w-8 h-8 bg-[#10b981] rounded-full flex items-center justify-center text-white font-bold">✓</div>
                <div className="text-left">
                  <p className="text-white font-semibold">Welcome to LUXE!</p>
                  <p className="text-white/60 text-sm">Your 30% coupon code has been sent to your email.</p>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="flex-1 bg-white/10 border border-white/20 rounded-2xl px-5 py-4 text-white placeholder-white/40 focus:outline-none focus:border-[#10b981] transition-colors text-sm"
                />
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="bg-[#10b981] hover:bg-[#059669] text-white px-7 py-4 rounded-2xl font-semibold text-sm transition-colors flex items-center justify-center gap-2 whitespace-nowrap disabled:opacity-70"
                >
                  {status === 'loading' ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <><Send size={14} /> Subscribe</>
                  )}
                </button>
              </form>
            )}

            <p className="text-white/30 text-xs mt-4">No spam. Unsubscribe anytime. We respect your privacy.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
