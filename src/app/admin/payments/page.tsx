'use client';

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, X, CreditCard, CheckCircle2, XCircle, Clock, RotateCcw } from 'lucide-react';
import { useAdminStore } from '@/store/useAdminStore';
import { formatPrice } from '@/lib/utils';

const STATUS_CFG: Record<string,{bg:string;text:string;icon:React.ElementType}> = {
  success:  {bg:'bg-[#e8f0eb]',text:'text-[#1B3A2D]',icon:CheckCircle2},
  failed:   {bg:'bg-[#f8e8e8]',text:'text-[#6B1111]',icon:XCircle},
  pending:  {bg:'bg-[#F8EDD8]',text:'text-[#8B5E3C]',icon:Clock},
  refunded: {bg:'bg-blue-50',  text:'text-blue-700', icon:RotateCcw},
};

export default function AdminPaymentsPage() {
  const { transactions } = useAdminStore();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const filtered = useMemo(() => {
    let list = [...transactions].sort((a,b)=>b.date.localeCompare(a.date));
    if (search) list = list.filter(t => t.id.toLowerCase().includes(search.toLowerCase()) || t.orderId.toLowerCase().includes(search.toLowerCase()) || t.customer.toLowerCase().includes(search.toLowerCase()));
    if (filter !== 'All') list = list.filter(t => t.status === filter.toLowerCase());
    return list;
  }, [transactions, search, filter]);

  const totalSuccess = transactions.filter(t=>t.status==='success').reduce((s,t)=>s+t.amount,0);
  const totalPending = transactions.filter(t=>t.status==='pending').reduce((s,t)=>s+t.amount,0);
  const totalRefunded = transactions.filter(t=>t.status==='refunded').reduce((s,t)=>s+t.amount,0);

  return (
    <div className="space-y-5 max-w-[1400px]">
      <div>
        <h1 className="font-display text-[22px] font-bold text-[#1a1a1a]">Transactions</h1>
        <p className="text-[11px] text-[#888] mt-0.5">{transactions.length} transactions</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          {label:'Successful',  value:formatPrice(totalSuccess),  color:'text-[#1B3A2D]', bg:'bg-white'},
          {label:'Pending',     value:formatPrice(totalPending),  color:'text-[#8B5E3C]', bg:'bg-[#F8EDD8]'},
          {label:'Refunded',    value:formatPrice(totalRefunded), color:'text-blue-700',   bg:'bg-blue-50'},
          {label:'Failed',      value:transactions.filter(t=>t.status==='failed').length, color:'text-[#6B1111]', bg:'bg-[#f8e8e8]'},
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
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by ID, order or customer…"
            className="w-full pl-9 pr-8 py-2 border border-[#E8D5BB] bg-[#FBF5EE] text-[12px] outline-none focus:border-[#8B5E3C]"/>
          {search && <button onClick={()=>setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#888]"><X size={12}/></button>}
        </div>
        {['All','Success','Pending','Failed','Refunded'].map(f=>(
          <button key={f} onClick={()=>setFilter(f)}
            className={`px-3 py-2 text-[10px] font-bold uppercase tracking-wide border transition-colors ${filter===f?'bg-[#1B3A2D] text-white border-[#1B3A2D]':'border-[#E8D5BB] text-[#555] hover:border-[#8B5E3C]'}`}>{f}</button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white border border-[#E8D5BB]/60 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#FBF5EE] border-b border-[#E8D5BB]/60">
                {['Tx ID','Order','Customer','Amount','Method','Gateway','Status','Date'].map(h=>(
                  <th key={h} className="px-4 py-3 text-left text-[9px] font-bold uppercase tracking-[0.15em] text-[#888] whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F5EDE0]">
              {filtered.map((tx,i)=>{
                const cfg = STATUS_CFG[tx.status];
                const Icon = cfg.icon;
                return (
                  <motion.tr key={tx.id} initial={{opacity:0}} animate={{opacity:1}} transition={{delay:i*0.02}}
                    className="hover:bg-[#FBF5EE]/50 transition-colors">
                    <td className="px-4 py-3 font-mono text-[10px] text-[#888]">{tx.id}</td>
                    <td className="px-4 py-3 font-mono text-[10px] font-bold text-[#1a1a1a]">{tx.orderId}</td>
                    <td className="px-4 py-3 text-[11px] font-bold text-[#555]">{tx.customer}</td>
                    <td className="px-4 py-3 text-[12px] font-bold text-[#1a1a1a]">{formatPrice(tx.amount)}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5"><CreditCard size={11} className="text-[#C9A96E]"/><span className="text-[10px] text-[#555]">{tx.method}</span></div>
                    </td>
                    <td className="px-4 py-3 text-[10px] text-[#555]">{tx.gateway}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-[9px] font-bold uppercase ${cfg.bg} ${cfg.text}`}>
                        <Icon size={9}/>{tx.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-[10px] text-[#555]">{new Date(tx.date).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})}</td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="flex flex-col items-center py-12 text-[#888]">
              <CreditCard size={28} className="mb-2 opacity-30"/>
              <p className="text-[12px] font-bold uppercase tracking-wide">No transactions found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
