'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ChevronDown, MoreHorizontal, Clock, Package, Truck, CheckCircle2, XCircle, Eye, FileText } from 'lucide-react';
import { useAdminStore, AdminOrder } from '@/store/useAdminStore';
import { formatPrice } from '@/lib/utils';
import { toast } from 'sonner';

const STATUSES = ['All','pending','confirmed','packed','shipped','delivered','cancelled'];
const STATUS_CFG: Record<string, {label:string;bg:string;text:string;icon:React.ElementType}> = {
  pending:   {label:'Pending',   bg:'bg-[#F8EDD8]', text:'text-[#8B5E3C]', icon:Clock},
  confirmed: {label:'Confirmed', bg:'bg-[#e8f0eb]', text:'text-[#1B3A2D]', icon:Package},
  packed:    {label:'Packed',    bg:'bg-blue-50',   text:'text-blue-700',   icon:Package},
  shipped:   {label:'Shipped',   bg:'bg-blue-50',   text:'text-blue-700',   icon:Truck},
  delivered: {label:'Delivered', bg:'bg-[#e8f0eb]', text:'text-[#1B3A2D]', icon:CheckCircle2},
  cancelled: {label:'Cancelled', bg:'bg-[#f8e8e8]', text:'text-[#6B1111]', icon:XCircle},
};
const NEXT_STATUS: Record<string, AdminOrder['status']> = {
  pending:'confirmed', confirmed:'packed', packed:'shipped', shipped:'delivered'
};

