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

const INFO_ITEMS = [
  { icon: Mail, title: 'Email Us', sub: 'hello@luxe.com', detail: 'We reply within 24 hours' },
  { icon: Phone, title: 'Call Us', sub: '+91 800 123 4567', detail: 'Mon–Sat, 9am–8pm IST' },
  { icon: MapPin, title: 'Visit Us', sub: 'Bandra West, Mumbai', detail: 'Maharashtra 400050, India' },
  { icon: MessageCircle, title: 'Live Chat', sub: 'Chat with us now', detail: 'Available 24/7' },
  { icon: Clock, title: 'Response Time', sub: 'Within 2 hours', detail: 'For urgent queries' },
];

export default function ContactPage() {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (_data: FormData) => {
    setSending(true);
    await new Promise(r => setTimeout(r, 1500));
    setSent(true);
    toast.success("Message sent! We'll respond within 24 hours.");
    reset();
    setSending(false);
  };

  const inputBase: React.CSSProperties = {
    width: '100%',
    padding: '0.75rem 1rem',
    border: '1px solid #E8D5BB',
    backgroundColor: '#FBF5EE',
    borderRadius: 0,
    fontSize: '0.875rem',
    outline: 'none',
    color: '#1a1a1a',
    fontFamily: 'Lato, sans-serif',
    transition: 'border-color 0.15s',
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FBF5EE', fontFamily: 'Lato, sans-serif' }}>

      {/* Hero Banner */}
      <div style={{ backgroundColor: '#1B3A2D' }} className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <p
            className="font-bold tracking-[0.22em] mb-3"
            style={{ color: '#C9A96E', fontSize: '10px', textTransform: 'uppercase' }}
          >
            We&apos;re Here to Help
          </p>
          <h1
            style={{ fontFamily: 'Playfair Display, serif', color: '#fff', fontSize: '2.75rem', fontWeight: 700 }}
          >
            Get in Touch
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.6)', marginTop: '0.5rem', fontSize: '0.9rem' }}>
            Reach out anytime — we typically respond within 2 hours.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* Contact info */}
          <div className="space-y-4">
            <h2
              className="font-bold tracking-wide mb-5"
              style={{ fontSize: '15px', textTransform: 'uppercase', color: '#1a1a1a' }}
            >
              Contact Info
            </h2>
            {INFO_ITEMS.map(item => (
              <div
                key={item.title}
                className="flex gap-4 p-4"
                style={{ backgroundColor: '#fff', borderRadius: 0, border: '1px solid rgba(232,213,187,0.6)' }}
              >
                <div
                  className="w-10 h-10 flex items-center justify-center shrink-0"
                  style={{ backgroundColor: 'rgba(139,94,60,0.1)', borderRadius: '2px' }}
                >
                  <item.icon size={17} style={{ color: '#8B5E3C' }} />
                </div>
                <div>
                  <p className="font-bold" style={{ color: '#1a1a1a', fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    {item.title}
                  </p>
                  <p style={{ color: '#8B5E3C', fontSize: '0.83rem', fontWeight: 600 }}>{item.sub}</p>
                  <p style={{ color: '#aaa', fontSize: '0.75rem' }}>{item.detail}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div
            className="lg:col-span-2 p-8"
            style={{ backgroundColor: '#fff', borderRadius: 0, border: '1px solid rgba(232,213,187,0.6)' }}
          >
            {sent ? (
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center justify-center h-full text-center py-12"
              >
                <div
                  className="w-16 h-16 flex items-center justify-center mb-5"
                  style={{ backgroundColor: 'rgba(27,58,45,0.1)', borderRadius: '2px' }}
                >
                  <CheckCircle2 size={32} style={{ color: '#1B3A2D' }} />
                </div>
                <h3
                  style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.5rem', fontWeight: 700, color: '#1a1a1a', marginBottom: '0.75rem' }}
                >
                  Message Sent!
                </h3>
                <p style={{ color: '#777', fontSize: '0.875rem', marginBottom: '1.5rem', maxWidth: '24rem' }}>
                  Thank you for reaching out. Our team will get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setSent(false)}
                  style={{ color: '#8B5E3C', fontSize: '0.85rem', textDecoration: 'underline', fontWeight: 600 }}
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <>
                <h2
                  className="mb-6"
                  style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.5rem', fontWeight: 700, color: '#1a1a1a' }}
                >
                  Send us a message
                </h2>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        className="block font-bold mb-1.5"
                        style={{ fontSize: '0.78rem', color: '#555', textTransform: 'uppercase', letterSpacing: '0.06em' }}
                      >
                        Your Name
                      </label>
                      <input
                        {...register('name')}
                        placeholder="Full name"
                        style={{ ...inputBase, borderColor: errors.name ? '#c0392b' : '#E8D5BB' }}
                      />
                      {errors.name && <p style={{ color: '#c0392b', fontSize: '0.72rem', marginTop: '3px' }}>{errors.name.message}</p>}
                    </div>
                    <div>
                      <label
                        className="block font-bold mb-1.5"
                        style={{ fontSize: '0.78rem', color: '#555', textTransform: 'uppercase', letterSpacing: '0.06em' }}
                      >
                        Email Address
                      </label>
                      <input
                        {...register('email')}
                        type="email"
                        placeholder="you@example.com"
                        style={{ ...inputBase, borderColor: errors.email ? '#c0392b' : '#E8D5BB' }}
                      />
                      {errors.email && <p style={{ color: '#c0392b', fontSize: '0.72rem', marginTop: '3px' }}>{errors.email.message}</p>}
                    </div>
                  </div>

                  <div>
                    <label
                      className="block font-bold mb-1.5"
                      style={{ fontSize: '0.78rem', color: '#555', textTransform: 'uppercase', letterSpacing: '0.06em' }}
                    >
                      Subject
                    </label>
                    <select
                      {...register('subject')}
                      style={{ ...inputBase, borderColor: errors.subject ? '#c0392b' : '#E8D5BB', borderRadius: '4px' }}
                    >
                      <option value="">Select a topic</option>
                      <option value="order">Order Inquiry</option>
                      <option value="return">Return &amp; Refund</option>
                      <option value="product">Product Question</option>
                      <option value="payment">Payment Issue</option>
                      <option value="other">Other</option>
                    </select>
                    {errors.subject && <p style={{ color: '#c0392b', fontSize: '0.72rem', marginTop: '3px' }}>{errors.subject.message}</p>}
                  </div>

                  <div>
                    <label
                      className="block font-bold mb-1.5"
                      style={{ fontSize: '0.78rem', color: '#555', textTransform: 'uppercase', letterSpacing: '0.06em' }}
                    >
                      Message
                    </label>
                    <textarea
                      {...register('message')}
                      rows={5}
                      placeholder="Tell us how we can help..."
                      style={{ ...inputBase, resize: 'none', borderColor: errors.message ? '#c0392b' : '#E8D5BB' }}
                    />
                    {errors.message && <p style={{ color: '#c0392b', fontSize: '0.72rem', marginTop: '3px' }}>{errors.message.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={sending}
                    className="flex items-center gap-2 font-bold text-sm transition-all duration-200 hover:opacity-90 disabled:opacity-60"
                    style={{
                      backgroundColor: '#1B3A2D',
                      color: '#fff',
                      padding: '0.75rem 2rem',
                      borderRadius: '2px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                    }}
                  >
                    {sending ? <Loader2 size={16} className="animate-spin" /> : <Send size={15} />}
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
