'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, ArrowLeft, ArrowRight, Loader2, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

const schema = z.object({ email: z.string().email('Please enter a valid email') });
type FormData = z.infer<typeof schema>;

export default function ForgotPasswordPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const { register, handleSubmit, formState: { errors }, getValues } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setSent(true);
    toast.success('Reset link sent to your email!');
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#fafaf8] flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <Link href="/auth/login" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 mb-8 transition-colors">
          <ArrowLeft size={16} /> Back to Sign In
        </Link>

        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
          <AnimatePresence mode="wait">
            {!sent ? (
              <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div className="w-14 h-14 bg-[#10b981]/10 rounded-2xl flex items-center justify-center mb-6">
                  <Mail size={26} className="text-[#10b981]" />
                </div>
                <h1 className="font-display text-2xl font-bold text-[#0f172a] mb-2">Forgot Password?</h1>
                <p className="text-gray-500 text-sm mb-8">No worries. Enter your email and we'll send you a reset link.</p>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address</label>
                    <div className="relative">
                      <Mail size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input {...register('email')} type="email" placeholder="you@example.com" className={`w-full pl-11 pr-4 py-3.5 border-2 rounded-2xl text-sm focus:outline-none transition-colors ${errors.email ? 'border-red-400' : 'border-gray-200 focus:border-[#10b981]'}`} />
                    </div>
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                  </div>
                  <button type="submit" disabled={isLoading} className="w-full bg-[#0f172a] text-white py-4 rounded-2xl font-semibold text-sm hover:bg-[#10b981] transition-all flex items-center justify-center gap-2 disabled:opacity-70 magnetic-btn">
                    {isLoading ? <Loader2 size={18} className="animate-spin" /> : <><ArrowRight size={16} /> Send Reset Link</>}
                  </button>
                </form>
              </motion.div>
            ) : (
              <motion.div key="success" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-4">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
                  <CheckCircle2 size={32} className="text-green-500" />
                </div>
                <h2 className="font-display text-2xl font-bold text-[#0f172a] mb-3">Check Your Email</h2>
                <p className="text-gray-500 text-sm mb-2">
                  We've sent a password reset link to
                </p>
                <p className="font-semibold text-[#0f172a] mb-6">{getValues('email')}</p>
                <p className="text-gray-400 text-xs mb-6">Didn't receive the email? Check your spam folder or <button onClick={() => setSent(false)} className="text-[#10b981] underline">try again</button></p>
                <Link href="/auth/login" className="inline-flex items-center gap-2 bg-[#0f172a] text-white px-6 py-3 rounded-xl text-sm font-medium hover:bg-[#10b981] transition-colors">
                  Back to Sign In
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