export default function AdminOrdersPage() {
  const { orders, updateOrderStatus } = useAdminStore();
  const [search, setSearch] = useState('');
  const [statusF, setStatusF] = useState('All');
  const [detail, setDetail] = useState<AdminOrder | null>(null);

  const filtered = useMemo(() => {
    let list = [...orders].sort((a,b)=>b.date.localeCompare(a.date));
    if (search) list = list.filter(o => o.id.toLowerCase().includes(search.toLowerCase()) || o.customer.toLowerCase().includes(search.toLowerCase()) || o.email.toLowerCase().includes(search.toLowerCase()));
    if (statusF !== 'All') list = list.filter(o => o.status === statusF);
    return list;
  }, [orders, search, statusF]);

  const counts = useMemo(() => {
    const c: Record<string,number> = {All:orders.length};
    STATUSES.slice(1).forEach(s => { c[s] = orders.filter(o=>o.status===s).length; });
    return c;
  }, [orders]);

  const handleStatusUpdate = (id: string, status: AdminOrder['status']) => {
    updateOrderStatus(id, status);
    toast.success(`Order ${id} marked as ${status}`);
    if (detail?.id === id) setDetail(o => o ? {...o, status} : null);
  };

  return (
    <div className="space-y-5 max-w-[1400px]">
      <div>
        <h1 className="font-display text-[22px] font-bold text-[#1a1a1a]">Orders</h1>
        <p className="text-[11px] text-[#888] mt-0.5">{orders.length} total orders</p>
      </div>

      {/* Status tabs */}
      <div className="flex flex-wrap gap-2">
        {STATUSES.map(s => (
          <button key={s} onClick={() => setStatusF(s)}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide border transition-colors ${statusF===s ? 'bg-[#1B3A2D] text-white border-[#1B3A2D]' : 'border-[#E8D5BB] text-[#555] hover:border-[#8B5E3C] bg-white'}`}>
            {s} <span className={`text-[9px] px-1.5 py-0 ${statusF===s ? 'bg-white/20 text-white' : 'bg-[#FBF5EE] text-[#888]'}`}>{counts[s]||0}</span>
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="bg-white border border-[#E8D5BB]/60 p-4">
        <div className="relative max-w-sm">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#888]"/>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by order ID or customer…"
            className="w-full pl-9 pr-8 py-2 border border-[#E8D5BB] bg-[#FBF5EE] text-[12px] outline-none focus:border-[#8B5E3C]"/>
          {search && <button onClick={()=>setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#888]"><X size={12}/></button>}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-[#E8D5BB]/60 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#FBF5EE] border-b border-[#E8D5BB]/60">
                {['Order ID','Customer','Items','Total','Payment','Status','Date','Actions'].map(h=>(
                  <th key={h} className="px-4 py-3 text-left text-[9px] font-bold uppercase tracking-[0.15em] text-[#888] whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F5EDE0]">
              {filtered.map((order, i) => {
                const s = STATUS_CFG[order.status];
                const SIcon = s.icon;
                const nextS = NEXT_STATUS[order.status];
                return (
                  <motion.tr key={order.id} initial={{opacity:0}} animate={{opacity:1}} transition={{delay:i*0.02}}
                    className="hover:bg-[#FBF5EE]/50 transition-colors">
                    <td className="px-4 py-3"><span className="font-mono text-[11px] font-bold text-[#1a1a1a]">{order.id}</span></td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <img src={order.avatar} alt="" className="w-7 h-7 object-cover"/>
                        <div><p className="text-[11px] font-bold text-[#1a1a1a]">{order.customer}</p><p className="text-[9px] text-[#888]">{order.email}</p></div>
                      </div>
                    </td>
                    <td className="px-4 py-3"><span className="text-[11px] text-[#555]">{order.items.length} item{order.items.length>1?'s':''}</span></td>
                    <td className="px-4 py-3"><span className="text-[12px] font-bold text-[#1a1a1a]">{formatPrice(order.total)}</span></td>
                    <td className="px-4 py-3"><span className="text-[10px] text-[#555]">{order.paymentMethod}</span></td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-[9px] font-bold uppercase ${s.bg} ${s.text}`}>
                        <SIcon size={9}/>{s.label}
                      </span>
                    </td>
                    <td className="px-4 py-3"><p className="text-[10px] text-[#555]">{new Date(order.date).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})}</p></td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        <button onClick={()=>setDetail(order)} className="w-7 h-7 border border-[#E8D5BB] flex items-center justify-center text-[#555] hover:border-[#8B5E3C] hover:text-[#8B5E3C] transition-colors" title="View"><Eye size={12}/></button>
                        {nextS && (
                          <button onClick={()=>handleStatusUpdate(order.id, nextS)}
                            className="px-2 py-1 bg-[#1B3A2D] text-[#C9A96E] text-[9px] font-bold uppercase tracking-wide hover:bg-[#2a5040] transition-colors whitespace-nowrap">
                            Mark {nextS}
                          </button>
                        )}
                        {order.status !== 'cancelled' && order.status !== 'delivered' && (
                          <button onClick={()=>handleStatusUpdate(order.id,'cancelled')}
                            className="w-7 h-7 border border-[#E8D5BB] flex items-center justify-center text-[#555] hover:border-[#6B1111] hover:text-[#6B1111] transition-colors" title="Cancel">
                            <XCircle size={12}/>
                          </button>
                        )}
                      </div>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="flex flex-col items-center py-12 text-[#888]">
              <Package size={28} className="mb-2 opacity-30"/>
              <p className="text-[12px] font-bold uppercase tracking-wide">No orders found</p>
            </div>
          )}
        </div>
      </div>

      {/* Order Detail Drawer */}
      <AnimatePresence>
        {detail && (
          <>
            <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 bg-black/50 z-40" onClick={()=>setDetail(null)}/>
            <motion.div initial={{x:'100%'}} animate={{x:0}} exit={{x:'100%'}} transition={{type:'tween',duration:0.25}}
              className="fixed top-0 right-0 h-screen w-full max-w-md bg-white z-50 flex flex-col border-l border-[#E8D5BB] overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-[#E8D5BB] bg-[#FBF5EE]">
                <div><p className="font-display text-[15px] font-bold text-[#1a1a1a]">Order {detail.id}</p>
                  <p className="text-[10px] text-[#888]">{new Date(detail.date).toLocaleString('en-IN')}</p></div>
                <button onClick={()=>setDetail(null)} className="w-8 h-8 border border-[#E8D5BB] flex items-center justify-center text-[#888] hover:text-[#1a1a1a] hover:border-[#8B5E3C]"><X size={14}/></button>
              </div>
              <div className="flex-1 overflow-y-auto p-5 space-y-5">
                {/* Status */}
                <div className="bg-[#FBF5EE] border border-[#E8D5BB]/60 p-4">
                  <p className="text-[9px] font-bold uppercase tracking-wide text-[#888] mb-2">Update Status</p>
                  <div className="flex flex-wrap gap-2">
                    {(Object.keys(STATUS_CFG) as AdminOrder['status'][]).map(st => (
                      <button key={st} onClick={()=>handleStatusUpdate(detail.id, st)}
                        className={`px-3 py-1.5 text-[9px] font-bold uppercase tracking-wide border transition-colors ${detail.status===st?'bg-[#1B3A2D] text-white border-[#1B3A2D]':'border-[#E8D5BB] text-[#555] hover:border-[#8B5E3C]'}`}>
                        {STATUS_CFG[st].label}
                      </button>
                    ))}
                  </div>
                </div>
                {/* Customer */}
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-wide text-[#888] mb-2">Customer</p>
                  <div className="bg-white border border-[#E8D5BB]/60 p-3">
                    <div className="flex items-center gap-3 mb-2">
                      <img src={detail.avatar} alt="" className="w-9 h-9 object-cover"/>
                      <div><p className="text-[12px] font-bold text-[#1a1a1a]">{detail.customer}</p><p className="text-[10px] text-[#888]">{detail.email}</p><p className="text-[10px] text-[#888]">{detail.phone}</p></div>
                    </div>
                    <p className="text-[11px] text-[#555] border-t border-[#E8D5BB]/60 pt-2">{detail.address}</p>
                  </div>
                </div>
                {/* Items */}
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-wide text-[#888] mb-2">Items</p>
                  <div className="space-y-2">
                    {detail.items.map((item,i)=>(
                      <div key={i} className="flex items-center gap-3 bg-white border border-[#E8D5BB]/60 p-3">
                        <img src={item.image} alt={item.name} className="w-10 h-10 object-cover border border-[#E8D5BB]"/>
                        <div className="flex-1 min-w-0"><p className="text-[11px] font-bold text-[#1a1a1a] line-clamp-1">{item.name}</p><p className="text-[10px] text-[#888]">Qty: {item.qty}</p></div>
                        <p className="text-[11px] font-bold text-[#1a1a1a]">{formatPrice(item.price*item.qty)}</p>
                      </div>
                    ))}
                  </div>
                </div>
                {/* Summary */}
                <div className="bg-white border border-[#E8D5BB]/60 p-4 space-y-2">
                  {[['Subtotal',detail.subtotal],['Shipping',detail.shipping],['Tax',detail.tax],['Discount',-detail.discount]].map(([label,val])=>(
                    <div key={String(label)} className="flex items-center justify-between text-[11px]">
                      <span className="text-[#888]">{label}</span>
                      <span className={Number(val)<0?'text-[#1B3A2D] font-bold':'text-[#555]'}>{Number(val)<0?`-${formatPrice(Math.abs(Number(val)))}`:formatPrice(Number(val))}</span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between text-[13px] font-bold border-t border-[#E8D5BB]/60 pt-2 mt-2">
                    <span className="text-[#1a1a1a]">Total</span>
                    <span className="text-[#1a1a1a]">{formatPrice(detail.total)}</span>
                  </div>
                  <p className="text-[10px] text-[#888]">Payment: {detail.paymentMethod}</p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
