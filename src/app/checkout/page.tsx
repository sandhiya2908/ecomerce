'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, User, MapPin, CreditCard, Package, ChevronRight } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { formatPrice } from '@/lib/utils';
import StepCustomerInfo from './steps/StepCustomerInfo';
import StepShipping from './steps/StepShipping';
import StepPayment from './steps/StepPayment';
import StepReview from './steps/StepReview';
import OrderSuccessPage from './OrderSuccess';

const STEPS = [
  { id: 1, label: 'Customer Info', icon: User },
  { id: 2, label: 'Shipping', icon: MapPin },
  { id: 3, label: 'Payment', icon: CreditCard },
  { id: 4, label: 'Review', icon: Package },
];

export interface CheckoutData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
  latitude?: number;
  longitude?: number;
  paymentMethod: string;
  upiId?: string;
}

export default function CheckoutPage() {
  const [step, setStep] = useState(1);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [checkoutData, setCheckoutData] = useState<Partial<CheckoutData>>({});

  const { items, getSubtotal, getShipping, getTax, getTotal, couponDiscount } = useCartStore();

  const subtotal = getSubtotal();
  const shipping = getShipping();
  const tax = getTax();
  const total = getTotal();

  const updateData = (data: Partial<CheckoutData>) => {
    setCheckoutData(prev => ({ ...prev, ...data }));
  };

  const handlePlaceOrder = () => {
    const id = 'ORD-' + Date.now().toString().slice(-8).toUpperCase();
    setOrderId(id);
    useCartStore.getState().clearCart();
    setOrderPlaced(true);
  };

  if (orderPlaced) return <OrderSuccessPage orderId={orderId} />;

  return (
    <div className="min-h-screen bg-[#fafaf8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-display text-2xl font-bold text-[#0f172a]">Checkout</h1>
          <div className="text-sm text-gray-500">{items.length} item{items.length !== 1 ? 's' : ''}</div>
        </div>

        {/* Steps */}
        <div className="flex items-center gap-2 mb-10 overflow-x-auto no-scrollbar">
          {STEPS.map((s, i) => (
            <div key={s.id} className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => s.id < step && setStep(s.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all ${step === s.id ? 'bg-[#0f172a] text-white' : s.id < step ? 'bg-[#10b981]/10 text-[#10b981] cursor-pointer hover:bg-[#10b981]/20' : 'text-gray-400 bg-gray-100 cursor-not-allowed'}`}
              >
                {s.id < step ? (
                  <CheckCircle2 size={14} className="text-[#10b981]" />
                ) : (
                  <s.icon size={14} />
                )}
                <span className="hidden sm:block">{s.label}</span>
              </button>
              {i < STEPS.length - 1 && (
                <ChevronRight size={14} className="text-gray-300 shrink-0" />
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Steps content */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
              >
                {step === 1 && (
                  <StepCustomerInfo
                    data={checkoutData}
                    onNext={(data) => { updateData(data); setStep(2); }}
                  />
                )}
                {step === 2 && (
                  <StepShipping
                    data={checkoutData}
                    onNext={(data) => { updateData(data); setStep(3); }}
                    onBack={() => setStep(1)}
                  />
                )}
                {step === 3 && (
                  <StepPayment
                    data={checkoutData}
                    onNext={(data) => { updateData(data); setStep(4); }}
                    onBack={() => setStep(2)}
                  />
                )}
                {step === 4 && (
                  <StepReview
                    data={checkoutData}
                    items={items}
                    total={total}
                    onBack={() => setStep(3)}
                    onPlaceOrder={handlePlaceOrder}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-3xl border border-gray-100 p-6 sticky top-24">
              <h3 className="font-semibold text-gray-900 mb-5">Order Summary</h3>
              <div className="space-y-3 mb-5 max-h-64 overflow-y-auto">
                {items.map(item => (
                  <div key={item.id} className="flex gap-3">
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-gray-50 shrink-0">
                      <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-gray-800 line-clamp-1">{item.product.name}</p>
                      <p className="text-xs text-gray-400">Qty: {item.quantity}</p>
                    </div>
                    <p className="text-xs font-bold text-gray-800 shrink-0">{formatPrice(item.product.price * item.quantity)}</p>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-100 pt-4 space-y-2">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Subtotal</span><span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? <span className="text-[#10b981] font-medium">Free</span> : formatPrice(shipping)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>GST (18%)</span><span>{formatPrice(tax)}</span>
                </div>
                {couponDiscount > 0 && (
                  <div className="flex justify-between text-sm text-[#10b981]">
                    <span>Discount</span><span>-{formatPrice(couponDiscount)}</span>
                  </div>
                )}
                <div className="flex justify-between font-bold text-gray-900 text-base pt-2 border-t border-gray-100 mt-1">
                  <span>Total</span><span>{formatPrice(total)}</span>
                </div>
              </div>

              <div className="mt-4 space-y-2">
                {['Secure SSL Checkout', '100% Authentic Products', 'Free 30-Day Returns'].map(text => (
                  <div key={text} className="flex items-center gap-2 text-xs text-gray-500">
                    <CheckCircle2 size={12} className="text-[#10b981]" /> {text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
