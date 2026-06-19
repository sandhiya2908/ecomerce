'use client';

import { useState } from 'react';
import { ArrowLeft, CheckCircle2, Loader2, MapPin, CreditCard, Package } from 'lucide-react';
import { CheckoutData } from '../page';
import { CartItem } from '@/lib/types';
import { formatPrice } from '@/lib/utils';

interface Props {
  data: Partial<CheckoutData>;
  items: CartItem[];
  total: number;
  onBack: () => void;
  onPlaceOrder: () => void;
}

export default function StepReview({ data, items, total, onBack, onPlaceOrder }: Props) {
  const [isPlacing, setIsPlacing] = useState(false);

  const handlePlace = async () => {
    setIsPlacing(true);
    await new Promise(r => setTimeout(r, 2000));
    onPlaceOrder();
  };

  const paymentLabel: Record<string, string> = {
    upi: 'UPI Payment',
    card: 'Credit / Debit Card',
    netbanking: 'Net Banking',
    wallet: 'Digital Wallet',
    cod: 'Cash on Delivery',
  };

  return (
    <div className="bg-white rounded-3xl border border-gray-100 p-6 lg:p-8">
      <h2 className="font-display text-xl font-bold text-[#0f172a] mb-6">Review Your Order</h2>

      {/* Delivery address */}
      <div className="bg-gray-50 rounded-2xl p-4 mb-4">
        <div className="flex items-center gap-2 mb-2">
          <MapPin size={15} className="text-[#10b981]" />
          <span className="text-sm font-semibold text-gray-800">Delivery Address</span>
        </div>
        <p className="text-sm text-gray-600">
          {data.firstName} {data.lastName} · {data.phone}
        </p>
        <p className="text-sm text-gray-600 mt-0.5">
          {data.address}, {data.city}, {data.state} - {data.pincode}
        </p>
      </div>

      {/* Payment method */}
      <div className="bg-gray-50 rounded-2xl p-4 mb-4">
        <div className="flex items-center gap-2 mb-2">
          <CreditCard size={15} className="text-[#10b981]" />
          <span className="text-sm font-semibold text-gray-800">Payment Method</span>
        </div>
        <p className="text-sm text-gray-600">{paymentLabel[data.paymentMethod || 'cod'] || data.paymentMethod}</p>
        {data.upiId && <p className="text-xs text-gray-400 mt-0.5">{data.upiId}</p>}
      </div>

      {/* Items */}
      <div className="bg-gray-50 rounded-2xl p-4 mb-6">
        <div className="flex items-center gap-2 mb-3">
          <Package size={15} className="text-[#10b981]" />
          <span className="text-sm font-semibold text-gray-800">Order Items ({items.length})</span>
        </div>
        <div className="space-y-3">
          {items.map(item => (
            <div key={item.id} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg overflow-hidden bg-white shrink-0">
                <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-gray-800 line-clamp-1">{item.product.name}</p>
                <p className="text-xs text-gray-400">Qty: {item.quantity}</p>
              </div>
              <p className="text-xs font-bold text-gray-800">{formatPrice(item.product.price * item.quantity)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Total */}
      <div className="bg-[#0f172a] rounded-2xl p-4 mb-6 flex items-center justify-between">
        <span className="text-white font-semibold">Total Amount</span>
        <span className="font-display text-xl font-bold text-[#10b981]">{formatPrice(total)}</span>
      </div>

      <div className="flex gap-3">
        <button type="button" onClick={onBack} className="flex items-center gap-2 px-5 py-3.5 border-2 border-gray-200 rounded-2xl text-sm font-medium hover:bg-gray-50 transition-colors" disabled={isPlacing}>
          <ArrowLeft size={15} /> Back
        </button>
        <button
          onClick={handlePlace}
          disabled={isPlacing}
          className="flex-1 bg-[#10b981] text-white py-3.5 rounded-2xl font-semibold text-sm hover:bg-[#059669] transition-all flex items-center justify-center gap-2 disabled:opacity-80 magnetic-btn shadow-lg shadow-[#10b981]/30"
        >
          {isPlacing ? (
            <><Loader2 size={16} className="animate-spin" /> Placing Order...</>
          ) : (
            <><CheckCircle2 size={16} /> Place Order</>
          )}
        </button>
      </div>
    </div>
  );
}
