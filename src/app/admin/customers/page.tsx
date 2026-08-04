'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Eye, ShieldBan, ShieldCheck, ShoppingBag } from 'lucide-react';
import { useAdminStore, AdminCustomer } from '@/store/useAdminStore';
import { formatPrice } from '@/lib/utils';
import { toast } from 'sonner';

export default function AdminCustomersPage() {
  const { customers, toggleCustomerBlock } = useAdminStore();
  const [search, setSearch] = useState('');
  const [statusF, setStatusF] = useState('All');
  const [detail, setDetail] = useState<AdminCustomer | null>(null);

  const filtered = useMemo(() => {
    let list = [...customers];
    if (search) list = list.filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase()) || c.phone.includes(search));
    if (statusF === 'Active')  list = list.filter(c => c.status === 'active');
    if (statusF === 'Blocked') list = list.filter(c => c.status === 'blocked');
    return list;
  }, [customers, search, statusF]);

  const handleToggle = (c: AdminCustomer) => {
    toggleCustomerBlock(c.id);
    toast.success(c.status === 'active' ? `${c.name} has been blocked` : `${c.name} has been unblocked`);
    if (detail?.id === c.id) setDetail({...c, status: c.status==='active'?'blocked':'active'});
  };

  return (
    <div className="space-y-5 max-w-[1400px]">
      <div>
        <h1 className="font-display text-[22px] font-bold text-[#1a1a1a]">Customers</h1>
        <p className="text-[11px] text-[#888] mt-0.5">{customers.length} registered customers · {customers.filter(c=>c.status==='blocked').length} blocked</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          {label:'Total Customers', value:customers.length, color:'text-[#1a1a1a]', bg:'bg-white'},
          {label:'Active',          value:customers.filter(c=>c.status==='active').length, color:'text-[#1B3A2D]', bg:'bg-white'},
          {label:'Blocked',         value:customers.filter(c=>c.status==='blocked').length, color:'text-[#6B1111]', bg:'bg-[#f8e8e8]'},
          {label:'Total Revenue',   value:formatPrice(customers.reduce((s,c)=>s+c.totalSpent,0)), color:'text-[#8B5E3C]', bg:'bg-[#F8EDD8]'},
        ].map(s=>(
          <div key={s.label} className={`${s.bg} border border-[#E8D5BB]/60 px-4 py-3`}>
            <p className={`font-display text-[20px] font-bold ${s.color}`}>{s.value}</p>
            <p className="text-[10px] font-bold text-[#555] uppercase tracking-wide mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="bg-white border border-[#E8D5BB]/60 p-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#888]"/>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by name, email, phone…"
            className="w-full pl-9 pr-8 py-2 border border-[#E8D5BB] bg-[#FBF5EE] text-[12px] outline-none focus:border-[#8B5E3C]"/>
          {search && <button onClick={()=>setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#888]"><X size={12}/></button>}
        </div>
        {['All','Active','Blocked'].map(s=>(
          <button key={s} onClick={()=>setStatusF(s)}
            className={`px-3 py-2 text-[10px] font-bold uppercase tracking-wide border transition-colors ${statusF===s?'bg-[#1B3A2D] text-white border-[#1B3A2D]':'border-[#E8D5BB] text-[#555] hover:border-[#8B5E3C]'}`}>{s}</button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white border border-[#E8D5BB]/60 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#FBF5EE] border-b border-[#E8D5BB]/60">
                {['Customer','Contact','Orders','Total Spent','Joined','Status','Actions'].map(h=>(
                  <th key={h} className="px-4 py-3 text-left text-[9px] font-bold uppercase tracking-[0.15em] text-[#888] whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F5EDE0]">
              {filtered.map((c, i) => (
                <motion.tr key={c.id} initial={{opacity:0}} animate={{opacity:1}} transition={{delay:i*0.03}}
                  className="hover:bg-[#FBF5EE]/50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img src={c.avatar} alt="" className="w-8 h-8 object-cover"/>
                      <div><p className="text-[12px] font-bold text-[#1a1a1a]">{c.name}</p>
                        <p className="text-[9px] text-[#888]">ID: {c.id}</p></div>
                    </div>
                  </td>
                  <td className="px-4 py-3"><p className="text-[11px] text-[#555]">{c.email}</p><p className="text-[10px] text-[#888]">{c.phone}</p></td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1"><ShoppingBag size={11} className="text-[#C9A96E]"/>
                      <span className="text-[12px] font-bold text-[#1a1a1a]">{c.totalOrders}</span></div>
                  </td>
                  <td className="px-4 py-3"><span className="text-[12px] font-bold text-[#8B5E3C]">{formatPrice(c.totalSpent)}</span></td>
                  <td className="px-4 py-3"><p className="text-[10px] text-[#555]">{new Date(c.joinedAt).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})}</p></td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-[9px] font-bold uppercase ${c.status==='active'?'bg-[#e8f0eb] text-[#1B3A2D]':'bg-[#f8e8e8] text-[#6B1111]'}`}>
                      {c.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <button onClick={()=>setDetail(c)} className="w-7 h-7 border border-[#E8D5BB] flex items-center justify-center text-[#555] hover:border-[#8B5E3C] hover:text-[#8B5E3C] transition-colors"><Eye size={12}/></button>
                      <button onClick={()=>handleToggle(c)}
                        className={`w-7 h-7 border flex items-center justify-center transition-colors ${c.status==='active'?'border-[#E8D5BB] text-[#555] hover:border-[#6B1111] hover:text-[#6B1111]':'border-[#E8D5BB] text-[#555] hover:border-[#1B3A2D] hover:text-[#1B3A2D]'}`}
                        title={c.status==='active'?'Block':'Unblock'}>
                        {c.status==='active'?<ShieldBan size={12}/>:<ShieldCheck size={12}/>}
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Drawer */}
      <AnimatePresence>
        {detail && (
          <>
            <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 bg-black/50 z-40" onClick={()=>setDetail(null)}/>
            <motion.div initial={{x:'100%'}} animate={{x:0}} exit={{x:'100%'}} transition={{type:'tween',duration:0.25}}
              className="fixed top-0 right-0 h-screen w-full max-w-sm bg-white z-50 flex flex-col border-l border-[#E8D5BB]">
              <div className="flex items-center justify-between px-5 py-4 border-b border-[#E8D5BB] bg-[#FBF5EE]">
                <p className="font-display text-[15px] font-bold">Customer Profile</p>
                <button onClick={()=>setDetail(null)} className="w-8 h-8 border border-[#E8D5BB] flex items-center justify-center text-[#888] hover:border-[#8B5E3C]"><X size={14}/></button>
              </div>
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                <div className="flex items-center gap-4">
                  <img src={detail.avatar} alt="" className="w-14 h-14 object-cover border border-[#E8D5BB]"/>
                  <div>
                    <p className="font-display text-[16px] font-bold text-[#1a1a1a]">{detail.name}</p>
                    <p className="text-[11px] text-[#888]">{detail.email}</p>
                    <span className={`inline-block mt-1 text-[8px] font-bold uppercase px-2 py-0.5 ${detail.status==='active'?'bg-[#e8f0eb] text-[#1B3A2D]':'bg-[#f8e8e8] text-[#6B1111]'}`}>{detail.status}</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[['Total Orders',detail.totalOrders],['Total Spent',formatPrice(detail.totalSpent)],['Joined',new Date(detail.joinedAt).toLocaleDateString('en-IN')],['Last Order',detail.lastOrderAt?new Date(detail.lastOrderAt).toLocaleDateString('en-IN'):'—']].map(([l,v])=>(
                    <div key={String(l)} className="bg-[#FBF5EE] border border-[#E8D5BB]/60 p-3">
                      <p className="text-[9px] font-bold uppercase tracking-wide text-[#888]">{l}</p>
                      <p className="text-[14px] font-bold text-[#1a1a1a] mt-0.5">{v}</p>
                    </div>
                  ))}
                </div>
                {detail.address && <div className="bg-[#FBF5EE] border border-[#E8D5BB]/60 p-3"><p className="text-[9px] font-bold uppercase tracking-wide text-[#888] mb-1">Address</p><p className="text-[11px] text-[#555]">{detail.address}</p></div>}
                <button onClick={()=>handleToggle(detail)}
                  className={`w-full py-2.5 text-[11px] font-bold uppercase tracking-wide border transition-colors ${detail.status==='active'?'bg-[#f8e8e8] text-[#6B1111] border-[#6B1111] hover:bg-[#6B1111] hover:text-white':'bg-[#e8f0eb] text-[#1B3A2D] border-[#1B3A2D] hover:bg-[#1B3A2D] hover:text-white'}`}>
                  {detail.status==='active'?'Block Customer':'Unblock Customer'}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
