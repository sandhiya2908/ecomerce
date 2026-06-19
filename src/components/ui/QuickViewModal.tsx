'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingCart, Heart, Star, Minus, Plus, ArrowRight, Truck, RotateCcw, Shield } from 'lucide-react';
import { Product } from '@/lib/types';
import { useCartStore } from '@/store/useCartStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import { formatPrice } from '@/lib/utils';

interface QuickViewModalProps {
  product: Product;
  onClose: () => void;
}

export default function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0]);
  const [selectedSize, setSelectedSize] = useState<string>();
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore(s => s.addItem);
  const { toggleItem, isWishlisted } = useWishlistStore();

  const handleAddToCart = () => {
    addItem(product, quantity, selectedColor, selectedSize);
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full overflow-hidden max-h-[90vh] overflow-y-auto"
          onClick={e => e.stopPropagation()}
        >
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Images */}
            <div className="bg-gray-50 p-6">
              <div className="relative aspect-square rounded-2xl overflow-hidden mb-4">
                <img src={product.images[selectedImage]} alt={product.name} className="w-full h-full object-cover" />
                {product.discount && (
                  <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-md">-{product.discount}%</span>
                )}
              </div>
              <div className="flex gap-2">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`w-14 h-14 rounded-xl overflow-hidden border-2 transition-all ${i === selectedImage ? 'border-[#0f172a]' : 'border-gray-200 hover:border-gray-300'}`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Info */}
            <div className="p-6 relative">
              <button onClick={onClose} className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
                <X size={16} />
              </button>

              <p className="text-[#10b981] text-xs font-semibold uppercase tracking-wide mb-1">{product.brand}</p>
              <h2 className="font-semibold text-gray-900 text-xl leading-snug mb-3">{product.name}</h2>

              <div className="flex items-center gap-2 mb-4">
                <div className="flex">
                  {[1,2,3,4,5].map(s => (
                    <Star key={s} size={14} className={s <= Math.round(product.rating) ? 'text-amber-400 fill-current' : 'text-gray-200 fill-current'} />
                  ))}
                </div>
                <span className="text-sm text-gray-500">({product.reviewCount.toLocaleString()} reviews)</span>
              </div>

              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl font-bold text-[#0f172a]">{formatPrice(product.price)}</span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="text-gray-400 line-through">{formatPrice(product.originalPrice)}</span>
                )}
              </div>

              {/* Colors */}
              {product.colors && (
                <div className="mb-5">
                  <p className="text-sm font-medium text-gray-700 mb-2">Color: <span className="font-normal text-gray-500">{selectedColor?.name}</span></p>
                  <div className="flex gap-2">
                    {product.colors.map(color => (
                      <button
                        key={color.name}
                        onClick={() => setSelectedColor(color)}
                        title={color.name}
                        className={`w-7 h-7 rounded-full border-2 transition-all ${selectedColor?.name === color.name ? 'border-[#0f172a] scale-110' : 'border-transparent hover:border-gray-400'}`}
                        style={{ backgroundColor: color.hex, boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.1)' }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Sizes */}
              {product.sizes && (
                <div className="mb-5">
                  <p className="text-sm font-medium text-gray-700 mb-2">Size</p>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map(size => (
                      <button
                        key={size.name}
                        onClick={() => size.available && setSelectedSize(size.name)}
                        disabled={!size.available}
                        className={`px-3 py-1.5 rounded-lg text-sm border transition-all ${selectedSize === size.name ? 'bg-[#0f172a] text-white border-[#0f172a]' : size.available ? 'border-gray-200 hover:border-gray-400 text-gray-700' : 'border-gray-100 text-gray-300 cursor-not-allowed line-through'}`}
                      >
                        {size.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Qty */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                  <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="px-3 py-2 hover:bg-gray-50 transition-colors">
                    <Minus size={14} />
                  </button>
                  <span className="px-4 py-2 font-semibold text-sm">{quantity}</span>
                  <button onClick={() => setQuantity(q => Math.min(product.stock, q + 1))} className="px-3 py-2 hover:bg-gray-50 transition-colors">
                    <Plus size={14} />
                  </button>
                </div>
                <span className="text-xs text-gray-500">{product.stock} in stock</span>
              </div>

              {/* CTAs */}
              <div className="flex gap-3 mb-5">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 flex items-center justify-center gap-2 bg-[#0f172a] text-white py-3 rounded-xl font-medium text-sm hover:bg-[#10b981] transition-colors"
                >
                  <ShoppingCart size={16} /> Add to Cart
                </button>
                <button
                  onClick={() => toggleItem(product)}
                  className={`w-12 flex items-center justify-center rounded-xl border-2 transition-all ${isWishlisted(product.id) ? 'bg-red-50 border-red-300 text-red-500' : 'border-gray-200 text-gray-500 hover:border-red-300 hover:text-red-500'}`}
                >
                  <Heart size={16} fill={isWishlisted(product.id) ? 'currentColor' : 'none'} />
                </button>
              </div>

              <Link href={`/product/${product.slug}`} onClick={onClose} className="flex items-center justify-center gap-2 text-sm text-[#0f172a] font-medium hover:text-[#10b981] transition-colors">
                View Full Details <ArrowRight size={14} />
              </Link>

              {/* Trust */}
              <div className="mt-5 pt-5 border-t border-gray-100 space-y-2">
                {[
                  { icon: Truck, text: 'Free delivery on orders above ₹999' },
                  { icon: RotateCcw, text: '30-day easy return policy' },
                  { icon: Shield, text: '100% authentic & verified product' },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-2 text-xs text-gray-500">
                    <Icon size={13} className="text-[#10b981]" /> {text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
