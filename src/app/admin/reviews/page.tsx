'use client';

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Star, Check, X, Trash2, Search, AlertTriangle } from 'lucide-react';
import { useAdminStore, AdminReview } from '@/store/useAdminStore';
import { toast } from 'sonner';

const STATUS_CFG: Record<string,{bg:string;text:string;label:string}> = {
  pending:  {bg:'bg-[#F8EDD8]',text:'text-[#8B5E3C]',label:'Pending'},
  approved: {bg:'bg-[#e8f0eb]',text:'text-[#1B3A2D]',label:'Approved'},
  rejected: {bg:'bg-[#f8e8e8]',text:'text-[#6B1111]',label:'Rejected'},
};

export default function AdminReviewsPage() {
  const { reviews, updateReviewStatus, deleteReview } = useAdminStore();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const filtered = useMemo(() => {
    let list = [...reviews].sort((a,b)=>b.createdAt.localeCompare(a.createdAt));
    if (search) list = list.filter(r => r.productName.toLowerCase().includes(search.toLowerCase()) || r.userName.toLowerCase().includes(search.toLowerCase()));
    if (filter !== 'All') list = list.filter(r => r.status === filter.toLowerCase());
    return list;
  }, [reviews, search, filter]);

  const handleApprove = (id: string) => { updateReviewStatus(id,'approved'); toast.success('Review approved'); };
  const handleReject  = (id: string) => { updateReviewStatus(id,'rejected'); toast.success('Review rejected'); };
  const handleDelete  = (id: string) => { deleteReview(id); toast.success('Review deleted'); };

  const pending  = reviews.filter(r=>r.status==='pending').length;
  const approved = reviews.filter(r=>r.status==='approved').length;
  const rejected = reviews.filter(r=>r.status==='rejected').length;

  return (
    <div className="space-y-5 max-w-[1400px]">
      <div>
        <h1 className="font-display text-[22px] font-bold text-[#1a1a1a]">Reviews</h1>
        <p className="text-[11px] text-[#888] mt-0.5">{reviews.length} reviews · {pending} pending moderation</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[{label:'Pending',value:pending,color:'text-[#8B5E3C]',bg:'bg-[#F8EDD8]'},{label:'Approved',value:approved,color:'text-[#1B3A2D]',bg:'bg-white'},{label:'Rejected',value:rejected,color:'text-[#6B1111]',bg:'bg-white'}].map(s=>(
          <div key={s.label} className={`${s.bg} border border-[#E8D5BB]/60 px-4 py-3`}>
            <p className={`font-display text-[22px] font-bold ${s.color}`}>{s.value}</p>
            <p className="text-[10px] font-bold text-[#555] uppercase tracking-wide">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="bg-white border border-[#E8D5BB]/60 p-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#888]"/>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by product or reviewer…"
            className="w-full pl-9 pr-4 py-2 border border-[#E8D5BB] bg-[#FBF5EE] text-[12px] outline-none focus:border-[#8B5E3C]"/>
        </div>
        {['All','Pending','Approved','Rejected'].map(f=>(
          <button key={f} onClick={()=>setFilter(f)}
            className={`px-3 py-2 text-[10px] font-bold uppercase tracking-wide border transition-colors ${filter===f?'bg-[#1B3A2D] text-white border-[#1B3A2D]':'border-[#E8D5BB] text-[#555] hover:border-[#8B5E3C]'}`}>{f}</button>
        ))}
      </div>

      {/* Reviews list */}
      <div className="space-y-3">
        {filtered.map((r, i) => {
          const cfg = STATUS_CFG[r.status];
          return (
            <motion.div key={r.id} initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} transition={{delay:i*0.03}}
              className="bg-white border border-[#E8D5BB]/60 p-4">
              <div className="flex items-start gap-4">
                {/* Product */}
                <img src={r.productImage} alt="" className="w-14 h-14 object-cover border border-[#E8D5BB] shrink-0"/>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3 flex-wrap">
                    <div>
                      <p className="text-[11px] font-bold text-[#8B5E3C] uppercase tracking-wide">{r.productName}</p>
                      <div className="flex items-center gap-1 mt-0.5">
                        {Array.from({length:5}).map((_,j)=>(
                          <Star key={j} size={11} className={j<r.rating?'text-[#C9A96E] fill-current':'text-[#E8D5BB]'}/>
                        ))}
                        <span className="text-[10px] font-bold text-[#555] ml-1">{r.rating}/5</span>
                      </div>
                    </div>
                    <span className={`inline-flex items-center px-2 py-0.5 text-[9px] font-bold uppercase ${cfg.bg} ${cfg.text}`}>{cfg.label}</span>
                  </div>
                  {r.title && <p className="text-[12px] font-bold text-[#1a1a1a] mt-2">{r.title}</p>}
                  <p className="text-[11px] text-[#555] mt-1 line-clamp-3">{r.comment}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <div className="flex items-center gap-2">
                      <img src={r.userAvatar} alt="" className="w-5 h-5 object-cover"/>
                      <span className="text-[10px] font-bold text-[#888]">{r.userName}</span>
                      {r.verified && <span className="text-[8px] bg-[#e8f0eb] text-[#1B3A2D] font-bold uppercase px-1.5 py-0.5">Verified</span>}
                    </div>
                    <span className="text-[9px] text-[#aaa]">{new Date(r.createdAt).toLocaleDateString('en-IN')}</span>
                  </div>
                </div>
                {/* Actions */}
                <div className="flex flex-col gap-1.5 shrink-0">
                  {r.status !== 'approved' && (
                    <button onClick={()=>handleApprove(r.id)} className="flex items-center gap-1 px-2.5 py-1.5 bg-[#1B3A2D] text-[#C9A96E] text-[9px] font-bold uppercase hover:bg-[#2a5040] transition-colors">
                      <Check size={10}/> Approve
                    </button>
                  )}
                  {r.status !== 'rejected' && (
                    <button onClick={()=>handleReject(r.id)} className="flex items-center gap-1 px-2.5 py-1.5 border border-[#E8D5BB] text-[#555] text-[9px] font-bold uppercase hover:border-[#8B5E3C] transition-colors">
                      <X size={10}/> Reject
                    </button>
                  )}
                  <button onClick={()=>handleDelete(r.id)} className="flex items-center gap-1 px-2.5 py-1.5 border border-[#E8D5BB] text-[#888] text-[9px] font-bold uppercase hover:border-[#6B1111] hover:text-[#6B1111] transition-colors">
                    <Trash2 size={10}/> Delete
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
        {filtered.length === 0 && (
          <div className="flex flex-col items-center py-14 bg-white border border-[#E8D5BB]/60 text-[#888]">
            <Star size={28} className="mb-2 opacity-30"/>
            <p className="text-[12px] font-bold uppercase tracking-wide">No reviews found</p>
          </div>
        )}
      </div>
    </div>
  );
}
