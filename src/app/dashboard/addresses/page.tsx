'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Plus, Trash2, Edit2, Home, Briefcase } from 'lucide-react';
import { useAuthStore } from '@/store/useAuthStore';
import { Address } from '@/lib/types';

const SAMPLE_ADDRESSES: Address[] = [
  { id: 'addr-1', type: 'home', name: 'Home', phone: '+91 98765 43210', line1: 'Flat 4B, Sunshine Apartments', line2: 'Linking Road, Bandra West', city: 'Mumbai', state: 'Maharashtra', pincode: '400050', country: 'India', isDefault: true },
  { id: 'addr-2', type: 'work', name: 'Office', phone: '+91 98765 43210', line1: 'Tower 3, BKC Tech Park', line2: 'Bandra Kurla Complex', city: 'Mumbai', state: 'Maharashtra', pincode: '400051', country: 'India', isDefault: false },
];

export default function AddressesPage() {
  const [addresses, setAddresses] = useState<Address[]>(SAMPLE_ADDRESSES);

  const removeAddress = (id: string) => setAddresses(prev => prev.filter(a => a.id !== id));
  const setDefault = (id: string) => setAddresses(prev => prev.map(a => ({ ...a, isDefault: a.id === id })));

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold text-[#0f172a]">My Addresses</h1>
        <button className="flex items-center gap-2 bg-[#0f172a] text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-[#10b981] transition-colors">
          <Plus size={16} /> Add Address
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {addresses.map(address => (
          <motion.div key={address.id} layout className={`bg-white rounded-2xl border-2 p-5 relative ${address.isDefault ? 'border-[#10b981]' : 'border-gray-100'}`}>
            {address.isDefault && (
              <span className="absolute top-3 right-3 bg-[#10b981]/10 text-[#10b981] text-[10px] font-bold px-2 py-0.5 rounded-full">Default</span>
            )}
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                {address.type === 'home' ? <Home size={14} className="text-gray-600" /> : <Briefcase size={14} className="text-gray-600" />}
              </div>
              <span className="font-semibold text-sm text-gray-800 capitalize">{address.type}</span>
            </div>
            <p className="text-sm text-gray-600">{address.name}</p>
            <p className="text-sm text-gray-600">{address.line1}</p>
            {address.line2 && <p className="text-sm text-gray-600">{address.line2}</p>}
            <p className="text-sm text-gray-600">{address.city}, {address.state} - {address.pincode}</p>
            <p className="text-sm text-gray-500 mt-1">{address.phone}</p>

            <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-100">
              <button className="flex items-center gap-1.5 text-xs text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-lg transition-colors">
                <Edit2 size={12} /> Edit
              </button>
              {!address.isDefault && (
                <>
                  <button onClick={() => setDefault(address.id)} className="flex items-center gap-1.5 text-xs text-[#10b981] hover:bg-[#10b981]/10 px-3 py-1.5 rounded-lg transition-colors">
                    <MapPin size={12} /> Set Default
                  </button>
                  <button onClick={() => removeAddress(address.id)} className="flex items-center gap-1.5 text-xs text-red-500 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-colors ml-auto">
                    <Trash2 size={12} /> Delete
                  </button>
                </>
              )}
            </div>
          </motion.div>
        ))}

        {/* Add new */}
        <button className="border-2 border-dashed border-gray-200 rounded-2xl p-5 flex flex-col items-center justify-center gap-3 hover:border-[#10b981] hover:bg-[#10b981]/5 transition-all group">
          <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center group-hover:bg-[#10b981] group-hover:text-white transition-all">
            <Plus size={18} className="text-gray-500 group-hover:text-white" />
          </div>
          <p className="text-sm font-medium text-gray-500 group-hover:text-[#10b981] transition-colors">Add New Address</p>
        </button>
      </div>
    </div>
  );
}
