'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { Camera, Save, Loader2 } from 'lucide-react';
import { useAuthStore } from '@/store/useAuthStore';
import { toast } from 'sonner';

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Valid email required'),
  phone: z.string().optional(),
  gender: z.string().optional(),
  dateOfBirth: z.string().optional(),
});
type FormData = z.infer<typeof schema>;

export default function ProfilePage() {
  const { user, setUser } = useAuthStore();
  const [saving, setSaving] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      gender: user?.gender || '',
      dateOfBirth: user?.dateOfBirth || '',
    },
  });

  const onSubmit = async (data: FormData) => {
    setSaving(true);
    await new Promise(r => setTimeout(r, 1000));
    if (user) setUser({ ...user, ...data });
    toast.success('Profile updated successfully!');
    setSaving(false);
  };

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold text-[#0f172a]">My Profile</h1>

      <div className="bg-white rounded-3xl border border-gray-100 p-6 lg:p-8">
        {/* Avatar */}
        <div className="flex items-center gap-6 mb-8 pb-8 border-b border-gray-100">
          <div className="relative">
            <div className="w-20 h-20 rounded-2xl bg-[#0f172a] flex items-center justify-center overflow-hidden">
              {user?.avatar ? (
                <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
              ) : (
                <span className="text-white font-bold text-3xl">{user?.name?.[0]?.toUpperCase()}</span>
              )}
            </div>
            <button className="absolute -bottom-1 -right-1 w-7 h-7 bg-[#10b981] rounded-xl flex items-center justify-center shadow-md hover:bg-[#059669] transition-colors">
              <Camera size={13} className="text-white" />
            </button>
          </div>
          <div>
            <h2 className="font-semibold text-gray-900 text-lg">{user?.name}</h2>
            <p className="text-gray-500 text-sm">{user?.email}</p>
            <p className="text-xs text-[#10b981] mt-1">Member since {new Date(user?.createdAt || Date.now()).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
              <input {...register('name')} className={`w-full px-4 py-3 border-2 rounded-xl text-sm focus:outline-none transition-colors ${errors.name ? 'border-red-400' : 'border-gray-200 focus:border-[#10b981]'}`} />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address</label>
              <input {...register('email')} type="email" className={`w-full px-4 py-3 border-2 rounded-xl text-sm focus:outline-none transition-colors ${errors.email ? 'border-red-400' : 'border-gray-200 focus:border-[#10b981]'}`} />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number</label>
              <input {...register('phone')} type="tel" className="w-full px-4 py-3 border-2 border-gray-200 focus:border-[#10b981] rounded-xl text-sm focus:outline-none transition-colors" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Date of Birth</label>
              <input {...register('dateOfBirth')} type="date" className="w-full px-4 py-3 border-2 border-gray-200 focus:border-[#10b981] rounded-xl text-sm focus:outline-none transition-colors" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Gender</label>
              <select {...register('gender')} className="w-full px-4 py-3 border-2 border-gray-200 focus:border-[#10b981] rounded-xl text-sm focus:outline-none transition-colors bg-white">
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
                <option value="prefer_not">Prefer not to say</option>
              </select>
            </div>
          </div>

          <button type="submit" disabled={saving} className="flex items-center gap-2 bg-[#0f172a] text-white px-7 py-3.5 rounded-2xl font-semibold text-sm hover:bg-[#10b981] transition-all disabled:opacity-70 magnetic-btn">
            {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>
    </div>
  );
}
