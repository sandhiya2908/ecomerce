'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Star, Shield, Truck, RotateCcw, Headphones, ChevronLeft, ChevronRight } from 'lucide-react';
import { useAdminStore } from '@/store/useAdminStore';

const SLIDES = [
  {
    id:1, tag:'New Collections',
    h1:'Timeless Beauty,', h2:'Perfected.',
    desc:'Elevate your skincare routine with luxurious, porcelain-inspired products.',
    b1:{t:'Shop Collection →',h:'/collections'}, b2:{t:'Explore More',h:'/shop'},
    img:'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1000&q=85&fit=crop',
    fi:'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=160&q=80',
    fn:'Porcelain Skin Gift Set', fp:'$120.00', bg:'#F8F0E8',
  },
  {
    id:2, tag:'Tech Essentials',
    h1:'Future-Ready', h2:'Technology.',
    desc:'Premium electronics from the world\'s finest brands for modern living.',
    b1:{t:'Shop Electronics →',h:'/category/electronics'}, b2:{t:'View Deals',h:'/deals'},
    img:'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1000&q=85&fit=crop',
    fi:'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=160&q=80',
    fn:'Sony WH-1000XM5', fp:'₹34,999', bg:'#EEF2F8',
  },
  {
    id:3, tag:'Home & Living',
    h1:'Transform Your', h2:'Space.',
    desc:'Scandinavian-inspired furniture and decor for luxury living.',
    b1:{t:'Shop Furniture →',h:'/category/furniture'}, b2:{t:'Home Decor',h:'/category/home-decor'},
    img:'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1000&q=85&fit=crop',
    fi:'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=160&q=80',
    fn:'Nordic Linen Sofa', fp:'₹89,999', bg:'#F0EBE3',
  },
];

