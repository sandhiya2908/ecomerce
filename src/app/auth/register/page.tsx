'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, EyeOff, Mail, Lock, User, Phone, ArrowRight, Globe, Loader2, CheckCircle2 } from 'lucide-react';
import { useAuthStore } from '@/store/useAuthStore';
import { toast } from 'sonner';

const schema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  password: z.string().min(8, 'Password must be at least 8 characters').regex(/[A-Z]/, 'Must contain uppercase').regex(/[0-9]/, 'Must contain a number'),
  confirmPassword: z.string(),
  terms: z.boolean().refine(v => v, 'You must accept the terms'),
}).refine(d => d.password === d.confirmPassword, { message: 'Passwords do not match', path: ['confirmPassword'] });

type FormData = z.infer<typeof schema>;

const PERKS = ['Free delivery on orders above ₹999', 'Exclusive member-only deals', 'Early access to new collections', '30-day hassle-free returns'];

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { setUser } = useAuthStore();

  const { register, handleSubmit, formState: { errors }, watch } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { terms: false },
  });

  const password = watch('password', '');

  const passwordStrength = (() => {
    if (!password) return 0;
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    return score;
  })();

  const strengthLabel = ['', 'Weak', 'Fair', 'Good', 'Strong'][passwordStrength];
  const strengthColor = ['', 'bg-red-400', 'bg-amber-400', 'bg-blue-400', 'bg-green-500'][passwordStrength];

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    try {
      await new Promise(r => setTimeout(r, 1500));
      setUser({
        id: 'user-new-1',
        email: data.email,
        name: `${data.firstName} ${data.lastName}`,
        phone: data.phone,
        addresses: [],
        paymentMethods: [],
        createdAt: new Date().toISOString(),
      });
      toast.success('Account created! Welcome to LUXE.');
      router.push('/dashboard');
    } catch {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fafaf8] flex">
      {/* Left */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#0f172a] relative overflow-hidden flex-col justify-between p-12">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=800" alt="" className="w-full h-full object-cover opacity-20" />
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
          <h2 className="font-display text-4xl font-bold text-white mb-6">
            Join the<br />
            <span className="font-editorial text-[#10b981]">LUXE Family.</span>
          </h2>
          <ul className="space-y-3">
            {PERKS.map(perk => (
              <li key={perk} className="flex items-center gap-3 text-white/70 text-sm">
                <CheckCircle2 size={16} className="text-[#10b981] shrink-0" />
                {perk}
              </li>
            ))}
          </ul>
        </div>
        <p className="relative z-10 text-white/30 text-xs">© 2025 LUXE Commerce. All rights reserved.</p>
      </div>

      {/* Right */}
      <div className="flex-1 flex items-center justify-center p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md py-8"
        >
          <div className="lg:hidden mb-8">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#0f172a] rounded-sm flex items-center justify-center">
                <span className="text-white font-bold text-sm">L</span>
              </div>
              <span className="font-display text-xl font-bold text-[#0f172a]">LUXE</span>
            </Link>
          </div>

          <h1 className="font-display text-3xl font-bold text-[#0f172a] mb-2">Create Account</h1>
          <p className="text-gray-500 text-sm mb-6">Already have an account? <Link href="/auth/login" className="text-[#10b981] font-medium hover:underline">Sign in</Link></p>

          <button
            onClick={() => toast.info('Google sign up coming soon')}
            className="w-full flex items-center justify-center gap-3 border-2 border-gray-200 hover:border-gray-300 bg-white py-3.5 rounded-2xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-all mb-6"
          >
            <Globe size={18} className="text-blue-500" />
            Continue with Google
          </button>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-xs text-gray-400">or register with email</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">First Name</label>
                <div className="relative">
                  <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input {...register('firstName')} placeholder="First" className={`w-full pl-10 pr-3 py-3.5 border-2 rounded-2xl text-sm focus:outline-none transition-colors ${errors.firstName ? 'border-red-400' : 'border-gray-200 focus:border-[#10b981]'}`} />
                </div>
                {errors.firstName && <p className="text-red-500 text-[11px] mt-1">{errors.firstName.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Last Name</label>
                <input {...register('lastName')} placeholder="Last" className={`w-full px-3.5 py-3.5 border-2 rounded-2xl text-sm focus:outline-none transition-colors ${errors.lastName ? 'border-red-400' : 'border-gray-200 focus:border-[#10b981]'}`} />
                {errors.lastName && <p className="text-red-500 text-[11px] mt-1">{errors.lastName.message}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address</label>
              <div className="relative">
                <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input {...register('email')} type="email" placeholder="you@example.com" className={`w-full pl-10 pr-4 py-3.5 border-2 rounded-2xl text-sm focus:outline-none transition-colors ${errors.email ? 'border-red-400' : 'border-gray-200 focus:border-[#10b981]'}`} />
              </div>
              {errors.email && <p className="text-red-500 text-[11px] mt-1">{errors.email.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number</label>
              <div className="relative">
                <Phone size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input {...register('phone')} type="tel" placeholder="+91 98765 43210" className={`w-full pl-10 pr-4 py-3.5 border-2 rounded-2xl text-sm focus:outline-none transition-colors ${errors.phone ? 'border-red-400' : 'border-gray-200 focus:border-[#10b981]'}`} />
              </div>
              {errors.phone && <p className="text-red-500 text-[11px] mt-1">{errors.phone.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
              <div className="relative">
                <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input {...register('password')} type={showPassword ? 'text' : 'password'} placeholder="••••••••" className={`w-full pl-10 pr-12 py-3.5 border-2 rounded-2xl text-sm focus:outline-none transition-colors ${errors.password ? 'border-red-400' : 'border-gray-200 focus:border-[#10b981]'}`} />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {password && (
                <div className="mt-2 space-y-1">
                  <div className="flex gap-1">
                    {[1,2,3,4].map(i => (
                      <div key={i} className={`flex-1 h-1.5 rounded-full transition-all ${i <= passwordStrength ? strengthColor : 'bg-gray-200'}`} />
                    ))}
                  </div>
                  <p className="text-xs text-gray-400">Strength: <span className="font-medium text-gray-600">{strengthLabel}</span></p>
                </div>
              )}
              {errors.password && <p className="text-red-500 text-[11px] mt-1">{errors.password.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Confirm Password</label>
              <div className="relative">
                <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input {...register('confirmPassword')} type="password" placeholder="••••••••" className={`w-full pl-10 pr-4 py-3.5 border-2 rounded-2xl text-sm focus:outline-none transition-colors ${errors.confirmPassword ? 'border-red-400' : 'border-gray-200 focus:border-[#10b981]'}`} />
              </div>
              {errors.confirmPassword && <p className="text-red-500 text-[11px] mt-1">{errors.confirmPassword.message}</p>}
            </div>

            <div className="flex items-start gap-3">
              <input {...register('terms')} type="checkbox" id="terms" className="mt-0.5 w-4 h-4 accent-[#10b981]" />
              <label htmlFor="terms" className="text-xs text-gray-500 leading-relaxed">
                I agree to LUXE&apos;s <Link href="/terms" className="text-[#10b981] hover:underline">Terms of Service</Link> and <Link href="/privacy" className="text-[#10b981] hover:underline">Privacy Policy</Link>
              </label>
            </div>
            {errors.terms && <p className="text-red-500 text-[11px]">{errors.terms.message}</p>}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#0f172a] text-white py-4 rounded-2xl font-semibold text-sm hover:bg-[#10b981] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70 magnetic-btn"
            >
              {isLoading ? <Loader2 size={18} className="animate-spin" /> : <><ArrowRight size={16} /> Create Account</>}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
