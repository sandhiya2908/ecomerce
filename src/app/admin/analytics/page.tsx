'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, ShoppingBag, Star, BarChart2 } from 'lucide-react';
import { useAdminStore } from '@/store/useAdminStore';
import { formatPrice } from '@/lib/utils';

// ── Mock monthly data ──────────────────────────────────────────────
const MONTHS = ['Aug','Sep','Oct','Nov','Dec','Jan'];
const REVENUE_DATA = [920000,1050000,1180000,1620000,2140000,1824390];
const ORDERS_DATA  = [312,380,420,610,780,640];
const CUSTOMERS_DATA = [5200,5800,6400,7100,8200,9471];
const maxRevenue   = Math.max(...REVENUE_DATA);
const maxOrders    = Math.max(...ORDERS_DATA);
const maxCustomers = Math.max(...CUSTOMERS_DATA);

export default function AdminAnalyticsPage() {
  const { products, orders, customers } = useAdminStore();

  const totalRevenue  = orders.reduce((s,o) => o.status!=='cancelled' ? s+o.total : s, 0);
  const deliveredOrders = orders.filter(o=>o.status==='delivered').length;
  const topProducts   = [...products].sort((a,b)=>b.reviewCount-a.reviewCount).slice(0,5);
  const topCategories = Object.entries(
    products.reduce((acc,p)=>{ acc[p.category]=(acc[p.category]??0)+1; return acc; },{} as Record<string,number>)
  ).sort((a,b)=>b[1]-a[1]).slice(0,5);

  const avgOrderValue = orders.length ? Math.round(orders.reduce((s,o)=>s+o.total,0)/orders.length) : 0;

  const Bar = ({height,label,value,color,last}:{height:number;label:string;value:string;color:string;last?:boolean}) => (
    <div className="flex-1 flex flex-col items-center gap-1.5 min-w-0">
      <span className="text-[9px] text-[#888] font-bold truncate max-w-full">{value}</span>
      <motion.div initial={{height:0}} animate={{height:`${height}%`}} transition={{delay:0.15,duration:0.5,ease:'easeOut'}}
        className={`w-full min-h-[4px] ${last?color:'bg-[#E8D5BB] hover:bg-[#C9A96E]'} transition-colors`} style={{maxHeight:'100%'}}/>
      <span className="text-[9px] font-bold text-[#888] uppercase">{label}</span>
    </div>
  );

  return (
    <div className="space-y-5 max-w-[1400px]">
      <div>
        <h1 className="font-display text-[22px] font-bold text-[#1a1a1a]">Analytics</h1>
        <p className="text-[11px] text-[#888] mt-0.5">Store performance overview</p>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          {label:'Total Revenue',   value:formatPrice(totalRevenue),          icon:TrendingUp, change:'+12.4%', up:true,  iconBg:'bg-[#1B3A2D]', iconColor:'text-[#C9A96E]'},
          {label:'Total Orders',    value:orders.length,                      icon:ShoppingBag,change:'+8.1%',  up:true,  iconBg:'bg-[#F8EDD8]', iconColor:'text-[#8B5E3C]'},
          {label:'Total Customers', value:customers.length,                   icon:Users,       change:'+5.3%',  up:true,  iconBg:'bg-[#F8EDD8]', iconColor:'text-[#8B5E3C]'},
          {label:'Avg Order Value', value:formatPrice(avgOrderValue),         icon:BarChart2,   change:'+3.1%',  up:true,  iconBg:'bg-[#FBF5EE]', iconColor:'text-[#555]'},
        ].map((s,i) => {
          const Icon = s.icon;
          return (
            <motion.div key={s.label} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:i*0.07}}
              className="bg-white border border-[#E8D5BB]/60 p-5">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-9 h-9 flex items-center justify-center ${s.iconBg}`}><Icon size={16} className={s.iconColor}/></div>
                <span className={`text-[10px] font-bold ${s.up?'text-[#1B3A2D]':'text-[#6B1111]'}`}>{s.change}</span>
              </div>
              <p className="font-display text-[22px] font-bold text-[#1a1a1a] leading-none mb-1">{s.value}</p>
              <p className="text-[11px] font-bold text-[#555] uppercase tracking-wide">{s.label}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Revenue chart */}
        <div className="xl:col-span-2 bg-white border border-[#E8D5BB]/60 p-5">
          <div className="flex items-center justify-between mb-4">
            <div><h2 className="text-[12px] font-bold uppercase tracking-wide">Monthly Revenue</h2><p className="text-[10px] text-[#888]">Last 6 months</p></div>
            <span className="text-[9px] font-bold uppercase tracking-wide text-[#8B5E3C] bg-[#F8EDD8] px-2 py-1">INR ₹</span>
          </div>
          <div className="flex items-end gap-3 h-44">
            {REVENUE_DATA.map((v,i) => (
              <Bar key={i} height={(v/maxRevenue)*100} label={MONTHS[i]} value={`₹${(v/100000).toFixed(1)}L`} color="bg-[#8B5E3C]" last={i===REVENUE_DATA.length-1}/>
            ))}
          </div>
        </div>

        {/* Order status donut-like */}
        <div className="bg-white border border-[#E8D5BB]/60 p-5">
          <h2 className="text-[12px] font-bold uppercase tracking-wide mb-4">Order Status Breakdown</h2>
          <div className="space-y-3">
            {[
              {label:'Delivered', count:orders.filter(o=>o.status==='delivered').length, color:'bg-[#1B3A2D]'},
              {label:'Shipped',   count:orders.filter(o=>o.status==='shipped').length,   color:'bg-blue-500'},
              {label:'Packed',    count:orders.filter(o=>o.status==='packed').length,    color:'bg-blue-300'},
              {label:'Confirmed', count:orders.filter(o=>o.status==='confirmed').length, color:'bg-[#C9A96E]'},
              {label:'Pending',   count:orders.filter(o=>o.status==='pending').length,   color:'bg-[#8B5E3C]'},
              {label:'Cancelled', count:orders.filter(o=>o.status==='cancelled').length, color:'bg-[#6B1111]'},
            ].map(s => (
              <div key={s.label}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-bold text-[#555]">{s.label}</span>
                  <span className="text-[10px] font-bold text-[#1a1a1a]">{s.count}</span>
                </div>
                <div className="w-full h-1.5 bg-[#E8D5BB]/60">
                  <motion.div initial={{width:0}} animate={{width:orders.length?`${(s.count/orders.length)*100}%`:'0%'}} transition={{delay:0.2,duration:0.6,ease:'easeOut'}}
                    className={`h-full ${s.color}`}/>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Monthly orders + customer growth */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <div className="bg-white border border-[#E8D5BB]/60 p-5">
          <div className="mb-4"><h2 className="text-[12px] font-bold uppercase tracking-wide">Monthly Orders</h2><p className="text-[10px] text-[#888]">Last 6 months</p></div>
          <div className="flex items-end gap-3 h-36">
            {ORDERS_DATA.map((v,i)=>(
              <Bar key={i} height={(v/maxOrders)*100} label={MONTHS[i]} value={String(v)} color="bg-[#1B3A2D]" last={i===ORDERS_DATA.length-1}/>
            ))}
          </div>
        </div>
        <div className="bg-white border border-[#E8D5BB]/60 p-5">
          <div className="mb-4"><h2 className="text-[12px] font-bold uppercase tracking-wide">Customer Growth</h2><p className="text-[10px] text-[#888]">Cumulative customers</p></div>
          <div className="flex items-end gap-3 h-36">
            {CUSTOMERS_DATA.map((v,i)=>(
              <Bar key={i} height={(v/maxCustomers)*100} label={MONTHS[i]} value={v>=1000?`${(v/1000).toFixed(1)}K`:String(v)} color="bg-[#C9A96E]" last={i===CUSTOMERS_DATA.length-1}/>
            ))}
          </div>
        </div>
      </div>

      {/* Top products + Top categories */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <div className="bg-white border border-[#E8D5BB]/60 p-5">
          <h2 className="text-[12px] font-bold uppercase tracking-wide mb-4">Top Products by Reviews</h2>
          <div className="space-y-3">
            {topProducts.map((p,i)=>(
              <div key={p.id} className="flex items-center gap-3">
                <span className="text-[10px] font-bold text-[#aaa] w-4 shrink-0">{i+1}</span>
                <img src={p.images[0]} alt={p.name} className="w-9 h-9 object-cover border border-[#E8D5BB] shrink-0"/>
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] font-bold text-[#1a1a1a] line-clamp-1">{p.name}</p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <Star size={9} className="text-[#C9A96E] fill-current"/>
                    <span className="text-[9px] text-[#888]">{p.rating} · {p.reviewCount.toLocaleString()} reviews</span>
                  </div>
                </div>
                <span className="text-[11px] font-bold text-[#8B5E3C] shrink-0">{formatPrice(p.price)}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white border border-[#E8D5BB]/60 p-5">
          <h2 className="text-[12px] font-bold uppercase tracking-wide mb-4">Top Categories by Products</h2>
          <div className="space-y-3">
            {topCategories.map(([cat,count],i)=>(
              <div key={cat}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-bold text-[#1a1a1a] capitalize">{cat}</span>
                  <span className="text-[10px] font-bold text-[#8B5E3C]">{count} products</span>
                </div>
                <div className="w-full h-1.5 bg-[#E8D5BB]/60">
                  <motion.div initial={{width:0}} animate={{width:`${(count/topCategories[0][1])*100}%`}} transition={{delay:0.1+i*0.08,duration:0.5,ease:'easeOut'}}
                    className="h-full bg-[#8B5E3C]"/>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
