'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit2, Trash2, X, Tags, Check, AlertTriangle } from 'lucide-react';
import { useAdminStore } from '@/store/useAdminStore';
import { Category } from '@/lib/types';
import { toast } from 'sonner';

const EMPTY: Partial<Category> = { name:'', slug:'', description:'', image:'', icon:'Tag', productCount:0, featured:false };
function slugify(s: string) { return s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''); }

export default function AdminCategoriesPage() {
  const { categories, addCategory, updateCategory, deleteCategory, toggleCategoryFeatured } = useAdminStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [editCat, setEditCat]     = useState<Category | null>(null);
  const [form, setForm]           = useState<Partial<Category>>(EMPTY);
  const [deleteId, setDeleteId]   = useState<string | null>(null);
  const [saving, setSaving]       = useState(false);
  const isEdit = !!editCat;

  const openAdd  = () => { setEditCat(null); setForm(EMPTY); setModalOpen(true); };
  const openEdit = (c: Category) => { setEditCat(c); setForm({...c}); setModalOpen(true); };
  const set = (k: keyof Category, v: unknown) =>
    setForm(f => ({ ...f, [k]: v, ...(k==='name'&&!isEdit ? {slug:slugify(String(v))} : {}) }));

  const handleSave = async () => {
    if (!form.name?.trim()) { toast.error('Name is required'); return; }
    setSaving(true);
    await new Promise(r => setTimeout(r, 350));
    if (isEdit) {
      updateCategory(editCat!.id, form);
      toast.success('Category updated');
    } else {
      addCategory({ ...(form as Category), id: `cat-${Date.now()}` });
      toast.success('Category created');
    }
    setSaving(false); setModalOpen(false);
  };

  const handleDelete = (id: string) => { deleteCategory(id); setDeleteId(null); toast.success('Category deleted'); };

  const Inp = (props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <input {...props} className={`w-full px-3 py-2 border border-[#E8D5BB] bg-white text-[12px] text-[#1a1a1a] outline-none focus:border-[#8B5E3C] transition-colors ${props.className??''}`}/>
  );

  return (
    <div className="space-y-5 max-w-[1400px]">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-[22px] font-bold text-[#1a1a1a]">Categories</h1>
          <p className="text-[11px] text-[#888] mt-0.5">{categories.length} categories · {categories.filter(c=>c.featured).length} featured</p>
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 bg-[#1B3A2D] hover:bg-[#2a5040] text-white text-[11px] font-bold px-4 py-2.5 uppercase tracking-wide transition-colors">
          <Plus size={13}/> Add Category
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {categories.map((cat, i) => (
          <motion.div key={cat.id} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{delay:i*0.03}}
            className="bg-white border border-[#E8D5BB]/60 overflow-hidden group hover:shadow-md transition-shadow">
            <div className="relative h-36 bg-[#FBF5EE] overflow-hidden">
              {cat.image
                ? <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
                : <div className="w-full h-full flex items-center justify-center"><Tags size={32} className="text-[#E8D5BB]"/></div>
              }
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"/>
              <div className="absolute top-2 right-2 flex gap-1.5">
                <button onClick={() => openEdit(cat)} className="w-7 h-7 bg-white/90 flex items-center justify-center text-[#555] hover:text-[#8B5E3C] transition-colors">
                  <Edit2 size={11}/>
                </button>
                <button onClick={() => setDeleteId(cat.id)} className="w-7 h-7 bg-white/90 flex items-center justify-center text-[#555] hover:text-[#6B1111] transition-colors">
                  <Trash2 size={11}/>
                </button>
              </div>
              {cat.featured && (
                <span className="absolute top-2 left-2 text-[8px] font-bold uppercase tracking-wide bg-[#C9A96E] text-[#1a1a1a] px-2 py-0.5">Featured</span>
              )}
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-[13px] font-bold text-[#1a1a1a]">{cat.name}</h3>
                  <p className="text-[10px] text-[#888] mt-0.5">/{cat.slug}</p>
                </div>
                <span className="text-[10px] font-bold text-[#8B5E3C] bg-[#F8EDD8] px-2 py-0.5 shrink-0">{cat.productCount}</span>
              </div>
              {cat.description && <p className="text-[11px] text-[#888] mt-2 line-clamp-2">{cat.description}</p>}
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-[#E8D5BB]/60">
                <span className="text-[9px] font-bold uppercase tracking-wide text-[#888]">{cat.subcategories?.length??0} subcategories</span>
                <button onClick={() => toggleCategoryFeatured(cat.id)}
                  className={`flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wide px-2 py-1 border transition-colors ${cat.featured ? 'bg-[#1B3A2D] text-[#C9A96E] border-[#1B3A2D]' : 'border-[#E8D5BB] text-[#555] hover:border-[#8B5E3C]'}`}>
                  {cat.featured ? <><Check size={9}/> Featured</> : 'Set Featured'}
                </button>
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
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-[#f8e8e8] flex items-center justify-center"><AlertTriangle size={18} className="text-[#6B1111]"/></div>
                <div><p className="text-[13px] font-bold">Delete Category?</p><p className="text-[11px] text-[#888]">This cannot be undone.</p></div>
              </div>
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
            <motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} exit={{opacity:0,y:16}} className="bg-white w-full max-w-lg border border-[#E8D5BB]">
              <div className="flex items-center justify-between px-6 py-4 border-b border-[#E8D5BB] bg-[#FBF5EE]">
                <h2 className="font-display text-[16px] font-bold">{isEdit ? 'Edit Category' : 'Add Category'}</h2>
                <button onClick={()=>setModalOpen(false)} className="w-8 h-8 flex items-center justify-center border border-[#E8D5BB] text-[#888] hover:text-[#1a1a1a] hover:border-[#8B5E3C] transition-colors"><X size={14}/></button>
              </div>
              <div className="p-6 space-y-4">
                <div><label className="block text-[9px] font-bold uppercase tracking-[0.15em] text-[#555] mb-1">Name *</label><Inp value={form.name??''} onChange={e=>set('name',e.target.value)} placeholder="e.g. Electronics"/></div>
                <div><label className="block text-[9px] font-bold uppercase tracking-[0.15em] text-[#555] mb-1">Slug</label><Inp value={form.slug??''} onChange={e=>set('slug',e.target.value)} placeholder="auto-generated"/></div>
                <div><label className="block text-[9px] font-bold uppercase tracking-[0.15em] text-[#555] mb-1">Description</label>
                  <textarea value={form.description??''} onChange={e=>set('description',e.target.value)} rows={2} placeholder="Optional description…" className="w-full px-3 py-2 border border-[#E8D5BB] bg-white text-[12px] text-[#1a1a1a] outline-none focus:border-[#8B5E3C] resize-none"/></div>
                <div><label className="block text-[9px] font-bold uppercase tracking-[0.15em] text-[#555] mb-1">Image URL</label><Inp value={form.image??''} onChange={e=>set('image',e.target.value)} placeholder="https://…"/>
                  {form.image && <img src={form.image} alt="" className="mt-2 h-24 w-full object-cover border border-[#E8D5BB]"/>}
                </div>
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="feat" checked={!!form.featured} onChange={e=>set('featured',e.target.checked)} className="w-3.5 h-3.5 accent-[#8B5E3C]"/>
                  <label htmlFor="feat" className="text-[11px] font-bold text-[#555] cursor-pointer">Show in Featured Categories on homepage</label>
                </div>
              </div>
              <div className="flex gap-3 px-6 py-4 border-t border-[#E8D5BB] bg-[#FBF5EE]">
                <button onClick={()=>setModalOpen(false)} className="flex-1 py-2 border border-[#E8D5BB] text-[11px] font-bold uppercase tracking-wide text-[#555] hover:border-[#8B5E3C] transition-colors">Cancel</button>
                <button onClick={handleSave} disabled={saving} className="flex-1 py-2 bg-[#1B3A2D] text-white text-[11px] font-bold uppercase tracking-wide hover:bg-[#2a5040] disabled:opacity-60 transition-colors">{saving ? 'Saving…' : isEdit ? 'Save Changes' : 'Create Category'}</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
