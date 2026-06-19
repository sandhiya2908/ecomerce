'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle2, MessageCircle, Clock } from 'lucide-react';
import { toast } from 'sonner';

const schema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email required'),
  subject: z.string().min(3, 'Subject is required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});
type FormData = z.infer<typeof schema>;

export default function ContactPage() {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setSending(true);
    await new Promise(r => setTimeout(r, 1500));
    setSent(true);
    toast.success('Message sent! We\'ll respond within 24 hours.');
    reset();
    setSending(false);
  };

  return (
    <div className="min-h-screen bg-[#fafaf8]">
      <div className="bg-[#0f172a] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="font-display text-5xl font-bold text-white mb-3">Get in Touch</h1>
          <p className="text-white/60 text-lg">We're here to help. Reach out anytime.</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Contact info */}
          <div className="space-y-5">
            {[
              { icon: Mail, title: 'Email Us', sub: 'hello@luxe.com', detail: 'We reply within 24 hours' },
              { icon: Phone, title: 'Call Us', sub: '+91 800 123 4567', detail: 'Mon–Sat, 9am–8pm IST' },
              { icon: MapPin, title: 'Visit Us', sub: 'Bandra West, Mumbai', detail: 'Maharashtra 400050, India' },
              { icon: MessageCircle, title: 'Live Chat', sub: 'Chat with us now', detail: 'Available 24/7' },
              { icon: Clock, title: 'Response Time', sub: 'Within 2 hours', detail: 'For urgent queries' },
            ].map(item => (
              <div key={item.title} className="flex gap-4 bg-white rounded-2xl border border-gray-100 p-4">
                <div className="w-10 h-10 bg-[#10b981]/10 rounded-xl flex items-center justify-center shrink-0">
                  <item.icon size={18} className="text-[#10b981]" />
                </div>
                <div>
                  <p className="font-semibold text-sm text-gray-800">{item.title}</p>
                  <p className="text-sm text-[#0f172a] font-medium">{item.sub}</p>
                  <p className="text-xs text-gray-400">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="lg:col-span-2 bg-white rounded-3xl border border-gray-100 p-8">
            {sent ? (
              <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex flex-col items-center justify-center h-full text-center py-10">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-5">
                  <CheckCircle2 size={32} className="text-green-500" />
                </div>
                <h3 className="font-display text-2xl font-bold text-gray-900 mb-3">Message Sent!</h3>
                <p className="text-gray-500 mb-6">Thank you for reaching out. Our team will get back to you within 24 hours.</p>
                <button onClick={() => setSent(false)} className="text-[#10b981] text-sm hover:underline">Send another message</button>
              </motion.div>
            ) : (
              <>
                <h2 className="font-display text-2xl font-bold text-[#0f172a] mb-6">Send us a message</h2>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Your Name</label>
                      <input {...register('name')} placeholder="Full name" className={`w-full px-4 py-3 border-2 rounded-xl text-sm focus:outline-none transition-colors ${errors.name ? 'border-red-400' : 'border-gray-200 focus:border-[#10b981]'}`} />
                      {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address</label>
                      <input {...register('email')} type="email" placeholder="you@example.com" className={`w-full px-4 py-3 border-2 rounded-xl text-sm focus:outline-none transition-colors ${errors.email ? 'border-red-400' : 'border-gray-200 focus:border-[#10b981]'}`} />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Subject</label>
                    <select {...register('subject')} className="w-full px-4 py-3 border-2 border-gray-200 focus:border-[#10b981] rounded-xl text-sm focus:outline-none transition-colors bg-white">
                      <option value="">Select a topic</option>
                      <option value="order">Order Inquiry</option>
                      <option value="return">Return & Refund</option>
                      <option value="product">Product Question</option>
                      <option value="payment">Payment Issue</option>
                      <option value="other">Other</option>
                    </select>
                    {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Message</label>
                    <textarea {...register('message')} rows={5} placeholder="Tell us how we can help..." className={`w-full px-4 py-3 border-2 rounded-xl text-sm focus:outline-none transition-colors resize-none ${errors.message ? 'border-red-400' : 'border-gray-200 focus:border-[#10b981]'}`} />
                    {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
                  </div>
                  <button type="submit" disabled={sending} className="flex items-center gap-2 bg-[#0f172a] text-white px-7 py-4 rounded-2xl font-semibold text-sm hover:bg-[#10b981] transition-all disabled:opacity-70 magnetic-btn">
                    {sending ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                    {sending ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
