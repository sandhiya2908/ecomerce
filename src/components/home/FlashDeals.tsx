'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ShoppingCart, Star } from 'lucide-react';
import { useAdminStore } from '@/store/useAdminStore';
import { useCartStore } from '@/store/useCartStore';
import { formatPrice } from '@/lib/utils';

function useCd(mins:number){
  const [end]=useState(()=>Date.now()+mins*60000);
  const [t,setT]=useState({d:0,h:0,m:0,s:0});
  useEffect(()=>{
    const tick=()=>{const d=Math.max(0,end-Date.now());setT({d:Math.floor(d/86400000),h:Math.floor((d%86400000)/3600000),m:Math.floor((d%3600000)/60000),s:Math.floor((d%60000)/1000)});};
    tick();const id=setInterval(tick,1000);return()=>clearInterval(id);
  },[end]);
  return t;
}

function Tbox({v,l}:{v:number;l:string}){
  return (
    <div className="text-center">
      <div className="bg-[#1a1a1a] text-white font-mono font-bold text-[15px] w-9 h-9 flex items-center justify-center">{String(v).padStart(2,'0')}</div>
      <p className="text-[9px] text-[#888] mt-0.5 uppercase tracking-wide">{l}</p>
    </div>
  );
}

export default function FlashDeals(){
  const {d,h,m,s}=useCd(360);
  const add=useCartStore(st=>st.addItem);
  const allProducts = useAdminStore(st => st.products);
  const deal=allProducts[0] ?? null;

  return (
    <section className="py-8 bg-white border-b border-[#E8D5BB]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4">

        {/* ── Row 1: Two promo banners ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* GREEN */}
          <motion.div initial={{opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true}}
            className="relative overflow-hidden flex items-center gap-4 p-6 min-h-[130px]" style={{background:'#1B3A2D'}}>
            <div className="flex-1 z-10">
              <p className="text-[#C9A96E] text-[10px] font-bold uppercase tracking-[0.2em] mb-1">Summer Essentials</p>
              <h3 className="text-white font-display text-[22px] font-bold leading-tight">Up to 30% OFF</h3>
              <p className="text-white/65 text-[11px] mb-3">On Selected Products</p>
              <Link href="/deals" className="inline-flex items-center gap-1.5 bg-[#C9A96E] hover:bg-[#b8944a] text-white text-[11px] font-bold px-4 py-2 transition-colors">
                Shop Now <ArrowRight size={10}/>
              </Link>
            </div>
            <div className="w-24 h-24 overflow-hidden opacity-80 shrink-0">
              <img src="https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=200&q=80&fit=crop" alt="" className="w-full h-full object-cover"/>
            </div>
            <div className="absolute inset-y-0 right-0 w-32 opacity-10" style={{background:'radial-gradient(ellipse at right,#C9A96E,transparent)'}}/>
          </motion.div>

          {/* RED */}
          <motion.div initial={{opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true}}
            className="relative overflow-hidden flex items-center gap-4 p-6 min-h-[130px]" style={{background:'#6B1111'}}>
            <div className="flex-1 z-10">
              <p className="text-[#C9A96E] text-[10px] font-bold uppercase tracking-[0.2em] mb-1">Free Gift</p>
              <h3 className="text-white font-display text-[22px] font-bold leading-tight">On Orders Over $100</h3>
              <p className="text-white/65 text-[11px] mb-3">Limited time offer!</p>
              <Link href="/deals" className="inline-flex items-center gap-1.5 bg-[#C9A96E] hover:bg-[#b8944a] text-white text-[11px] font-bold px-4 py-2 transition-colors">
                Shop Now <ArrowRight size={10}/>
              </Link>
            </div>
            <div className="w-24 h-24 overflow-hidden opacity-80 shrink-0">
              <img src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=200&q=80&fit=crop" alt="" className="w-full h-full object-cover"/>
            </div>
            <div className="absolute inset-y-0 right-0 w-32 opacity-10" style={{background:'radial-gradient(ellipse at right,#C9A96E,transparent)'}}/>
          </motion.div>
        </div>

        {/* ── Row 2: Deal of week + Reviews ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* DEAL */}
          {deal && (
          <motion.div initial={{opacity:0,y:10}} whileInView={{opacity:1,y:0}} viewport={{once:true}}
            className="border border-[#E8D5BB]/60 flex items-center gap-5 p-5" style={{background:'#F8EDD8'}}>
            <div className="w-16 h-16 overflow-hidden bg-white border border-[#E8D5BB] shrink-0">
              <img src={deal.images[0]} alt="" className="w-full h-full object-cover"/>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[#8B5E3C] text-[9px] font-bold uppercase tracking-[0.2em] mb-0.5">Deal of the Week</p>
              <h4 className="font-bold text-[13px] text-[#1a1a1a] mb-0.5 line-clamp-1">{deal.name}</h4>
              <p className="text-[#777] text-[10px] mb-2 line-clamp-1">{deal.shortDescription}</p>
              <div className="flex items-center gap-2">
                <span className="font-bold text-[16px] text-[#8B5E3C]">{formatPrice(deal.price)}</span>
                {deal.originalPrice && <span className="text-[11px] text-[#aaa] line-through">{formatPrice(deal.originalPrice)}</span>}
              </div>
            </div>
            <div className="shrink-0 text-center">
              <p className="text-[9px] text-[#777] uppercase tracking-wide mb-2">Ends In</p>
              <div className="flex items-end gap-1 mb-3 justify-center">
                <Tbox v={d} l="Days"/><span className="text-[#8B5E3C] font-bold pb-4">:</span>
                <Tbox v={h} l="Hrs"/><span className="text-[#8B5E3C] font-bold pb-4">:</span>
                <Tbox v={m} l="Mins"/><span className="text-[#8B5E3C] font-bold pb-4">:</span>
                <Tbox v={s} l="Secs"/>
              </div>
              <button onClick={()=>add(deal,1)}
                className="bg-[#8B5E3C] hover:bg-[#7a5234] text-white text-[10px] font-bold px-4 py-2 tracking-wide flex items-center gap-1 mx-auto transition-colors">
                <ShoppingCart size={10}/> Shop the Deal
              </button>
            </div>
          </motion.div>
          )}

          {/* REVIEW TEASER */}
          <motion.div initial={{opacity:0,y:10}} whileInView={{opacity:1,y:0}} viewport={{once:true}}
            className="border border-[#E8D5BB]/60 bg-white flex flex-col justify-center p-6">
            <p className="text-[#8B5E3C] text-[10px] font-bold uppercase tracking-[0.2em] mb-3">What Our Customers Say</p>
            <div className="flex items-start gap-2 mb-4">
              <span className="text-[#C9A96E] font-display text-[42px] leading-none mt-1">&ldquo;</span>
              <p className="text-[#555] text-[12px] leading-relaxed italic">
                LUXE has completely transformed my skincare routine. The quality is exceptional and my skin has never felt better!
              </p>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src="https://i.pravatar.cc/40?img=47" alt="" className="w-9 h-9 object-cover rounded-full border border-[#E8D5BB]"/>
                <div>
                  <p className="text-[12px] font-bold text-[#1a1a1a]">Sophia L.</p>
                  <div className="flex">{[1,2,3,4,5].map(i=><Star key={i} size={9} className="text-[#C9A96E] fill-current"/>)}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="w-7 h-7 border border-[#E8D5BB] flex items-center justify-center text-[#555] hover:border-[#8B5E3C] text-xs">‹</button>
                <button className="w-7 h-7 border border-[#E8D5BB] flex items-center justify-center text-[#555] hover:border-[#8B5E3C] text-xs">›</button>
              </div>
            </div>
            <div className="flex gap-1 mt-3">
              {[1,2,3].map(i=><div key={i} className={`h-1.5 rounded-full ${i===1?'w-4 bg-[#8B5E3C]':'w-1.5 bg-[#E8D5BB]'}`}/>)}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
