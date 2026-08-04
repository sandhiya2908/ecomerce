'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit2, Trash2, X, Image, ToggleLeft, ToggleRight, AlertTriangle, ChevronDown, ArrowUp, ArrowDown } from 'lucide-react';
import { useAdminStore, AdminBanner } from '@/store/useAdminStore';
import { toast } from 'sonner';

const BANNER_TYPES = [{value:'hero',label:'Hero Banner'},{value:'slider',label:'Homepage Slider'},{value:'promotional',label:'Promotional Banner'}];
const EMPTY: Partial<AdminBanner> = { title:'', subtitle:'', description:'', image:'', ctaText:'Shop Now', ctaHref:'/shop', type:'hero', order:1, isActive:true };

const TYPE_CFG: Record<string,{bg:string;text:string}> = {
  hero:        {bg:'bg-[#1B3A2D]',  text:'text-[#C9A96E]'},
  slider:      {bg:'bg-[#F8EDD8]',  text:'text-[#8B5E3C]'},
  promotional: {bg:'bg-blue-50',    text:'text-blue-700'},
};

export default function AdminBannersPage() {
  const { banners, addBanner, updateBanner, deleteBanner, toggleBanner, reorderBanners } = useAdminStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem]   = useState<AdminBanner | null>(null);
  const [form, setForm]           = useState<Partial<AdminBanner>>(EMPTY);
  const [deleteId, setDeleteId]   = useState<string | null>(null);
  const [saving, setSaving]       = useState(false);
  const isEdit = !!editItem;

  const sorted = [...banners].sort((a,b)=>a.order-b.order);

  const openAdd  = () => { setEditItem(null); setForm({...EMPTY, order:banners.length+1, createdAt:new Date().toISOString()}); setModalOpen(true); };
  const openEdit = (b: AdminBanner) => { setEditItem(b); setForm({...b}); setModalOpen(true); };
  const set = (k: keyof AdminBanner, v: unknown) => setForm(f => ({...f,[k]:v}));

  const handleSave = async () => {
    if (!form.title?.trim()) { toast.error('Title required'); return; }
    if (!form.image?.trim()) { toast.error('Image URL required'); return; }
    setSaving(true);
    await new Promise(r => setTimeout(r, 350));
    if (isEdit) { updateBanner(editItem!.id, form); toast.success('Banner updated'); }
    else { addBanner({...(form as AdminBanner), id:`b-${Date.now()}`}); toast.success('Banner created'); }
    setSaving(false); setModalOpen(false);
  };

  const moveUp = (id: string) => {
    const ids = sorted.map(b=>b.id);
    const idx = ids.indexOf(id);
    if (idx <= 0) return;
    [ids[idx-1], ids[idx]] = [ids[idx], ids[idx-1]];
    reorderBanners(ids);
  };
  const moveDown = (id: string) => {
    const ids = sorted.map(b=>b.id);
    const idx = ids.indexOf(id);
    if (idx >= ids.length-1) return;
    [ids[idx], ids[idx+1]] = [ids[idx+1], ids[idx]];
    reorderBanners(ids);
  };

  const Inp = (props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <input {...props} className={`w-full px-3 py-2 border border-[#E8D5BB] bg-white text-[12px] text-[#1a1a1a] outline-none focus:border-[#8B5E3C] ${props.className??''}`}/>
  );

  return (
    <div className="space-y-5 max-w-[1400px]">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-[22px] font-bold text-[#1a1a1a]">Banner Management</h1>
          <p className="text-[11px] text-[#888] mt-0.5">{banners.length} banners · {banners.filter(b=>b.isActive).length} active</p>
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 bg-[#1B3A2D] hover:bg-[#2a5040] text-white text-[11px] font-bold px-4 py-2.5 uppercase tracking-wide transition-colors">
          <Plus size={13}/> Add Banner
        </button>
      </div>

      {/* Banner list */}
      <div className="space-y-3">
        {sorted.map((b, i) => {
          const cfg = TYPE_CFG[b.type];
          return (
            <motion.div key={b.id} layout initial={{opacity:0}} animate={{opacity:1}}
              className={`bg-white border overflow-hidden ${b.isActive?'border-[#E8D5BB]/60':'border-[#E8D5BB]/30'}`}>
              <div className="flex items-stretch">
                {/* Preview */}
                <div className="w-40 sm:w-56 shrink-0 relative overflow-hidden bg-[#FBF5EE]">
                  {b.image
                    ? <img src={b.image} alt={b.title} className={`w-full h-full object-cover ${!b.isActive?'opacity-40':''}`}/>
                    : <div className="w-full h-full flex items-center justify-center min-h-[100px]"><Image size={24} className="text-[#E8D5BB]"/></div>
                  }
                  <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent"/>
                  <div className="absolute bottom-2 left-2">
                    <span className={`text-[8px] font-bold uppercase px-2 py-0.5 ${cfg.bg} ${cfg.text}`}>{b.type}</span>
                  </div>
                </div>
                {/* Info */}
                <div className="flex-1 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className={`text-[13px] font-bold ${b.isActive?'text-[#1a1a1a]':'text-[#888]'}`}>{b.title}</h3>
                      <p className="text-[11px] text-[#888]">{b.subtitle}</p>
                      {b.description && <p className="text-[10px] text-[#aaa] mt-0.5 line-clamp-1">{b.description}</p>}
                      <div className="flex items-center gap-3 mt-2">
                        <span className="text-[10px] text-[#555]">CTA: <strong>{b.ctaText}</strong> → {b.ctaHref}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {/* Reorder */}
                      <div className="flex flex-col gap-0.5">
                        <button onClick={()=>moveUp(b.id)} disabled={i===0} className="w-6 h-6 border border-[#E8D5BB] flex items-center justify-center text-[#888] hover:border-[#8B5E3C] disabled:opacity-30"><ArrowUp size={10}/></button>
                        <button onClick={()=>moveDown(b.id)} disabled={i===sorted.length-1} className="w-6 h-6 border border-[#E8D5BB] flex items-center justify-center text-[#888] hover:border-[#8B5E3C] disabled:opacity-30"><ArrowDown size={10}/></button>
                      </div>
                      <button onClick={()=>openEdit(b)} className="w-8 h-8 border border-[#E8D5BB] flex items-center justify-center text-[#555] hover:border-[#8B5E3C] hover:text-[#8B5E3C] transition-colors"><Edit2 size={12}/></button>
                      <button onClick={()=>setDeleteId(b.id)} className="w-8 h-8 border border-[#E8D5BB] flex items-center justify-center text-[#555] hover:border-[#6B1111] hover:text-[#6B1111] transition-colors"><Trash2 size={12}/></button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-[#E8D5BB]/60">
                    <span className="text-[9px] font-bold text-[#888] uppercase tracking-wide">Order #{i+1}</span>
                    <button onClick={()=>{ toggleBanner(b.id); toast.success(b.isActive?'Banner hidden':'Banner activated'); }}
                      className={`flex items-center gap-1.5 text-[10px] font-bold uppercase transition-colors ${b.isActive?'text-[#1B3A2D]':'text-[#888]'}`}>
                      {b.isActive?<ToggleRight size={16}/>:<ToggleLeft size={16}/>} {b.isActive?'Active':'Hidden'}
                    </button>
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
              <div className="flex items-center gap-3 mb-4"><div className="w-10 h-10 bg-[#f8e8e8] flex items-center justify-center"><AlertTriangle size={18} className="text-[#6B1111]"/></div><div><p className="text-[13px] font-bold">Delete Banner?</p><p className="text-[11px] text-[#888]">Cannot be undone.</p></div></div>
              <div className="flex gap-2">
                <button onClick={()=>setDeleteId(null)} className="flex-1 py-2 border border-[#E8D5BB] text-[11px] font-bold uppercase text-[#555] hover:border-[#8B5E3C]">Cancel</button>
                <button onClick={()=>{ deleteBanner(deleteId); setDeleteId(null); toast.success('Banner deleted'); }} className="flex-1 py-2 bg-[#6B1111] text-white text-[11px] font-bold uppercase hover:bg-red-900 transition-colors">Delete</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Form Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 bg-black/60 z-50 flex items-start justify-center p-4 overflow-y-auto">
            <motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} exit={{opacity:0,y:16}} className="bg-white w-full max-w-lg my-4 border border-[#E8D5BB]">
              <div className="flex items-center justify-between px-6 py-4 border-b border-[#E8D5BB] bg-[#FBF5EE]">
                <h2 className="font-display text-[16px] font-bold">{isEdit?'Edit Banner':'Add Banner'}</h2>
                <button onClick={()=>setModalOpen(false)} className="w-8 h-8 border border-[#E8D5BB] flex items-center justify-center text-[#888] hover:border-[#8B5E3C]"><X size={14}/></button>
              </div>
              <div className="p-5 space-y-3">
                <div><label className="block text-[9px] font-bold uppercase tracking-[0.15em] text-[#555] mb-1">Title *</label><Inp value={form.title??''} onChange={e=>set('title',e.target.value)} placeholder="e.g. Redefine Luxury"/></div>
                <div><label className="block text-[9px] font-bold uppercase tracking-[0.15em] text-[#555] mb-1">Subtitle</label><Inp value={form.subtitle??''} onChange={e=>set('subtitle',e.target.value)} placeholder="e.g. New Collection 2025"/></div>
                <div><label className="block text-[9px] font-bold uppercase tracking-[0.15em] text-[#555] mb-1">Description</label>
                  <textarea value={form.description??''} onChange={e=>set('description',e.target.value)} rows={2} className="w-full px-3 py-2 border border-[#E8D5BB] bg-white text-[12px] outline-none focus:border-[#8B5E3C] resize-none"/>
                </div>
                <div><label className="block text-[9px] font-bold uppercase tracking-[0.15em] text-[#555] mb-1">Image URL *</label><Inp value={form.image??''} onChange={e=>set('image',e.target.value)} placeholder="https://…"/>
                  {form.image && <img src={form.image} alt="" className="mt-2 h-28 w-full object-cover border border-[#E8D5BB]"/>}
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div><label className="block text-[9px] font-bold uppercase tracking-[0.15em] text-[#555] mb-1">CTA Text</label><Inp value={form.ctaText??''} onChange={e=>set('ctaText',e.target.value)} placeholder="Shop Now"/></div>
                  <div><label className="block text-[9px] font-bold uppercase tracking-[0.15em] text-[#555] mb-1">CTA Link</label><Inp value={form.ctaHref??''} onChange={e=>set('ctaHref',e.target.value)} placeholder="/shop"/></div>
                </div>
                <div><label className="block text-[9px] font-bold uppercase tracking-[0.15em] text-[#555] mb-1">Banner Type</label>
                  <div className="relative"><select value={form.type??'hero'} onChange={e=>set('type',e.target.value)} className="w-full appearance-none pl-3 pr-8 py-2 border border-[#E8D5BB] bg-white text-[12px] outline-none focus:border-[#8B5E3C] cursor-pointer">
                    {BANNER_TYPES.map(t=><option key={t.value} value={t.value}>{t.label}</option>)}
                  </select><ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#888] pointer-events-none"/></div>
                </div>
                <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={!!form.isActive} onChange={e=>set('isActive',e.target.checked)} className="w-3.5 h-3.5 accent-[#8B5E3C]"/><span className="text-[11px] font-bold text-[#555]">Active (show on storefront)</span></label>
              </div>
              <div className="flex gap-3 px-5 py-4 border-t border-[#E8D5BB] bg-[#FBF5EE]">
                <button onClick={()=>setModalOpen(false)} className="flex-1 py-2 border border-[#E8D5BB] text-[11px] font-bold uppercase text-[#555] hover:border-[#8B5E3C] transition-colors">Cancel</button>
                <button onClick={handleSave} disabled={saving} className="flex-1 py-2 bg-[#1B3A2D] text-white text-[11px] font-bold uppercase hover:bg-[#2a5040] disabled:opacity-60 transition-colors">{saving?'Saving…':isEdit?'Save Changes':'Add Banner'}</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
