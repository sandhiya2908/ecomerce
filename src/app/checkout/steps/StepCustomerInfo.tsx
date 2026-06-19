'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowRight, User, Mail, Phone } from 'lucide-react';
import { CheckoutData } from '../page';
import { useAuthStore } from '@/store/useAuthStore';

const schema = z.object({
  firstName: z.string().min(2, 'Required'),
  lastName: z.string().min(2, 'Required'),
  email: z.string().email('Valid email required'),
  phone: z.string().min(10, 'Valid phone required'),
});
type FormData = Pick<CheckoutData, 'firstName' | 'lastName' | 'email' | 'phone'>;

interface Props {
  data: Partial<CheckoutData>;
  onNext: (data: Partial<CheckoutData>) => void;
}

export default function StepCustomerInfo({ data, onNext }: Props) {
  const user = useAuthStore(s => s.user);
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      firstName: data.firstName || user?.name?.split(' ')[0] || '',
      lastName: data.lastName || user?.name?.split(' ')[1] || '',
      email: data.email || user?.email || '',
      phone: data.phone || user?.phone || '',
    },
  });

  return (
    <div className="bg-white rounded-3xl border border-gray-100 p-6 lg:p-8">
      <h2 className="font-display text-xl font-bold text-[#0f172a] mb-6">Customer Information</h2>
      <form onSubmit={handleSubmit(onNext)} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">First Name</label>
            <div className="relative">
              <User size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input {...register('firstName')} placeholder="First" className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl text-sm focus:outline-none transition-colors ${errors.firstName ? 'border-red-400' : 'border-gray-200 focus:border-[#10b981]'}`} />
            </div>
            {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Last Name</label>
            <input {...register('lastName')} placeholder="Last" className={`w-full px-4 py-3 border-2 rounded-xl text-sm focus:outline-none transition-colors ${errors.lastName ? 'border-red-400' : 'border-gray-200 focus:border-[#10b981]'}`} />
            {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName.message}</p>}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address</label>
          <div className="relative">
            <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input {...register('email')} type="email" placeholder="you@example.com" className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl text-sm focus:outline-none transition-colors ${errors.email ? 'border-red-400' : 'border-gray-200 focus:border-[#10b981]'}`} />
          </div>
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number</label>
          <div className="relative">
            <Phone size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input {...register('phone')} type="tel" placeholder="+91 98765 43210" className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl text-sm focus:outline-none transition-colors ${errors.phone ? 'border-red-400' : 'border-gray-200 focus:border-[#10b981]'}`} />
          </div>
          {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
        </div>

        <button type="submit" className="w-full bg-[#0f172a] text-white py-4 rounded-2xl font-semibold text-sm hover:bg-[#10b981] transition-all flex items-center justify-center gap-2 magnetic-btn mt-2">
          Continue to Shipping <ArrowRight size={16} />
        </button>
      </form>
    </div>
  );
}
