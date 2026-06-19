'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, Shield, Eye, Trash2, Save, LogOut } from 'lucide-react';
import { useAuthStore } from '@/store/useAuthStore';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

export default function SettingsPage() {
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [smsNotifs, setSmsNotifs] = useState(false);
  const [orderUpdates, setOrderUpdates] = useState(true);
  const [promoEmails, setPromoEmails] = useState(true);
  const { logout } = useAuthStore();
  const router = useRouter();

  const Toggle = ({ value, onChange }: { value: boolean; onChange: () => void }) => (
    <button
      onClick={onChange}
      className={`relative w-11 h-6 rounded-full transition-colors ${value ? 'bg-[#10b981]' : 'bg-gray-200'}`}
    >
      <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${value ? 'translate-x-5' : 'translate-x-0'}`} />
    </button>
  );

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold text-[#0f172a]">Account Settings</h1>

      {/* Notifications */}
      <div className="bg-white rounded-3xl border border-gray-100 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-9 h-9 bg-blue-50 rounded-xl flex items-center justify-center">
            <Bell size={16} className="text-blue-600" />
          </div>
          <h2 className="font-semibold text-gray-900">Notification Preferences</h2>
        </div>
        <div className="space-y-5">
          {[
            { label: 'Email Notifications', sub: 'Receive updates via email', value: emailNotifs, onChange: () => setEmailNotifs(!emailNotifs) },
            { label: 'SMS Notifications', sub: 'Receive updates via SMS', value: smsNotifs, onChange: () => setSmsNotifs(!smsNotifs) },
            { label: 'Order Updates', sub: 'Shipping & delivery notifications', value: orderUpdates, onChange: () => setOrderUpdates(!orderUpdates) },
            { label: 'Promotional Emails', sub: 'Deals, offers & new collections', value: promoEmails, onChange: () => setPromoEmails(!promoEmails) },
          ].map(item => (
            <div key={item.label} className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-800">{item.label}</p>
                <p className="text-xs text-gray-400">{item.sub}</p>
              </div>
              <Toggle value={item.value} onChange={item.onChange} />
            </div>
          ))}
        </div>
        <button onClick={() => toast.success('Settings saved!')} className="mt-6 flex items-center gap-2 bg-[#0f172a] text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-[#10b981] transition-colors">
          <Save size={14} /> Save Preferences
        </button>
      </div>

      {/* Security */}
      <div className="bg-white rounded-3xl border border-gray-100 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-9 h-9 bg-[#10b981]/10 rounded-xl flex items-center justify-center">
            <Shield size={16} className="text-[#10b981]" />
          </div>
          <h2 className="font-semibold text-gray-900">Security</h2>
        </div>
        <div className="space-y-3">
          <button className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-left">
            <div>
              <p className="text-sm font-medium text-gray-800">Change Password</p>
              <p className="text-xs text-gray-400">Last changed 3 months ago</p>
            </div>
            <Shield size={15} className="text-gray-400" />
          </button>
          <button className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-left">
            <div>
              <p className="text-sm font-medium text-gray-800">Two-Factor Authentication</p>
              <p className="text-xs text-gray-400">Add extra security to your account</p>
            </div>
            <span className="text-xs bg-amber-100 text-amber-600 font-medium px-2 py-0.5 rounded-full">Enable</span>
          </button>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-white rounded-3xl border border-red-100 p-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-9 h-9 bg-red-50 rounded-xl flex items-center justify-center">
            <Trash2 size={16} className="text-red-500" />
          </div>
          <h2 className="font-semibold text-red-600">Danger Zone</h2>
        </div>
        <div className="space-y-3">
          <button onClick={() => { logout(); router.push('/'); }} className="flex items-center gap-2 text-sm text-red-500 bg-red-50 hover:bg-red-100 px-4 py-2.5 rounded-xl transition-colors">
            <LogOut size={14} /> Sign Out
          </button>
          <button className="flex items-center gap-2 text-sm text-red-500 bg-red-50 hover:bg-red-100 px-4 py-2.5 rounded-xl transition-colors">
            <Trash2 size={14} /> Delete Account
          </button>
        </div>
      </div>
    </div>
  );
}
