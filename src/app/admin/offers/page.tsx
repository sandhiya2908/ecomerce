'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit2, Trash2, X, Zap, ToggleLeft, ToggleRight, AlertTriangle, ChevronDown } from 'lucide-react';
import { useAdminStore, AdminOffer } from '@/store/useAdminStore';
import { toast } from 'sonner';

const OFFER_TYPES = [{value:'flash_sale',label:'Flash Sale'},{value:'festival',label:'Festival Offer'},{value:'percentage',label:'Percentage Discount'},{value:'flat',label:'Flat Discount'}];
const APPLY_TO    = [{value:'store',label:'Entire Store'},{value:'category',label:'Specific Category'},{value:'product',label:'Specific Product'}];
const EMPTY: Partial<AdminOffer> = { name:'', type:'percentage', value:0, applyTo:'store', badge:'', startDate:'', endDate:'', isActive:true };

const TYPE_CFG: Record<string,{bg:string;text:string;label:string}> = {
  flash_sale: {bg:'bg-[#f8e8e8]',text:'text-[#6B1111]',label:'Flash Sale'},
  festival:   {bg:'bg-[#F8EDD8]',text:'text-[#8B5E3C]',label:'Festival'},
  percentage: {bg:'bg-[#e8f0eb]',text:'text-[#1B3A2D]',label:'Percentage'},
  flat:       {bg:'bg-blue-50',  text:'text-blue-700', label:'Flat'},
};

