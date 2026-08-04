'use client';
import { useRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Star, ShoppingCart } from 'lucide-react';
import { useAdminStore } from '@/store/useAdminStore';
import { useCartStore } from '@/store/useCartStore';
import { formatPrice } from '@/lib/utils';

export default function NewArrivals() {
  const add = useCartStore(s=>s.addItem);
  const ref = useRef<HTMLDivElement>(null);
  const PRODUCTS = useAdminStore(s => s.products);
  const scroll = (d:'l'|'r') => ref.current?.scrollBy({left:d==='l'?-220:220,behavior:'smooth'});

  return (
    <section className="py-10 bg-[#FBF5EE] border-b border-[#E8D5BB]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-[15px] font-bold text-[#1a1a1a] uppercase tracking-wide">New Arrivals</h2>
          <div className="flex items-center gap-2">
            <Link href="/new-arrivals" className="hidden sm:flex items-center gap-1 text-[11px] font-bold text-[#8B5E3C] hover:underline uppercase tracking-wide mr-2">See All <ArrowRight size={11}/></Link>
            <button onClick={()=>scroll('l')} className="w-7 h-7 bg-white border border-[#E8D5BB] flex items-center justify-center text-[#555] hover:border-[#8B5E3C] hover:text-[#8B5E3C] transition-all"><ChevronLeft size={14}/></button>
            <button onClick={()=>scroll('r')} className="w-7 h-7 bg-[#8B5E3C] border border-[#8B5E3C] flex items-center justify-center text-white hover:bg-[#7a5234] transition-all"><ChevronRight size={14}/></button>
          </div>
        </div>
        <div ref={ref} className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
          {PRODUCTS.slice(0,6).map((p,i)=>{
            const disc=p.originalPrice&&p.originalPrice>p.price?Math.round((1-p.price/p.originalPrice)*100):null;
            return (
              <motion.div key={p.id} initial={{opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*0.06}}
                className="bg-white border border-[#E8D5BB]/60 overflow-hidden group hover:shadow-md transition-all duration-250 shrink-0 w-[185px]">
                <div className="relative overflow-hidden bg-[#FBF5EE]" style={{aspectRatio:'1/1.1'}}>
                  <Link href={`/product/${p.slug}`}>
                    <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
                  </Link>
                  <span className="absolute top-2 left-2 bg-[#C9A96E] text-white text-[8px] font-bold px-1.5 py-0.5">NEW</span>
                  {disc&&<span className="absolute top-2 right-2 bg-[#c0392b] text-white text-[8px] font-bold px-1.5 py-0.5">-{disc}%</span>}
                </div>
                <div className="p-2.5 border-t border-[#E8D5BB]/40">
                  <Link href={`/product/${p.slug}`}>
                    <p className="text-[11px] font-semibold text-[#1a1a1a] line-clamp-2 mb-1 leading-snug hover:text-[#8B5E3C] transition-colors">{p.name}</p>
                  </Link>
                  <div className="flex items-center gap-0.5 mb-1">
                    {[1,2,3,4,5].map(s=><Star key={s} size={9} className={s<=Math.round(p.rating)?'text-[#C9A96E] fill-current':'text-[#ddd] fill-current'}/>)}
                    <span className="text-[9px] text-[#999] ml-0.5">({p.reviewCount})</span>
                  </div>
                  <div className="flex items-center gap-1.5 mb-2">
                    <span className="text-[12px] font-bold text-[#1a1a1a]">{formatPrice(p.price)}</span>
                    {p.originalPrice&&p.originalPrice>p.price&&<span className="text-[10px] text-[#aaa] line-through">{formatPrice(p.originalPrice)}</span>}
                  </div>
                  <button onClick={()=>add(p,1)} className="w-full bg-[#1B3A2D] hover:bg-[#2a5040] text-white text-[10px] font-bold py-1.5 transition-colors flex items-center justify-center gap-1">
                    <ShoppingCart size={9}/> ADD TO CART
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
