'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit2, Trash2, X, ToggleLeft, ToggleRight, Tag, AlertTriangle, ChevronDown } from 'lucide-react';
import { useAdminStore, AdminCoupon } from '@/store/useAdminStore';
import { formatPrice } from '@/lib/utils';
import { toast } from 'sonner';

const EMPTY: Partial<AdminCoupon> = { code:'', type:'percentage', value:0, minOrderValue:0, maxDiscount:0, usageLimit:100, usedCount:0, expiresAt:'', isActive:true };

export default function AdminCouponsPage() {
  const { coupons, addCoupon, updateCoupon, deleteCoupon, toggleCoupon } = useAdminStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem]   = useState<AdminCoupon | null>(null);
  const [form, setForm]           = useState<Partial<AdminCoupon>>(EMPTY);
  const [deleteId, setDeleteId]   = useState<string | null>(null);
  const [saving, setSaving]       = useState(false);
  const isEdit = !!editItem;

  const openAdd  = () => { setEditItem(null); setForm({...EMPTY, createdAt:new Date().toISOString().slice(0,10)}); setModalOpen(true); };
  const openEdit = (c: AdminCoupon) => { setEditItem(c); setForm({...c}); setModalOpen(true); };
  const set = (k: keyof AdminCoupon, v: unknown) => setForm(f => ({...f, [k]:v}));

  const handleSave = async () => {
    if (!form.code?.trim()) { toast.error('Coupon code is required'); return; }
    if (!form.value || Number(form.value) <= 0) { toast.error('Value must be > 0'); return; }
    setSaving(true);
    await new Promise(r => setTimeout(r, 350));
    if (isEdit) { updateCoupon(editItem!.id, form); toast.success('Coupon updated'); }
    else { addCoupon({...(form as AdminCoupon), id:`cp-${Date.now()}`, usedCount:0, createdAt:new Date().toISOString()}); toast.success('Coupon created'); }
    setSaving(false); setModalOpen(false);
  };

  const handleDelete = (id: string) => { deleteCoupon(id); setDeleteId(null); toast.success('Coupon deleted'); };

  const Inp = (props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <input {...props} className={`w-full px-3 py-2 border border-[#E8D5BB] bg-white text-[12px] text-[#1a1a1a] outline-none focus:border-[#8B5E3C] transition-colors ${props.className??''}`}/>
  );

  return (
    <div className="space-y-5 max-w-[1400px]">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-[22px] font-bold text-[#1a1a1a]">Coupons</h1>
          <p className="text-[11px] text-[#888] mt-0.5">{coupons.length} coupons · {coupons.filter(c=>c.isActive).length} active</p>
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 bg-[#1B3A2D] hover:bg-[#2a5040] text-white text-[11px] font-bold px-4 py-2.5 uppercase tracking-wide transition-colors">
          <Plus size={13}/> Create Coupon
        </button>
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {coupons.map((c,i) => (
          <motion.div key={c.id} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{delay:i*0.04}}
            className={`bg-white border overflow-hidden ${c.isActive?'border-[#E8D5BB]/60':'border-[#E8D5BB]/30 opacity-60'}`}>
            <div className={`h-1.5 ${c.type==='percentage'?'bg-[#1B3A2D]':c.type==='fixed'?'bg-[#8B5E3C]':'bg-[#C9A96E]'}`}/>
            <div className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <Tag size={12} className="text-[#8B5E3C]"/>
                    <span className="font-mono text-[15px] font-bold text-[#1a1a1a] tracking-wider">{c.code}</span>
                  </div>
                  <span className={`text-[9px] font-bold uppercase px-1.5 py-0.5 ${c.type==='percentage'?'bg-[#e8f0eb] text-[#1B3A2D]':c.type==='fixed'?'bg-[#F8EDD8] text-[#8B5E3C]':'bg-[#FBF5EE] text-[#555]'}`}>
                    {c.type.replace('_',' ')}
                  </span>
                </div>
                <div className="text-right">
                  <p className="font-display text-[22px] font-bold text-[#1a1a1a]">{c.type==='percentage'?`${c.value}%`:c.type==='fixed'?formatPrice(c.value):'Free Ship'}</p>
                </div>
              </div>
              <div className="space-y-1.5 text-[10px] text-[#888] border-t border-[#E8D5BB]/60 pt-3">
                <div className="flex justify-between"><span>Min order</span><span className="font-bold text-[#555]">{formatPrice(c.minOrderValue)}</span></div>
                {c.maxDiscount>0 && <div className="flex justify-between"><span>Max discount</span><span className="font-bold text-[#555]">{formatPrice(c.maxDiscount)}</span></div>}
                <div className="flex justify-between"><span>Usage</span><span className="font-bold text-[#555]">{c.usedCount} / {c.usageLimit}</span></div>
                {c.expiresAt && <div className="flex justify-between"><span>Expires</span><span className="font-bold text-[#555]">{new Date(c.expiresAt).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})}</span></div>}
              </div>
              {/* Usage bar */}
              <div className="w-full h-1 bg-[#E8D5BB]/60 mt-3">
                <div className="h-full bg-[#8B5E3C]" style={{width:`${Math.min((c.usedCount/c.usageLimit)*100,100)}%`}}/>
              </div>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-[#E8D5BB]/60">
                <button onClick={()=>{ toggleCoupon(c.id); toast.success(c.isActive?'Coupon disabled':'Coupon enabled'); }}
                  className={`flex items-center gap-1.5 text-[10px] font-bold uppercase transition-colors ${c.isActive?'text-[#1B3A2D]':'text-[#888]'}`}>
                  {c.isActive?<ToggleRight size={16}/>:<ToggleLeft size={16}/>} {c.isActive?'Active':'Disabled'}
                </button>
                <div className="flex gap-1.5">
                  <button onClick={()=>openEdit(c)} className="w-7 h-7 border border-[#E8D5BB] flex items-center justify-center text-[#555] hover:border-[#8B5E3C] hover:text-[#8B5E3C] transition-colors"><Edit2 size={11}/></button>
                  <button onClick={()=>setDeleteId(c.id)} className="w-7 h-7 border border-[#E8D5BB] flex items-center justify-center text-[#555] hover:border-[#6B1111] hover:text-[#6B1111] transition-colors"><Trash2 size={11}/></button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Delete confirm */}
      <AnimatePresence>
        {deleteId && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <motion.div initial={{scale:0.95}} animate={{scale:1}} exit={{scale:0.95}} className="bg-white p-6 w-full max-w-sm border border-[#E8D5BB]">
              <div className="flex items-center gap-3 mb-4"><div className="w-10 h-10 bg-[#f8e8e8] flex items-center justify-center"><AlertTriangle size={18} className="text-[#6B1111]"/></div><div><p className="text-[13px] font-bold">Delete Coupon?</p><p className="text-[11px] text-[#888]">This cannot be undone.</p></div></div>
              <div className="flex gap-2">
                <button onClick={()=>setDeleteId(null)} className="flex-1 py-2 border border-[#E8D5BB] text-[11px] font-bold uppercase tracking-wide text-[#555] hover:border-[#8B5E3C]">Cancel</button>
                <button onClick={()=>handleDelete(deleteId)} className="flex-1 py-2 bg-[#6B1111] text-white text-[11px] font-bold uppercase tracking-wide hover:bg-red-900 transition-colors">Delete</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Form Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
            <motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} exit={{opacity:0,y:16}} className="bg-white w-full max-w-md border border-[#E8D5BB]">
              <div className="flex items-center justify-between px-6 py-4 border-b border-[#E8D5BB] bg-[#FBF5EE]">
                <h2 className="font-display text-[16px] font-bold">{isEdit?'Edit Coupon':'Create Coupon'}</h2>
                <button onClick={()=>setModalOpen(false)} className="w-8 h-8 border border-[#E8D5BB] flex items-center justify-center text-[#888] hover:border-[#8B5E3C]"><X size={14}/></button>
              </div>
              <div className="p-5 space-y-3">
                <div><label className="block text-[9px] font-bold uppercase tracking-[0.15em] text-[#555] mb-1">Coupon Code *</label><Inp value={form.code??''} onChange={e=>set('code',e.target.value.toUpperCase())} placeholder="e.g. LUXE10"/></div>
                <div><label className="block text-[9px] font-bold uppercase tracking-[0.15em] text-[#555] mb-1">Type</label>
                  <div className="relative"><select value={form.type} onChange={e=>set('type',e.target.value)} className="w-full appearance-none pl-3 pr-8 py-2 border border-[#E8D5BB] bg-white text-[12px] outline-none focus:border-[#8B5E3C] cursor-pointer">
                    <option value="percentage">Percentage (%)</option><option value="fixed">Fixed Amount (₹)</option><option value="free_shipping">Free Shipping</option>
                  </select><ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#888] pointer-events-none"/></div>
                </div>
                {form.type !== 'free_shipping' && <div><label className="block text-[9px] font-bold uppercase tracking-[0.15em] text-[#555] mb-1">Value *</label><Inp type="number" min={0} value={form.value??0} onChange={e=>set('value',Number(e.target.value))} placeholder={form.type==='percentage'?'e.g. 10':'e.g. 500'}/></div>}
                <div className="grid grid-cols-2 gap-3">
                  <div><label className="block text-[9px] font-bold uppercase tracking-[0.15em] text-[#555] mb-1">Min Order (₹)</label><Inp type="number" min={0} value={form.minOrderValue??0} onChange={e=>set('minOrderValue',Number(e.target.value))}/></div>
                  <div><label className="block text-[9px] font-bold uppercase tracking-[0.15em] text-[#555] mb-1">Max Discount (₹)</label><Inp type="number" min={0} value={form.maxDiscount??0} onChange={e=>set('maxDiscount',Number(e.target.value))}/></div>
                  <div><label className="block text-[9px] font-bold uppercase tracking-[0.15em] text-[#555] mb-1">Usage Limit</label><Inp type="number" min={1} value={form.usageLimit??100} onChange={e=>set('usageLimit',Number(e.target.value))}/></div>
                  <div><label className="block text-[9px] font-bold uppercase tracking-[0.15em] text-[#555] mb-1">Expires At</label><Inp type="date" value={form.expiresAt??''} onChange={e=>set('expiresAt',e.target.value)}/></div>
                </div>
                <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={!!form.isActive} onChange={e=>set('isActive',e.target.checked)} className="w-3.5 h-3.5 accent-[#8B5E3C]"/><span className="text-[11px] font-bold text-[#555]">Active</span></label>
              </div>
              <div className="flex gap-3 px-5 py-4 border-t border-[#E8D5BB] bg-[#FBF5EE]">
                <button onClick={()=>setModalOpen(false)} className="flex-1 py-2 border border-[#E8D5BB] text-[11px] font-bold uppercase tracking-wide text-[#555] hover:border-[#8B5E3C] transition-colors">Cancel</button>
                <button onClick={handleSave} disabled={saving} className="flex-1 py-2 bg-[#1B3A2D] text-white text-[11px] font-bold uppercase tracking-wide hover:bg-[#2a5040] disabled:opacity-60 transition-colors">{saving?'Saving…':isEdit?'Save Changes':'Create'}</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
