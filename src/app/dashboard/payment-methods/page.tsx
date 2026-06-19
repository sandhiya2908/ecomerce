'use client';

import { useState } from 'react';
import { CreditCard, Plus, Trash2, Shield, Smartphone } from 'lucide-react';

const CARDS = [
  { id: '1', type: 'Visa', last4: '4242', holder: 'John Doe', expiry: '12/26', isDefault: true },
  { id: '2', type: 'Mastercard', last4: '5678', holder: 'John Doe', expiry: '08/25', isDefault: false },
];

const BRAND_COLORS: Record<string, string> = {
  Visa: 'from-blue-600 to-blue-800',
  Mastercard: 'from-red-500 to-orange-600',
  RuPay: 'from-green-600 to-green-800',
};

export default function PaymentMethodsPage() {
  const [cards, setCards] = useState(CARDS);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold text-[#0f172a]">Payment Methods</h1>
        <button className="flex items-center gap-2 bg-[#0f172a] text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-[#10b981] transition-colors">
          <Plus size={16} /> Add Card
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {cards.map(card => (
          <div key={card.id} className={`relative bg-gradient-to-br ${BRAND_COLORS[card.type] || 'from-gray-700 to-gray-900'} rounded-2xl p-6 text-white overflow-hidden`}>
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/10 rounded-full" />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-white/5 rounded-full" />
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-6">
                <span className="font-bold text-sm tracking-wider">{card.type}</span>
                {card.isDefault && <span className="bg-white/20 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">Default</span>}
              </div>
              <p className="font-mono text-lg tracking-widest mb-4">•••• •••• •••• {card.last4}</p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-white/60 uppercase">Card Holder</p>
                  <p className="text-sm font-medium">{card.holder}</p>
                </div>
                <div>
                  <p className="text-[10px] text-white/60 uppercase">Expires</p>
                  <p className="text-sm font-medium">{card.expiry}</p>
                </div>
              </div>
            </div>
            <button onClick={() => setCards(c => c.filter(x => x.id !== card.id))} className="absolute top-3 right-3 w-7 h-7 bg-white/20 hover:bg-white/30 rounded-lg flex items-center justify-center transition-colors">
              <Trash2 size={12} />
            </button>
          </div>
        ))}

        {/* Add Card */}
        <button className="border-2 border-dashed border-gray-200 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 hover:border-[#10b981] hover:bg-[#10b981]/5 transition-all group min-h-[160px]">
          <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center group-hover:bg-[#10b981] transition-all">
            <Plus size={18} className="text-gray-500 group-hover:text-white" />
          </div>
          <p className="text-sm font-medium text-gray-500 group-hover:text-[#10b981] transition-colors">Add New Card</p>
        </button>
      </div>

      {/* UPI */}
      <div className="bg-white rounded-2xl border border-gray-100 p-5">
        <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <Smartphone size={16} className="text-[#10b981]" /> Saved UPI IDs
        </h3>
        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
          <Smartphone size={16} className="text-gray-500" />
          <span className="text-sm text-gray-700 font-mono">user@gpay</span>
          <span className="ml-auto text-[10px] bg-[#10b981]/10 text-[#10b981] font-semibold px-2 py-0.5 rounded-full">Verified</span>
        </div>
      </div>

      <div className="flex items-center gap-2 bg-gray-50 rounded-2xl p-4 text-xs text-gray-500">
        <Shield size={14} className="text-[#10b981] shrink-0" />
        Your payment information is encrypted and secured with 256-bit SSL. We never store your CVV.
      </div>
    </div>
  );
}
