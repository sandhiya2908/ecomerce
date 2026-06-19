'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingCart, Heart, Share2, Star, Minus, Plus,
  Truck, RotateCcw, Shield, ChevronDown, ChevronRight,
  ZoomIn, Play, GitCompare, Zap, CheckCircle2
} from 'lucide-react';
import { Product } from '@/lib/types';
import { useCartStore } from '@/store/useCartStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useCompareStore } from '@/store/useCompareStore';
import { formatPrice } from '@/lib/utils';
import ProductCard from '@/components/ui/ProductCard';

interface Props {
  product: Product;
  relatedProducts: Product[];
}

const REVIEWS = [
  { id: '1', name: 'Priya S.', avatar: 'https://i.pravatar.cc/40?img=47', rating: 5, title: 'Exceptional quality!', comment: 'Absolutely love this product. The quality is top-notch and it arrived well-packaged. Would highly recommend.', verified: true, date: '2 weeks ago', helpful: 24 },
  { id: '2', name: 'Arjun M.', avatar: 'https://i.pravatar.cc/40?img=52', rating: 5, title: 'Worth every penny', comment: 'Hesitated at first due to the price, but this is genuinely premium. You can feel the quality difference immediately.', verified: true, date: '1 month ago', helpful: 18 },
  { id: '3', name: 'Neha K.', avatar: 'https://i.pravatar.cc/40?img=44', rating: 4, title: 'Great but shipping took a while', comment: 'Product itself is fantastic. Would give 5 stars but shipping took 5 days. Still very happy overall.', verified: true, date: '1 month ago', helpful: 11 },
];

const FAQ_ITEMS = [
  { q: 'Is this product authentic and original?', a: 'Yes, 100%. All products on LUXE are sourced directly from authorized distributors and brand partners. Every item comes with original packaging, warranty card, and authenticity certificate where applicable.' },
  { q: 'What is the return policy?', a: 'We offer a 30-day hassle-free return policy. If you\'re not completely satisfied, return the product in original condition for a full refund. No questions asked.' },
  { q: 'How long does delivery take?', a: 'Standard delivery: 3-5 business days. Express delivery: 1-2 business days (available in select cities). We offer free delivery on all orders above ₹999.' },
  { q: 'Is there a warranty on this product?', a: 'Yes. This product comes with the manufacturer\'s standard warranty. Additionally, LUXE provides an extended 6-month service guarantee on all electronics.' },
];