export default function HeroSection() {
  const [idx, setIdx] = useState(0);
  const adminBanners = useAdminStore(s => s.banners);
  const sliderBanners = adminBanners.filter(b => b.isActive && b.type === 'slider');

  // Build slides: prefer admin slider banners, fallback to static SLIDES
  const ACTIVE_SLIDES = sliderBanners.length >= 2
    ? sliderBanners.sort((a,b)=>a.order-b.order).map(b => ({
        id: Number(b.id), tag: 'Featured',
        h1: b.title, h2: b.subtitle,
        desc: b.description ?? '',
        b1: {t: b.ctaText, h: b.ctaHref},
        b2: {t: 'Explore More', h: '/shop'},
        img: b.image, fi: b.image,
        fn: b.title, fp: '',
        bg: '#F8F0E8',
      }))
    : SLIDES;

  const s = ACTIVE_SLIDES[idx % ACTIVE_SLIDES.length];
  useEffect(() => { const t=setInterval(()=>setIdx(i=>(i+1)%ACTIVE_SLIDES.length),5000); return ()=>clearInterval(t); },[ACTIVE_SLIDES.length]);

  return (
    <section>
      {/* HERO */}
      <div style={{background:s.bg}} className="transition-colors duration-700 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center min-h-[500px] gap-6 py-12">

            {/* LEFT */}
            <AnimatePresence mode="wait">
              <motion.div key={s.id+'L'} initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-15}} transition={{duration:0.45}} className="order-2 lg:order-1 z-10">
                {/* tag line */}
                <p className="text-[#8B5E3C] text-[11px] font-bold uppercase tracking-[0.25em] mb-4 flex items-center gap-2">
                  {s.tag} <span className="h-px w-8 bg-[#C9A96E] inline-block"/>
                </p>
                {/* headline — Playfair Display, large, matching reference */}
                <h1 className="font-display font-bold text-[#1a1a1a] leading-[1.08] mb-5" style={{fontSize:'clamp(34px,4.5vw,54px)'}}>
                  {s.h1}<br/>
                  <em className="text-[#8B5E3C] not-italic" style={{fontStyle:'italic'}}>{s.h2}</em>
                </h1>
                <p className="text-[#555] text-[13px] leading-relaxed max-w-[320px] mb-7">{s.desc}</p>
                {/* CTA buttons — exact reference style */}
                <div className="flex flex-wrap gap-3 mb-8">
                  <Link href={s.b1.h} className="inline-flex items-center bg-[#5C1A1A] hover:bg-[#7a2222] text-white text-[11px] font-bold px-6 py-2.5 tracking-wide transition-colors">
                    {s.b1.t}
                  </Link>
                  <Link href={s.b2.h} className="inline-flex items-center border border-[#1a1a1a]/30 text-[#1a1a1a] text-[11px] font-bold px-6 py-2.5 hover:border-[#8B5E3C] hover:text-[#8B5E3C] transition-colors">
                    {s.b2.t}
                  </Link>
                </div>
                {/* mini badges */}
                <div className="flex flex-wrap gap-5">
                  {['Premium Ingredients\nCarefully Selected','Dermatologically Tested\nSafe for All Skin Types','Cruelty Free\nEthical & Kind'].map(b=>(
                    <div key={b} className="flex items-start gap-1.5">
                      <div className="w-8 h-8 border border-[#C9A96E]/40 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                        <div className="w-3 h-3 rounded-full bg-[#C9A96E]/30"/>
                      </div>
                      <div>
                        {b.split('\n').map((l,i)=>(
                          <p key={i} className={`text-[10px] ${i===0?'font-bold text-[#1a1a1a]':'text-[#777]'}`}>{l}</p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* RIGHT */}
            <AnimatePresence mode="wait">
              <motion.div key={s.id+'R'} initial={{opacity:0,scale:0.97}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:0.97}} transition={{duration:0.45}} className="order-1 lg:order-2 relative flex justify-center">
                <div className="relative w-full max-w-[420px]">
                  {/* main image — no border radius */}
                  <div className="overflow-hidden" style={{aspectRatio:'4/4.8'}}>
                    <img src={s.img} alt="" className="w-full h-full object-cover object-center"/>
                  </div>

                  {/* EXCLUSIVE GIFT SET label */}
                  <div className="absolute top-3 right-3 bg-[#1B3A2D] text-white text-[9px] font-bold px-3 py-1.5 uppercase tracking-widest">
                    Exclusive Gift Set
                  </div>

                  {/* Floating card — exact reference */}
                  <motion.div animate={{y:[0,-6,0]}} transition={{duration:3.5,repeat:Infinity,ease:'easeInOut'}}
                    className="absolute bottom-6 right-0 translate-x-2 bg-white border border-[#E8D5BB] shadow-lg p-3 w-[158px]">
                    <div className="flex items-start gap-2">
                      <img src={s.fi} alt="" className="w-11 h-11 object-cover shrink-0"/>
                      <div>
                        <p className="text-[10px] font-bold text-[#1a1a1a] leading-tight mb-0.5">{s.fn}</p>
                        <div className="flex mb-1">{[1,2,3,4,5].map(i=><Star key={i} size={8} className="text-[#C9A96E] fill-current"/>)}</div>
                        <p className="text-[11px] font-bold text-[#8B5E3C]">{s.fp}</p>
                      </div>
                    </div>
                    <button className="mt-2.5 w-full bg-[#1B3A2D] text-white text-[9px] font-bold py-1.5 hover:bg-[#2a5040] transition-colors tracking-wider">
                      ADD TO CART ♡
                    </button>
                  </motion.div>

                  {/* nav arrows — circles */}
                  <button onClick={()=>setIdx(i=>(i-1+ACTIVE_SLIDES.length)%ACTIVE_SLIDES.length)}
                    className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-8 h-8 bg-white border border-[#ddd] rounded-full flex items-center justify-center text-[#555] hover:border-[#8B5E3C] hover:text-[#8B5E3C] shadow-sm transition-all">
                    <ChevronLeft size={14}/>
                  </button>
                  <button onClick={()=>setIdx(i=>(i+1)%ACTIVE_SLIDES.length)}
                    className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-8 h-8 bg-white border border-[#ddd] rounded-full flex items-center justify-center text-[#555] hover:border-[#8B5E3C] hover:text-[#8B5E3C] shadow-sm transition-all">
                    <ChevronRight size={14}/>
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        {/* slide dots */}
        <div className="flex justify-center gap-2 pb-4">
          {ACTIVE_SLIDES.map((_,i)=>(
            <button key={i} onClick={()=>setIdx(i)}
              className={`rounded-full transition-all duration-300 ${i===idx?'bg-[#8B5E3C] w-5 h-2':'bg-[#8B5E3C]/25 w-2 h-2'}`}/>
          ))}
        </div>
      </div>

      {/* TRUST STRIP — exact reference */}
      <div className="bg-white border-y border-[#E8D5BB]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#E8D5BB]/40">
            {[
              {icon:Shield,    t:'Premium Ingredients',     s:'Carefully Selected'},
              {icon:Truck,     t:'Dermatologically Tested',  s:'Safe for All Skin Types'},
              {icon:RotateCcw, t:'Cruelty Free',            s:'Ethical & Kind'},
              {icon:Headphones,t:'Customer Support',        s:'24/7 Available'},
            ].map(({icon:Icon,t,s})=>(
              <div key={t} className="flex items-center gap-3 px-4 py-2.5">
                <Icon size={18} className="text-[#8B5E3C] shrink-0"/>
                <div>
                  <p className="text-[11px] font-bold text-[#1a1a1a]">{t}</p>
                  <p className="text-[10px] text-[#777]">{s}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
