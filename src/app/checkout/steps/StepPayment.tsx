'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowLeft, CreditCard, Smartphone, Building2, Wallet, Truck, Check } from 'lucide-react';
import { CheckoutData } from '../page';
import { formatPrice } from '@/lib/utils';
import { useCartStore } from '@/store/useCartStore';

const PAYMENT_METHODS = [
  { id: 'upi', label: 'UPI', icon: Smartphone, sub: 'Pay via GPay, PhonePe, Paytm' },
  { id: 'card', label: 'Credit / Debit Card', icon: CreditCard, sub: 'Visa, Mastercard, RuPay' },
  { id: 'netbanking', label: 'Net Banking', icon: Building2, sub: 'All major banks supported' },
  { id: 'wallet', label: 'Wallets', icon: Wallet, sub: 'Paytm, MobiKwik, Amazon Pay' },
  { id: 'cod', label: 'Cash on Delivery', icon: Truck, sub: 'Pay when delivered' },
];

const UPI_APPS = ['GPay', 'PhonePe', 'Paytm', 'BHIM'];
const BANKS = ['SBI', 'HDFC', 'ICICI', 'Axis', 'Kotak', 'YES Bank', 'PNB', 'BOI'];

interface Props {
  data: Partial<CheckoutData>;
  onNext: (data: Partial<CheckoutData>) => void;
  onBack: () => void;
}

export default function StepPayment({ data, onNext, onBack }: Props) {
  const [method, setMethod] = useState(data.paymentMethod || 'upi');
  const [upiId, setUpiId] = useState('');
  const [selectedBank, setSelectedBank] = useState('');
  const [cardData, setCardData] = useState({ number: '', name: '', expiry: '', cvv: '' });
  const total = useCartStore(s => s.getTotal());

  const handleContinue = () => {
    onNext({ paymentMethod: method, upiId: method === 'upi' ? upiId : undefined });
  };

  return (
    <div className="bg-white rounded-3xl border border-gray-100 p-6 lg:p-8">
      <h2 className="font-display text-xl font-bold text-[#0f172a] mb-2">Payment Method</h2>
      <p className="text-gray-500 text-sm mb-6">All transactions are secured and encrypted.</p>

      <div className="space-y-3 mb-6">
        {PAYMENT_METHODS.map(pm => (
          <button
            key={pm.id}
            onClick={() => setMethod(pm.id)}
            className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all text-left ${method === pm.id ? 'border-[#10b981] bg-[#10b981]/5' : 'border-gray-200 hover:border-gray-300'}`}
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${method === pm.id ? 'bg-[#10b981] text-white' : 'bg-gray-100 text-gray-500'}`}>
              <pm.icon size={18} />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-sm text-gray-800">{pm.label}</p>
              <p className="text-xs text-gray-400">{pm.sub}</p>
            </div>
            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${method === pm.id ? 'border-[#10b981] bg-[#10b981]' : 'border-gray-300'}`}>
              {method === pm.id && <Check size={11} className="text-white" />}
            </div>
          </button>
        ))}
      </div>

      {/* Payment forms */}
      <AnimatePresence mode="wait">
        {method === 'upi' && (
          <motion.div key="upi" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="mb-6">
            <div className="flex gap-2 mb-4 overflow-x-auto no-scrollbar">
              {UPI_APPS.map(app => (
                <button key={app} onClick={() => setUpiId(`user@${app.toLowerCase()}`)} className="flex-shrink-0 px-3 py-1.5 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-xl text-xs font-medium text-gray-700 transition-colors">{app}</button>
              ))}
            </div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">UPI ID</label>
            <input value={upiId} onChange={e => setUpiId(e.target.value)} placeholder="yourname@upi" className="w-full px-4 py-3 border-2 border-gray-200 focus:border-[#10b981] rounded-xl text-sm focus:outline-none transition-colors" />
          </motion.div>
        )}

        {method === 'card' && (
          <motion.div key="card" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="mb-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Card Number</label>
              <input value={cardData.number} onChange={e => setCardData(p => ({ ...p, number: e.target.value.replace(/\D/g,'').replace(/(.{4})/g,'$1 ').trim().slice(0,19) }))} placeholder="1234 5678 9012 3456" maxLength={19} className="w-full px-4 py-3 border-2 border-gray-200 focus:border-[#10b981] rounded-xl text-sm focus:outline-none transition-colors font-mono tracking-wider" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Cardholder Name</label>
              <input value={cardData.name} onChange={e => setCardData(p => ({ ...p, name: e.target.value }))} placeholder="Name on card" className="w-full px-4 py-3 border-2 border-gray-200 focus:border-[#10b981] rounded-xl text-sm focus:outline-none transition-colors" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Expiry</label>
                <input value={cardData.expiry} onChange={e => setCardData(p => ({ ...p, expiry: e.target.value }))} placeholder="MM / YY" maxLength={7} className="w-full px-4 py-3 border-2 border-gray-200 focus:border-[#10b981] rounded-xl text-sm focus:outline-none transition-colors" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">CVV</label>
                <input value={cardData.cvv} onChange={e => setCardData(p => ({ ...p, cvv: e.target.value }))} placeholder="•••" type="password" maxLength={4} className="w-full px-4 py-3 border-2 border-gray-200 focus:border-[#10b981] rounded-xl text-sm focus:outline-none transition-colors" />
              </div>
            </div>
            <div className="flex items-center gap-3 text-xs text-gray-400">
              <CreditCard size={14} /> 256-bit SSL secured · Powered by Razorpay
            </div>
          </motion.div>
        )}

        {method === 'netbanking' && (
          <motion.div key="nb" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">Select Your Bank</label>
            <div className="grid grid-cols-4 gap-2">
              {BANKS.map(bank => (
                <button key={bank} onClick={() => setSelectedBank(bank)} className={`py-2 px-2 rounded-xl border-2 text-xs font-medium transition-all ${selectedBank === bank ? 'border-[#10b981] bg-[#10b981]/10 text-[#10b981]' : 'border-gray-200 text-gray-600 hover:border-gray-300'}`}>
                  {bank}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {method === 'cod' && (
          <motion.div key="cod" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="mb-6 bg-amber-50 border border-amber-100 rounded-2xl p-4">
            <div className="flex items-center gap-2 text-amber-700 text-sm font-semibold mb-1">
              <Truck size={15} /> Cash on Delivery
            </div>
            <p className="text-amber-600 text-xs">Keep {formatPrice(total)} ready when your order arrives. COD available for orders up to ₹50,000.</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex gap-3">
        <button type="button" onClick={onBack} className="flex items-center gap-2 px-5 py-3.5 border-2 border-gray-200 rounded-2xl text-sm font-medium hover:bg-gray-50 transition-colors">
          <ArrowLeft size={15} /> Back
        </button>
        <button onClick={handleContinue} className="flex-1 bg-[#0f172a] text-white py-3.5 rounded-2xl font-semibold text-sm hover:bg-[#10b981] transition-all flex items-center justify-center gap-2 magnetic-btn">
          Review Order <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