export default function AdminOffersPage() {
  const { offers, categories, addOffer, updateOffer, deleteOffer, toggleOffer } = useAdminStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem]   = useState<AdminOffer | null>(null);
  const [form, setForm]           = useState<Partial<AdminOffer>>(EMPTY);
  const [deleteId, setDeleteId]   = useState<string | null>(null);
  const [saving, setSaving]       = useState(false);
  const isEdit = !!editItem;

  const openAdd  = () => { setEditItem(null); setForm(EMPTY); setModalOpen(true); };
  const openEdit = (o: AdminOffer) => { setEditItem(o); setForm({...o}); setModalOpen(true); };
  const set = (k: keyof AdminOffer, v: unknown) => setForm(f => ({...f,[k]:v}));

  const handleSave = async () => {
    if (!form.name?.trim()) { toast.error('Name required'); return; }
    if (!form.value || Number(form.value) <= 0) { toast.error('Value must be > 0'); return; }
    setSaving(true);
    await new Promise(r => setTimeout(r, 350));
    if (isEdit) { updateOffer(editItem!.id, form); toast.success('Offer updated'); }
    else { addOffer({...(form as AdminOffer), id:`of-${Date.now()}`, createdAt:new Date().toISOString()}); toast.success('Offer created'); }
    setSaving(false); setModalOpen(false);
  };

  const handleDelete = (id: string) => { deleteOffer(id); setDeleteId(null); toast.success('Offer deleted'); };

  const Inp = (props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <input {...props} className={`w-full px-3 py-2 border border-[#E8D5BB] bg-white text-[12px] text-[#1a1a1a] outline-none focus:border-[#8B5E3C] ${props.className??''}`}/>
  );
  const Sel = ({value, onChange, children}: {value:string;onChange:(v:string)=>void;children:React.ReactNode}) => (
    <div className="relative"><select value={value} onChange={e=>onChange(e.target.value)} className="w-full appearance-none pl-3 pr-8 py-2 border border-[#E8D5BB] bg-white text-[12px] outline-none focus:border-[#8B5E3C] cursor-pointer">{children}</select><ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#888] pointer-events-none"/></div>
  );

  const isActive = (o: AdminOffer) => {
    const now = new Date(); const end = new Date(o.endDate);
    return o.isActive && (!o.endDate || end >= now);
  };

  return (
    <div className="space-y-5 max-w-[1400px]">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-[22px] font-bold text-[#1a1a1a]">Offers & Discounts</h1>
          <p className="text-[11px] text-[#888] mt-0.5">{offers.length} offers · {offers.filter(isActive).length} currently active</p>
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 bg-[#1B3A2D] hover:bg-[#2a5040] text-white text-[11px] font-bold px-4 py-2.5 uppercase tracking-wide transition-colors">
          <Plus size={13}/> Create Offer
        </button>
      </div>

      {/* Active banner */}
      {offers.filter(isActive).length > 0 && (
        <div className="bg-[#e8f0eb] border border-[#1B3A2D]/20 px-4 py-3 flex items-center gap-3">
          <Zap size={14} className="text-[#1B3A2D] shrink-0"/>
          <p className="text-[11px] font-bold text-[#1B3A2D]">{offers.filter(isActive).length} offer(s) are currently live on the storefront.</p>
        </div>
      )}

      {/* Offer cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {offers.map((o,i) => {
          const cfg = TYPE_CFG[o.type];
          const active = isActive(o);
          return (
            <motion.div key={o.id} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{delay:i*0.04}}
              className={`bg-white border overflow-hidden ${active?'border-[#E8D5BB]/60':'border-[#E8D5BB]/30 opacity-60'}`}>
              <div className={`px-4 py-3 flex items-center justify-between ${cfg.bg}`}>
                <div className="flex items-center gap-2">
                  <Zap size={14} className={cfg.text}/>
                  <span className={`text-[10px] font-bold uppercase tracking-wide ${cfg.text}`}>{cfg.label}</span>
                </div>
                <span className={`font-display text-[22px] font-bold ${cfg.text}`}>{o.value}{o.type==='percentage'||o.type==='flash_sale'||o.type==='festival'?'%':'₹'} OFF</span>
              </div>
              <div className="p-4">
                <h3 className="text-[13px] font-bold text-[#1a1a1a] mb-1">{o.name}</h3>
                {o.badge && <span className="inline-block text-[10px] bg-[#FBF5EE] border border-[#E8D5BB] px-2 py-0.5 text-[#555] mb-2">{o.badge}</span>}
                <div className="space-y-1 text-[10px] text-[#888]">
                  <div className="flex justify-between"><span>Applies to</span><span className="font-bold text-[#555] capitalize">{o.applyTo==='store'?'Entire Store':o.targetName??o.applyTo}</span></div>
                  <div className="flex justify-between"><span>Start</span><span className="font-bold text-[#555]">{o.startDate||'—'}</span></div>
                  <div className="flex justify-between"><span>End</span><span className="font-bold text-[#555]">{o.endDate||'—'}</span></div>
                </div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-[#E8D5BB]/60">
                  <button onClick={()=>{ toggleOffer(o.id); toast.success(o.isActive?'Offer paused':'Offer activated'); }}
                    className={`flex items-center gap-1.5 text-[10px] font-bold uppercase transition-colors ${o.isActive?'text-[#1B3A2D]':'text-[#888]'}`}>
                    {o.isActive?<ToggleRight size={16}/>:<ToggleLeft size={16}/>} {o.isActive?'Active':'Inactive'}
                  </button>
                  <div className="flex gap-1.5">
                    <button onClick={()=>openEdit(o)} className="w-7 h-7 border border-[#E8D5BB] flex items-center justify-center text-[#555] hover:border-[#8B5E3C] hover:text-[#8B5E3C] transition-colors"><Edit2 size={11}/></button>
                    <button onClick={()=>setDeleteId(o.id)} className="w-7 h-7 border border-[#E8D5BB] flex items-center justify-center text-[#555] hover:border-[#6B1111] hover:text-[#6B1111] transition-colors"><Trash2 size={11}/></button>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Delete confirm */}
      <AnimatePresence>
        {deleteId && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <motion.div initial={{scale:0.95}} animate={{scale:1}} exit={{scale:0.95}} className="bg-white p-6 w-full max-w-sm border border-[#E8D5BB]">
              <div className="flex items-center gap-3 mb-4"><div className="w-10 h-10 bg-[#f8e8e8] flex items-center justify-center"><AlertTriangle size={18} className="text-[#6B1111]"/></div><div><p className="text-[13px] font-bold">Delete Offer?</p><p className="text-[11px] text-[#888]">Cannot be undone.</p></div></div>
              <div className="flex gap-2">
                <button onClick={()=>setDeleteId(null)} className="flex-1 py-2 border border-[#E8D5BB] text-[11px] font-bold uppercase text-[#555] hover:border-[#8B5E3C]">Cancel</button>
                <button onClick={()=>handleDelete(deleteId)} className="flex-1 py-2 bg-[#6B1111] text-white text-[11px] font-bold uppercase hover:bg-red-900 transition-colors">Delete</button>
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
                <h2 className="font-display text-[16px] font-bold">{isEdit?'Edit Offer':'Create Offer'}</h2>
                <button onClick={()=>setModalOpen(false)} className="w-8 h-8 border border-[#E8D5BB] flex items-center justify-center text-[#888] hover:border-[#8B5E3C]"><X size={14}/></button>
              </div>
              <div className="p-5 space-y-3">
                <div><label className="block text-[9px] font-bold uppercase tracking-[0.15em] text-[#555] mb-1">Offer Name *</label><Inp value={form.name??''} onChange={e=>set('name',e.target.value)} placeholder="e.g. Republic Day Sale"/></div>
                <div className="grid grid-cols-2 gap-3">
                  <div><label className="block text-[9px] font-bold uppercase tracking-[0.15em] text-[#555] mb-1">Type</label><Sel value={form.type??'percentage'} onChange={v=>set('type',v)}>{OFFER_TYPES.map(t=><option key={t.value} value={t.value}>{t.label}</option>)}</Sel></div>
                  <div><label className="block text-[9px] font-bold uppercase tracking-[0.15em] text-[#555] mb-1">Value (%/₹) *</label><Inp type="number" min={0} value={form.value??0} onChange={e=>set('value',Number(e.target.value))}/></div>
                </div>
                <div><label className="block text-[9px] font-bold uppercase tracking-[0.15em] text-[#555] mb-1">Apply To</label><Sel value={form.applyTo??'store'} onChange={v=>set('applyTo',v)}>{APPLY_TO.map(a=><option key={a.value} value={a.value}>{a.label}</option>)}</Sel></div>
                {form.applyTo==='category' && (
                  <div><label className="block text-[9px] font-bold uppercase tracking-[0.15em] text-[#555] mb-1">Category</label>
                    <Sel value={form.targetId??''} onChange={v=>{ const cat=categories.find(c=>c.id===v); set('targetId',v); set('targetName',cat?.name??''); }}>
                      <option value="">Select…</option>{categories.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}
                    </Sel>
                  </div>
                )}
                <div><label className="block text-[9px] font-bold uppercase tracking-[0.15em] text-[#555] mb-1">Badge Text</label><Inp value={form.badge??''} onChange={e=>set('badge',e.target.value)} placeholder="e.g. 🇮🇳 26% OFF"/></div>
                <div className="grid grid-cols-2 gap-3">
                  <div><label className="block text-[9px] font-bold uppercase tracking-[0.15em] text-[#555] mb-1">Start Date</label><Inp type="date" value={form.startDate??''} onChange={e=>set('startDate',e.target.value)}/></div>
                  <div><label className="block text-[9px] font-bold uppercase tracking-[0.15em] text-[#555] mb-1">End Date</label><Inp type="date" value={form.endDate??''} onChange={e=>set('endDate',e.target.value)}/></div>
                </div>
                <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={!!form.isActive} onChange={e=>set('isActive',e.target.checked)} className="w-3.5 h-3.5 accent-[#8B5E3C]"/><span className="text-[11px] font-bold text-[#555]">Active (visible on storefront)</span></label>
              </div>
              <div className="flex gap-3 px-5 py-4 border-t border-[#E8D5BB] bg-[#FBF5EE]">
                <button onClick={()=>setModalOpen(false)} className="flex-1 py-2 border border-[#E8D5BB] text-[11px] font-bold uppercase text-[#555] hover:border-[#8B5E3C] transition-colors">Cancel</button>
                <button onClick={handleSave} disabled={saving} className="flex-1 py-2 bg-[#1B3A2D] text-white text-[11px] font-bold uppercase hover:bg-[#2a5040] disabled:opacity-60 transition-colors">{saving?'Saving…':isEdit?'Save':'Create'}</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