export default function ProductDetailClient({ product, relatedProducts }: Props) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0]);
  const [selectedSize, setSelectedSize] = useState<string>();
  const [quantity, setQuantity] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 });
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'description' | 'specs' | 'reviews'>('description');
  const [addedToCart, setAddedToCart] = useState(false);

  const addItem = useCartStore(s => s.addItem);
  const { toggleItem, isWishlisted } = useWishlistStore();
  const { addItem: addCompare, isInCompare } = useCompareStore();

  const wishlisted = isWishlisted(product.id);
  const inCompare = isInCompare(product.id);
  const discountPct = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : product.discount;

  const handleAddToCart = () => {
    addItem(product, quantity, selectedColor, selectedSize);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleBuyNow = () => {
    addItem(product, quantity, selectedColor, selectedSize);
    window.location.href = '/checkout';
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({ x, y });
  };

  return (
    <div className="min-h-screen bg-[#fafaf8]">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
          <nav className="flex items-center gap-2 text-sm text-gray-500">
            <Link href="/" className="hover:text-[#0f172a] transition-colors">Home</Link>
            <ChevronRight size={14} />
            <Link href={`/category/${product.category}`} className="hover:text-[#0f172a] capitalize transition-colors">{product.category.replace('-', ' ')}</Link>
            <ChevronRight size={14} />
            <span className="text-[#0f172a] font-medium line-clamp-1">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Gallery */}
          <div className="space-y-4">
            {/* Main image */}
            <div
              className="relative bg-white rounded-3xl overflow-hidden aspect-square cursor-zoom-in border border-gray-100"
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setIsZoomed(true)}
              onMouseLeave={() => setIsZoomed(false)}
            >
              <motion.img
                key={selectedImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
                style={isZoomed ? {
                  transform: 'scale(2)',
                  transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                  transition: 'transform-origin 0s',
                } : { transform: 'scale(1)', transition: 'transform 0.3s ease' }}
              />

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2 pointer-events-none">
                {product.isNew && <span className="bg-[#0f172a] text-white text-xs font-bold px-2.5 py-1 rounded-lg">NEW</span>}
                {discountPct && discountPct > 0 && <span className="bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-lg">-{discountPct}%</span>}
              </div>

              <button className="absolute top-4 right-4 w-9 h-9 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-sm">
                <ZoomIn size={16} className="text-gray-600" />
              </button>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`w-18 h-18 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 ${i === selectedImage ? 'border-[#0f172a]' : 'border-gray-200 hover:border-gray-400'}`}
                  style={{ width: 72, height: 72 }}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
              <button className="w-18 h-18 rounded-xl border-2 border-dashed border-gray-200 hover:border-gray-400 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-all flex-shrink-0" style={{ width: 72, height: 72 }}>
                <Play size={18} />
              </button>
            </div>
          </div>

          {/* Product Info */}
          <div>
            <div className="flex items-start justify-between gap-4 mb-3">
              <div>
                <p className="text-[#10b981] text-xs font-semibold uppercase tracking-wide mb-1">{product.brand}</p>
                <h1 className="font-display text-2xl lg:text-3xl font-bold text-[#0f172a] leading-tight">{product.name}</h1>
              </div>
              <div className="flex gap-2 shrink-0">
                <button
                  onClick={() => toggleItem(product)}
                  className={`w-10 h-10 rounded-xl border-2 flex items-center justify-center transition-all ${wishlisted ? 'bg-red-50 border-red-300 text-red-500' : 'border-gray-200 text-gray-400 hover:border-red-300 hover:text-red-400'}`}
                >
                  <Heart size={16} fill={wishlisted ? 'currentColor' : 'none'} />
                </button>
                <button className="w-10 h-10 rounded-xl border-2 border-gray-200 flex items-center justify-center text-gray-400 hover:border-gray-400 transition-all">
                  <Share2 size={16} />
                </button>
                <button
                  onClick={() => addCompare(product)}
                  className={`w-10 h-10 rounded-xl border-2 flex items-center justify-center transition-all ${inCompare ? 'bg-[#10b981] border-[#10b981] text-white' : 'border-gray-200 text-gray-400 hover:border-gray-400'}`}
                >
                  <GitCompare size={16} />
                </button>
              </div>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-5">
              <div className="flex">
                {[1,2,3,4,5].map(s => (
                  <Star key={s} size={15} className={s <= Math.round(product.rating) ? 'text-amber-400 fill-current' : 'text-gray-200 fill-current'} />
                ))}
              </div>
              <span className="font-semibold text-sm text-gray-900">{product.rating}</span>
              <span className="text-gray-400 text-sm">({product.reviewCount.toLocaleString()} reviews)</span>
              <span className="text-[#10b981] text-xs font-medium bg-[#10b981]/10 px-2 py-0.5 rounded-full">Verified</span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-4 mb-6 p-4 bg-gray-50 rounded-2xl">
              <div>
                <span className="font-display text-3xl font-bold text-[#0f172a]">{formatPrice(product.price)}</span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-gray-400 line-through">{formatPrice(product.originalPrice)}</span>
                    <span className="text-green-600 font-semibold text-sm">Save {formatPrice(product.originalPrice - product.price)}</span>
                  </div>
                )}
              </div>
              {discountPct && discountPct > 0 && (
                <div className="ml-auto bg-red-500 text-white text-sm font-bold px-3 py-1.5 rounded-xl">{discountPct}% OFF</div>
              )}
            </div>

            <p className="text-gray-600 text-sm leading-relaxed mb-6">{product.shortDescription}</p>

            {/* Colors */}
            {product.colors && product.colors.length > 0 && (
              <div className="mb-5">
                <p className="text-sm font-semibold text-gray-800 mb-2.5">
                  Color: <span className="font-normal text-gray-500">{selectedColor?.name}</span>
                </p>
                <div className="flex gap-3">
                  {product.colors.map(color => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color)}
                      title={color.name}
                      className={`w-8 h-8 rounded-full border-4 transition-all duration-200 ${selectedColor?.name === color.name ? 'border-[#0f172a] scale-110 shadow-md' : 'border-gray-100 hover:border-gray-300 shadow-sm'}`}
                      style={{ backgroundColor: color.hex }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Sizes */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mb-5">
                <div className="flex justify-between items-center mb-2.5">
                  <p className="text-sm font-semibold text-gray-800">Size</p>
                  <button className="text-xs text-[#10b981] hover:underline">Size Guide</button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map(size => (
                    <button
                      key={size.name}
                      onClick={() => size.available && setSelectedSize(size.name)}
                      disabled={!size.available}
                      className={`px-4 py-2 rounded-xl text-sm border-2 font-medium transition-all ${selectedSize === size.name ? 'bg-[#0f172a] text-white border-[#0f172a]' : size.available ? 'border-gray-200 text-gray-700 hover:border-[#0f172a] hover:text-[#0f172a]' : 'border-gray-100 text-gray-300 cursor-not-allowed line-through'}`}
                    >
                      {size.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center border-2 border-gray-200 rounded-xl overflow-hidden">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="px-4 py-3 hover:bg-gray-50 transition-colors text-gray-600">
                  <Minus size={15} />
                </button>
                <span className="px-5 py-3 font-bold text-sm border-x-2 border-gray-200">{quantity}</span>
                <button onClick={() => setQuantity(q => Math.min(product.stock, q + 1))} className="px-4 py-3 hover:bg-gray-50 transition-colors text-gray-600">
                  <Plus size={15} />
                </button>
              </div>
              <div>
                <p className="text-xs text-gray-500">{product.stock > 10 ? 'In Stock' : `Only ${product.stock} left`}</p>
                <p className="text-xs text-[#10b981] font-medium">SKU: {product.sku}</p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex gap-3 mb-6">
              <button
                onClick={handleBuyNow}
                className="flex-1 bg-[#0f172a] text-white py-4 rounded-2xl font-semibold text-sm hover:bg-[#10b981] transition-all duration-300 flex items-center justify-center gap-2 magnetic-btn shadow-lg shadow-[#0f172a]/20"
              >
                <Zap size={16} /> Buy Now
              </button>
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className={`flex-1 border-2 py-4 rounded-2xl font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 magnetic-btn ${addedToCart ? 'border-[#10b981] bg-[#10b981]/10 text-[#10b981]' : 'border-[#0f172a] text-[#0f172a] hover:bg-[#0f172a] hover:text-white'}`}
              >
                {addedToCart ? <><CheckCircle2 size={16} /> Added!</> : <><ShoppingCart size={16} /> Add to Cart</>}
              </button>
            </div>

            {/* Delivery info */}
            <div className="bg-gray-50 rounded-2xl divide-y divide-gray-100">
              {[
                { icon: Truck, title: 'Free Delivery', sub: 'Enter pincode for exact delivery date', color: 'text-blue-500' },
                { icon: RotateCcw, title: 'Free 30-Day Returns', sub: 'Return for any reason, hassle-free', color: 'text-green-500' },
                { icon: Shield, title: 'Authentic Guarantee', sub: '100% original product, verified', color: 'text-[#10b981]' },
              ].map(({ icon: Icon, title, sub, color }) => (
                <div key={title} className="flex items-center gap-4 p-4">
                  <Icon size={20} className={color} />
                  <div>
                    <p className="text-sm font-semibold text-gray-800">{title}</p>
                    <p className="text-xs text-gray-500">{sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-3xl border border-gray-100 mb-16 overflow-hidden">
          <div className="flex border-b border-gray-100">
            {(['description', 'specs', 'reviews'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-4 text-sm font-semibold capitalize transition-colors ${activeTab === tab ? 'text-[#0f172a] border-b-2 border-[#0f172a]' : 'text-gray-500 hover:text-gray-700'}`}
              >
                {tab === 'reviews' ? `Reviews (${product.reviewCount.toLocaleString()})` : tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          <div className="p-6 lg:p-8">
            <AnimatePresence mode="wait">
              {activeTab === 'description' && (
                <motion.div key="desc" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                  <p className="text-gray-700 leading-relaxed mb-6">{product.description}</p>
                  <ul className="space-y-2">
                    {['Premium quality materials', 'Authentic brand product', 'Includes all original accessories', 'Manufacturer warranty included', 'Fast & free shipping above ₹999'].map(item => (
                      <li key={item} className="flex items-center gap-2 text-sm text-gray-700">
                        <CheckCircle2 size={14} className="text-[#10b981] shrink-0" /> {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
              {activeTab === 'specs' && (
                <motion.div key="specs" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                  {product.specifications ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {Object.entries(product.specifications).map(([key, val]) => (
                        <div key={key} className="flex justify-between py-3 px-4 bg-gray-50 rounded-xl">
                          <span className="text-sm font-medium text-gray-600">{key}</span>
                          <span className="text-sm text-gray-900 font-semibold">{val}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 text-sm">Specifications not available.</p>
                  )}
                </motion.div>
              )}
              {activeTab === 'reviews' && (
                <motion.div key="reviews" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
                  {REVIEWS.map(review => (
                    <div key={review.id} className="border-b border-gray-100 pb-6 last:border-0">
                      <div className="flex items-start gap-4">
                        <img src={review.avatar} alt={review.name} className="w-10 h-10 rounded-full" />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-semibold text-sm">{review.name}</span>
                            {review.verified && <CheckCircle2 size={13} className="text-[#10b981]" />}
                            <span className="text-xs text-gray-400">· {review.date}</span>
                          </div>
                          <div className="flex mb-2">
                            {[1,2,3,4,5].map(s => <Star key={s} size={12} className={s <= review.rating ? 'text-amber-400 fill-current' : 'text-gray-200 fill-current'} />)}
                          </div>
                          <h4 className="font-semibold text-sm text-gray-800 mb-1">{review.title}</h4>
                          <p className="text-gray-600 text-sm leading-relaxed">{review.comment}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* FAQ */}
        <div className="mb-16">
          <h2 className="font-display text-3xl font-bold text-[#0f172a] mb-8">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {FAQ_ITEMS.map((item, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="font-medium text-gray-800 text-sm pr-4">{item.q}</span>
                  <ChevronDown size={18} className={`text-gray-400 transition-transform shrink-0 ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="font-display text-3xl font-bold text-[#0f172a] mb-8">Related Products</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {relatedProducts.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
