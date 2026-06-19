'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { X, ShoppingCart, Plus, Minus, Trash2, Tag, ArrowRight, Package, Truck } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { formatPrice } from '@/lib/utils';
import { useState } from 'react';

export default function CartSidebar() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, getSubtotal, getShipping, getTax, getTotal, appliedCoupon, couponDiscount, applyCoupon, removeCoupon } = useCartStore();
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');

  const handleApplyCoupon = () => {
    if (!couponInput.trim()) return;
    const success = applyCoupon(couponInput);
    if (!success) {
      setCouponError('Invalid coupon code');
      setTimeout(() => setCouponError(''), 2000);
    } else {
      setCouponInput('');
    }
  };

  const subtotal = getSubtotal();
  const shipping = getShipping();
  const tax = getTax();
  const total = getTotal();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
            onClick={closeCart}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-50 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-[#0f172a] rounded-xl flex items-center justify-center">
                  <ShoppingCart size={16} className="text-white" />
                </div>
                <div>
                  <h2 className="font-semibold text-gray-900 text-base">Shopping Cart</h2>
                  <p className="text-xs text-gray-500">{items.reduce((s, i) => s + i.quantity, 0)} items</p>
                </div>
              </div>
              <button onClick={closeCart} className="w-9 h-9 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors">
                <X size={18} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {items.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center justify-center h-full gap-4 text-center"
                >
                  <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center">
                    <ShoppingCart size={32} className="text-gray-300" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-700 mb-1">Your cart is empty</p>
                    <p className="text-sm text-gray-400">Add some items to get started</p>
                  </div>
                  <button
                    onClick={closeCart}
                    className="bg-[#0f172a] text-white px-6 py-2.5 rounded-xl text-sm font-medium hover:bg-[#1e293b] transition-colors"
                  >
                    Continue Shopping
                  </button>
                </motion.div>
              ) : (
                <AnimatePresence>
                  {items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20, height: 0, marginBottom: 0 }}
                      className="flex gap-4 bg-gray-50 rounded-2xl p-3"
                    >
                      <div className="w-20 h-20 rounded-xl overflow-hidden bg-white shrink-0">
                        <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm text-gray-900 line-clamp-2 mb-1">{item.product.name}</h4>
                        {item.selectedColor && (
                          <p className="text-xs text-gray-500 mb-1">{item.selectedColor.name}</p>
                        )}
                        {item.selectedSize && (
                          <p className="text-xs text-gray-500 mb-1">Size: {item.selectedSize}</p>
                        )}
                        <p className="font-bold text-[#0f172a] text-sm">{formatPrice(item.product.price)}</p>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-2 bg-white rounded-xl border border-gray-200 p-1">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-6 h-6 rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="text-sm font-semibold w-5 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-6 h-6 rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="text-gray-400 hover:text-red-500 transition-colors p-1"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-gray-100 px-6 py-5 space-y-4">
                {/* Coupon */}
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                      onKeyDown={(e) => e.key === 'Enter' && handleApplyCoupon()}
                      placeholder="Coupon code"
                      className={`w-full pl-9 pr-3 py-2.5 text-sm border rounded-xl focus:outline-none focus:border-[#10b981] transition-colors ${couponError ? 'border-red-400' : 'border-gray-200'}`}
                    />
                  </div>
                  {appliedCoupon ? (
                    <button onClick={removeCoupon} className="px-3 py-2.5 text-sm bg-red-50 text-red-500 rounded-xl hover:bg-red-100 transition-colors whitespace-nowrap">
                      Remove
                    </button>
                  ) : (
                    <button onClick={handleApplyCoupon} className="px-4 py-2.5 text-sm bg-[#0f172a] text-white rounded-xl hover:bg-[#1e293b] transition-colors whitespace-nowrap">
                      Apply
                    </button>
                  )}
                </div>
                {appliedCoupon && (
                  <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 text-xs px-3 py-2 rounded-lg">
                    <Tag size={12} /> Code <strong>{appliedCoupon}</strong> applied — saved {formatPrice(couponDiscount)}
                  </div>
                )}
                {couponError && (
                  <p className="text-xs text-red-500">{couponError}</p>
                )}

                {/* Totals */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Subtotal</span><span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600">
                    <span className="flex items-center gap-1"><Truck size={12} /> Shipping</span>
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

                {/* Free shipping nudge */}
                {subtotal < 999 && (
                  <div className="bg-amber-50 border border-amber-100 rounded-xl px-3 py-2.5 text-xs text-amber-700 flex items-center gap-2">
                    <Package size={12} className="shrink-0" />
                    Add {formatPrice(999 - subtotal)} more for free shipping
                  </div>
                )}

                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="flex items-center justify-center gap-2 w-full bg-[#0f172a] hover:bg-[#10b981] text-white py-3.5 rounded-2xl font-semibold text-sm transition-all duration-300 magnetic-btn"
                >
                  Proceed to Checkout <ArrowRight size={16} />
                </Link>
                <button
                  onClick={closeCart}
                  className="w-full text-center text-sm text-gray-500 hover:text-gray-700 transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
