'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, EyeOff, Mail, Lock, ArrowRight, Globe, Loader2 } from 'lucide-react';
import { useAuthStore } from '@/store/useAuthStore';
import { toast } from 'sonner';

const schema = z.object({
  email: z.string().email('Please enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});
type FormData = z.infer<typeof schema>;

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { setUser } = useAuthStore();

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    try {
      // Simulate customer auth — replace with real Firebase/backend call in production
      await new Promise(r => setTimeout(r, 1200));
      setUser({
        id: 'user-1',
        email: data.email,
        name: data.email.split('@')[0].replace('.', ' ').replace(/\b\w/g, c => c.toUpperCase()),
        role: 'customer',
        addresses: [],
        paymentMethods: [],
        createdAt: new Date().toISOString(),
      });
      toast.success('Welcome back!');
      router.push('/dashboard');
    } catch {
      toast.error('Invalid email or password');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setUser({
      id: 'user-google-1',
      email: 'demo@gmail.com',
      name: 'Demo User',
      avatar: 'https://i.pravatar.cc/80?img=52',
      role: 'customer',
      addresses: [],
      paymentMethods: [],
      createdAt: new Date().toISOString(),
    });
    toast.success('Signed in with Google!');
    router.push('/dashboard');
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#fafaf8] flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#0f172a] relative overflow-hidden flex-col justify-between p-12">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800" alt="" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a] via-[#0f172a]/90 to-[#10b981]/20" />
        </div>
        <div className="relative z-10">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-9 h-9 bg-[#10b981] rounded-sm flex items-center justify-center">
              <span className="text-white font-bold">L</span>
            </div>
            <span className="font-display text-2xl font-bold text-white">LUXE</span>
          </Link>
        </div>
        <div className="relative z-10">
          <h2 className="font-display text-4xl font-bold text-white mb-4">
            Welcome<br />
            <span className="font-editorial text-[#10b981]">back.</span>
          </h2>
          <p className="text-white/60 text-sm leading-relaxed max-w-sm">
            Sign in to access your orders, wishlist, and personalized recommendations from the world's finest brands.
          </p>
          <div className="mt-8 flex gap-4">
            {['50K+ Members', '1200+ Brands', '4.9★ Rating'].map(stat => (
              <div key={stat} className="bg-white/10 rounded-xl px-3 py-2 text-center">
                <p className="text-white text-xs font-semibold">{stat}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative z-10 text-white/30 text-xs">
          © 2025 LUXE Commerce. All rights reserved.
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="lg:hidden mb-8">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#0f172a] rounded-sm flex items-center justify-center">
                <span className="text-white font-bold text-sm">L</span>
              </div>
              <span className="font-display text-xl font-bold text-[#0f172a]">LUXE</span>
            </Link>
          </div>

          <h1 className="font-display text-3xl font-bold text-[#0f172a] mb-2">Sign In</h1>
          <p className="text-gray-500 text-sm mb-8">Don't have an account? <Link href="/auth/register" className="text-[#10b981] font-medium hover:underline">Create one</Link></p>

          {/* Google */}
          <button
            onClick={handleGoogleSignIn}
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-3 border-2 border-gray-200 hover:border-gray-300 bg-white py-3.5 rounded-2xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-all mb-6 disabled:opacity-60"
          >
            <Globe size={18} className="text-blue-500" />
            Continue with Google
          </button>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-xs text-gray-400">or sign in with email</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address</label>
              <div className="relative">
                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  {...register('email')}
                  type="email"
                  placeholder="you@example.com"
                  className={`w-full pl-11 pr-4 py-3.5 border-2 rounded-2xl text-sm focus:outline-none transition-colors ${errors.email ? 'border-red-400 focus:border-red-400' : 'border-gray-200 focus:border-[#10b981]'}`}
                />
              </div>
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
            </div>

            <div>
              <div className="flex justify-between mb-1.5">
                <label className="block text-sm font-medium text-gray-700">Password</label>
                <Link href="/auth/forgot-password" className="text-xs text-[#10b981] hover:underline">Forgot password?</Link>
              </div>
              <div className="relative">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  {...register('password')}
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  className={`w-full pl-11 pr-12 py-3.5 border-2 rounded-2xl text-sm focus:outline-none transition-colors ${errors.password ? 'border-red-400 focus:border-red-400' : 'border-gray-200 focus:border-[#10b981]'}`}
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#0f172a] text-white py-4 rounded-2xl font-semibold text-sm hover:bg-[#10b981] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70 magnetic-btn mt-2"
            >
              {isLoading ? <Loader2 size={18} className="animate-spin" /> : <><ArrowRight size={16} /> Sign In</>}
            </button>
          </form>

          <p className="text-center text-xs text-gray-400 mt-6">
            By signing in, you agree to our{' '}
            <Link href="/terms" className="underline hover:text-gray-600">Terms</Link>{' '}and{' '}
            <Link href="/privacy" className="underline hover:text-gray-600">Privacy Policy</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
