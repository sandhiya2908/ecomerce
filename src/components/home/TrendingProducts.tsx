'use client';
import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Heart, ShoppingCart, Star } from 'lucide-react';
import { useAdminStore } from '@/store/useAdminStore';
import { useCartStore } from '@/store/useCartStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import QuickViewModal from '@/components/ui/QuickViewModal';
import { Product } from '@/lib/types';
import { formatPrice } from '@/lib/utils';

const TABS = ['All','Electronics','Fashion','Furniture','Beauty','Watches'];

export default function TrendingProducts() {
  const [tab,setTab] = useState('All');
  const [qv,setQv]   = useState<Product|null>(null);
  const addItem      = useCartStore(s=>s.addItem);
  const {toggleItem,isWishlisted} = useWishlistStore();
  const PRODUCTS = useAdminStore(s => s.products);

  const list = (tab==='All' ? PRODUCTS : PRODUCTS.filter(p=>tab==='Fashion'?p.category.startsWith('fashion'):p.category===tab.toLowerCase())).slice(0,5);

  return (
    <>
    <section className="py-10 bg-[#FBF5EE] border-b border-[#E8D5BB]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[15px] font-bold text-[#1a1a1a] uppercase tracking-wide">Featured Products</h2>
          <Link href="/shop" className="text-[11px] font-bold text-[#8B5E3C] hover:underline flex items-center gap-1 uppercase tracking-wide">
            View All Products <ArrowRight size={11}/>
          </Link>
        </div>
        {/* tabs */}
        <div className="flex gap-1.5 mb-5 overflow-x-auto no-scrollbar">
          {TABS.map(t=>(
            <button key={t} onClick={()=>setTab(t)}
              className={`px-3 py-1 text-[11px] font-bold tracking-wide whitespace-nowrap border transition-all ${tab===t?'bg-[#8B5E3C] text-white border-[#8B5E3C]':'bg-white text-[#555] border-[#E8D5BB] hover:border-[#8B5E3C] hover:text-[#8B5E3C]'}`}>
              {t}
            </button>
          ))}
        </div>
        {/* 5-col grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {list.map((p,i)=>{
            const disc = p.originalPrice&&p.originalPrice>p.price ? Math.round((1-p.price/p.originalPrice)*100) : p.discount;
            const wl   = isWishlisted(p.id);
            return (
              <motion.div key={p.id} initial={{opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*0.06}}
                className="bg-white border border-[#E8D5BB]/60 overflow-hidden group hover:shadow-md transition-all duration-250">
                {/* image */}
                <div className="relative overflow-hidden bg-[#FBF5EE]" style={{aspectRatio:'1/1.1'}}>
                  <Link href={`/product/${p.slug}`}>
                    <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
                  </Link>
                  {/* badges */}
                  <div className="absolute top-2 left-2 flex flex-col gap-1">
                    {p.isNew    && <span className="bg-[#1B3A2D] text-white text-[8px] font-bold px-1.5 py-0.5">NEW</span>}
                    {p.isBestSeller && <span className="bg-[#8B5E3C] text-white text-[8px] font-bold px-1.5 py-0.5">BEST SELLER</span>}
                    {disc&&disc>0 && <span className="bg-[#c0392b] text-white text-[8px] font-bold px-1.5 py-0.5">-{disc}%</span>}
                  </div>
                  {/* wishlist */}
                  <button onClick={()=>toggleItem(p)} className="absolute top-2 right-2 w-6 h-6 bg-white/90 flex items-center justify-center border border-[#E8D5BB]">
                    <Heart size={10} className={wl?'fill-red-500 text-red-500':'text-[#999]'}/>
                  </button>
                </div>
                {/* info */}
                <div className="p-2.5 border-t border-[#E8D5BB]/40">
                  <Link href={`/product/${p.slug}`}>
                    <p className="text-[11px] font-semibold text-[#1a1a1a] line-clamp-2 mb-1 leading-snug hover:text-[#8B5E3C] transition-colors">{p.name}</p>
                  </Link>
                  <div className="flex items-center gap-0.5 mb-1.5">
                    {[1,2,3,4,5].map(s=><Star key={s} size={9} className={s<=Math.round(p.rating)?'text-[#C9A96E] fill-current':'text-[#ddd] fill-current'}/>)}
                    <span className="text-[9px] text-[#999] ml-0.5">({p.reviewCount})</span>
                  </div>
                  <div className="flex items-center gap-1.5 mb-2.5">
                    <span className="text-[13px] font-bold text-[#1a1a1a]">{formatPrice(p.price)}</span>
                    {p.originalPrice&&p.originalPrice>p.price && <span className="text-[11px] text-[#aaa] line-through">{formatPrice(p.originalPrice)}</span>}
                  </div>
                  <button onClick={()=>addItem(p,1)}
                    className="w-full bg-[#1B3A2D] hover:bg-[#2a5040] text-white text-[10px] font-bold py-2 tracking-wide transition-colors flex items-center justify-center gap-1">
                    <ShoppingCart size={10}/> ADD TO CART
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
    {qv && <QuickViewModal product={qv} onClose={()=>setQv(null)}/>}
    </>
  );
}
