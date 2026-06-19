'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingCart, Eye, Star, GitCompare, Zap } from 'lucide-react';
import { Product } from '@/lib/types';
import { useCartStore } from '@/store/useCartStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useCompareStore } from '@/store/useCompareStore';
import { formatPrice } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
  variant?: 'default' | 'compact' | 'horizontal';
}

export default function ProductCard({ product, onQuickView, variant = 'default' }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isAddingCart, setIsAddingCart] = useState(false);
  const addItem = useCartStore(s => s.addItem);
  const { toggleItem, isWishlisted } = useWishlistStore();
  const { addItem: addCompare, isInCompare } = useCompareStore();
  const wishlisted = isWishlisted(product.id);
  const inCompare = isInCompare(product.id);

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsAddingCart(true);
    addItem(product, 1, product.colors?.[0]);
    setTimeout(() => setIsAddingCart(false), 800);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleItem(product);
  };

  const handleCompare = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addCompare(product);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onQuickView?.(product);
  };

  const discountPct = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : product.discount;

  return (
    <motion.div
      className="group relative bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-gray-200 hover:shadow-xl transition-all duration-300"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
    >
      {/* Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
        {product.isNew && (
          <span className="bg-[#0f172a] text-white text-[10px] font-bold px-2 py-1 rounded-md tracking-wide uppercase">New</span>
        )}
        {discountPct && discountPct > 0 && (
          <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-md">-{discountPct}%</span>
        )}
        {product.isBestSeller && (
          <span className="bg-amber-400 text-[#0f172a] text-[10px] font-bold px-2 py-1 rounded-md uppercase">Hot</span>
        )}
        {product.stock <= 5 && product.stock > 0 && (
          <span className="bg-orange-500 text-white text-[10px] font-bold px-2 py-1 rounded-md">Only {product.stock} left</span>
        )}
      </div>

      {/* Wishlist button */}
      <button
        onClick={handleWishlist}
        className={`absolute top-3 right-3 z-10 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 ${wishlisted ? 'bg-red-500 text-white scale-110' : 'bg-white/90 text-gray-400 hover:text-red-500 hover:bg-white shadow-sm'}`}
      >
        <Heart size={16} fill={wishlisted ? 'currentColor' : 'none'} />
      </button>

      {/* Image */}
      <Link href={`/product/${product.slug}`}>
        <div className="relative overflow-hidden bg-gray-50 aspect-product">
          <img
            src={isHovered && product.hoverImage ? product.hoverImage : product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
          />

          {/* Action Bar on Hover */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.2 }}
                className="absolute bottom-3 left-3 right-3 flex gap-2"
              >
                <button
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 ${product.stock === 0 ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : isAddingCart ? 'bg-[#10b981] text-white scale-95' : 'bg-[#0f172a] text-white hover:bg-[#10b981]'}`}
                >
                  {isAddingCart ? (
                    <><Zap size={12} /> Added!</>
                  ) : product.stock === 0 ? (
                    'Out of Stock'
                  ) : (
                    <><ShoppingCart size={12} /> Add to Cart</>
                  )}
                </button>
                {onQuickView && (
                  <button onClick={handleQuickView} className="w-9 h-9 bg-white/90 hover:bg-white rounded-xl flex items-center justify-center text-gray-700 shadow-sm transition-colors shrink-0">
                    <Eye size={14} />
                  </button>
                )}
                <button onClick={handleCompare} className={`w-9 h-9 rounded-xl flex items-center justify-center shadow-sm transition-colors shrink-0 ${inCompare ? 'bg-[#10b981] text-white' : 'bg-white/90 hover:bg-white text-gray-700'}`}>
                  <GitCompare size={14} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Link>

      {/* Info */}
      <div className="p-4">
        <p className="text-xs text-[#10b981] font-medium mb-1 uppercase tracking-wide">{product.brand}</p>
        <Link href={`/product/${product.slug}`}>
          <h3 className="font-medium text-gray-900 text-sm line-clamp-2 mb-2 hover:text-[#0f172a] transition-colors leading-snug">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={11}
                className={star <= Math.round(product.rating) ? 'text-amber-400 fill-current' : 'text-gray-200 fill-current'}
              />
            ))}
          </div>
          <span className="text-xs text-gray-400">({product.reviewCount.toLocaleString()})</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="font-bold text-gray-900 text-base">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-gray-400 text-sm line-through">{formatPrice(product.originalPrice)}</span>
          )}
        </div>

        {/* Color options */}
        {product.colors && product.colors.length > 1 && (
          <div className="flex gap-1.5 mt-2">
            {product.colors.slice(0, 4).map((color) => (
              <div
                key={color.name}
                title={color.name}
                className="w-4 h-4 rounded-full border-2 border-white shadow-sm ring-1 ring-gray-200"
                style={{ backgroundColor: color.hex }}
              />
            ))}
            {product.colors.length > 4 && (
              <span className="text-[10px] text-gray-400 flex items-center">+{product.colors.length - 4}</span>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}
