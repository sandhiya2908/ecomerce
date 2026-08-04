'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Edit2, AlertTriangle, Package, CheckCircle2 } from 'lucide-react';
import { useAdminStore } from '@/store/useAdminStore';
import { Product } from '@/lib/types';
import { toast } from 'sonner';

export default function AdminInventoryPage() {
  const { products, updateProduct } = useAdminStore();
  const [search, setSearch]   = useState('');
  const [filter, setFilter]   = useState('All');
  const [editItem, setEditItem] = useState<Product | null>(null);
  const [newStock, setNewStock] = useState(0);
  const [saving, setSaving]   = useState(false);

  const filtered = useMemo(() => {
    let list = [...products].sort((a,b) => a.stock - b.stock);
    if (search) list = list.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase()));
    if (filter === 'Out of Stock') list = list.filter(p => p.stock === 0);
    if (filter === 'Low Stock')    list = list.filter(p => p.stock > 0 && p.stock < 20);
    if (filter === 'In Stock')     list = list.filter(p => p.stock >= 20);
    return list;
  }, [products, search, filter]);

  const outOfStock = products.filter(p => p.stock === 0).length;
  const lowStock   = products.filter(p => p.stock > 0 && p.stock < 20).length;
  const inStock    = products.filter(p => p.stock >= 20).length;
  const totalUnits = products.reduce((s,p) => s + p.stock, 0);

  const openEdit = (p: Product) => { setEditItem(p); setNewStock(p.stock); };

  const handleSave = async () => {
    if (!editItem) return;
    setSaving(true);
    await new Promise(r => setTimeout(r, 350));
    updateProduct(editItem.id, { stock: newStock });
    toast.success(`Stock updated to ${newStock} for ${editItem.name}`);
    setSaving(false);
    setEditItem(null);
  };

  const stockLevel = (s: number) => s === 0 ? 'out' : s < 10 ? 'critical' : s < 20 ? 'low' : 'ok';
  const stockColor = (s: number) => ({out:'text-[#6B1111]',critical:'text-[#6B1111]',low:'text-[#8B5E3C]',ok:'text-[#1B3A2D]'})[stockLevel(s)];
  const barColor   = (s: number) => ({out:'bg-[#6B1111]',critical:'bg-[#6B1111]',low:'bg-[#C9A96E]',ok:'bg-[#1B3A2D]'})[stockLevel(s)];

  return (
    <div className="space-y-5 max-w-[1400px]">
      <div>
        <h1 className="font-display text-[22px] font-bold text-[#1a1a1a]">Inventory</h1>
        <p className="text-[11px] text-[#888] mt-0.5">Track and manage product stock levels</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          {label:'Total Units',  value:totalUnits.toLocaleString(), color:'text-[#1a1a1a]',  bg:'bg-white',     icon:Package},
          {label:'In Stock',     value:inStock,    color:'text-[#1B3A2D]', bg:'bg-white',     icon:CheckCircle2},
          {label:'Low Stock',    value:lowStock,   color:'text-[#8B5E3C]', bg:'bg-[#F8EDD8]', icon:AlertTriangle},
          {label:'Out of Stock', value:outOfStock, color:'text-[#6B1111]', bg:'bg-[#f8e8e8]', icon:AlertTriangle},
        ].map(s => {
          const Icon = s.icon;
          return (
            <div key={s.label} className={`${s.bg} border border-[#E8D5BB]/60 px-4 py-3 flex items-start gap-3`}>
              <Icon size={18} className={`${s.color} mt-0.5 shrink-0`}/>
              <div>
                <p className={`font-display text-[22px] font-bold ${s.color}`}>{s.value}</p>
                <p className="text-[10px] font-bold text-[#555] uppercase tracking-wide">{s.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Alert banner */}
      {(lowStock > 0 || outOfStock > 0) && (
        <div className="flex items-center gap-3 bg-[#f8e8e8] border border-[#6B1111]/30 px-4 py-3">
          <AlertTriangle size={14} className="text-[#6B1111] shrink-0"/>
          <p className="text-[11px] font-bold text-[#6B1111]">{outOfStock} out-of-stock and {lowStock} low-stock items need your attention.</p>
        </div>
      )}

      {/* Toolbar */}
      <div className="bg-white border border-[#E8D5BB]/60 p-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#888]"/>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by name or SKU…"
            className="w-full pl-9 pr-8 py-2 border border-[#E8D5BB] bg-[#FBF5EE] text-[12px] outline-none focus:border-[#8B5E3C]"/>
          {search && <button onClick={()=>setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#888]"><X size={12}/></button>}
        </div>
        {['All','Out of Stock','Low Stock','In Stock'].map(f=>(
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
                {['Product','SKU','Category','Stock Level','Bar','Actions'].map(h=>(
                  <th key={h} className="px-4 py-3 text-left text-[9px] font-bold uppercase tracking-[0.15em] text-[#888]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F5EDE0]">
              {filtered.map((p, i) => {
                const pct = Math.min((p.stock / 100) * 100, 100);
                return (
                  <motion.tr key={p.id} initial={{opacity:0}} animate={{opacity:1}} transition={{delay:i*0.02}}
                    className={`hover:bg-[#FBF5EE]/50 transition-colors ${p.stock===0?'bg-[#f8e8e8]/20':p.stock<10?'bg-[#F8EDD8]/20':''}`}>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 border border-[#E8D5BB] overflow-hidden shrink-0"><img src={p.images[0]} alt={p.name} className="w-full h-full object-cover"/></div>
                        <p className="text-[11px] font-bold text-[#1a1a1a] line-clamp-1 max-w-[180px]">{p.name}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-mono text-[10px] text-[#555]">{p.sku}</td>
                    <td className="px-4 py-3 text-[10px] text-[#555] capitalize">{p.category}</td>
                    <td className="px-4 py-3">
                      <span className={`text-[13px] font-bold ${stockColor(p.stock)}`}>{p.stock}</span>
                      <p className={`text-[9px] font-bold uppercase ${stockColor(p.stock)}`}>
                        {p.stock===0?'Out of Stock':p.stock<10?'Critical':p.stock<20?'Low Stock':'In Stock'}
                      </p>
                    </td>
                    <td className="px-4 py-3 min-w-[120px]">
                      <div className="w-full h-1.5 bg-[#E8D5BB]/60">
                        <div className={`h-full ${barColor(p.stock)} transition-all`} style={{width:`${pct}%`}}/>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <button onClick={()=>openEdit(p)} className="flex items-center gap-1.5 px-3 py-1.5 border border-[#E8D5BB] text-[10px] font-bold uppercase tracking-wide text-[#555] hover:border-[#8B5E3C] hover:text-[#8B5E3C] transition-colors">
                        <Edit2 size={11}/> Update
                      </button>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Stock Update Modal */}
      <AnimatePresence>
        {editItem && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
            <motion.div initial={{scale:0.95}} animate={{scale:1}} exit={{scale:0.95}} className="bg-white w-full max-w-sm border border-[#E8D5BB]">
              <div className="flex items-center justify-between px-5 py-4 border-b border-[#E8D5BB] bg-[#FBF5EE]">
                <p className="font-display text-[15px] font-bold">Update Stock</p>
                <button onClick={()=>setEditItem(null)} className="w-8 h-8 border border-[#E8D5BB] flex items-center justify-center text-[#888] hover:border-[#8B5E3C]"><X size={14}/></button>
              </div>
              <div className="p-5 space-y-4">
                <div className="flex items-center gap-3 bg-[#FBF5EE] border border-[#E8D5BB]/60 p-3">
                  <img src={editItem.images[0]} alt="" className="w-10 h-10 object-cover border border-[#E8D5BB]"/>
                  <div><p className="text-[12px] font-bold text-[#1a1a1a]">{editItem.name}</p><p className="text-[10px] text-[#888]">{editItem.sku}</p></div>
                </div>
                <div>
                  <label className="block text-[9px] font-bold uppercase tracking-[0.15em] text-[#555] mb-1">Current Stock: <span className={stockColor(editItem.stock)}>{editItem.stock}</span></label>
                  <label className="block text-[9px] font-bold uppercase tracking-[0.15em] text-[#555] mb-1.5">New Stock Quantity</label>
                  <input type="number" min={0} value={newStock} onChange={e=>setNewStock(Number(e.target.value))}
                    className="w-full px-3 py-2.5 border border-[#E8D5BB] bg-white text-[14px] font-bold text-[#1a1a1a] outline-none focus:border-[#8B5E3C]"/>
                </div>
                {/* Quick presets */}
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-wide text-[#888] mb-1.5">Quick set</p>
                  <div className="flex gap-2">
                    {[0,10,25,50,100].map(v=>(
                      <button key={v} onClick={()=>setNewStock(v)}
                        className={`px-2.5 py-1 border text-[10px] font-bold transition-colors ${newStock===v?'bg-[#1B3A2D] text-white border-[#1B3A2D]':'border-[#E8D5BB] text-[#555] hover:border-[#8B5E3C]'}`}>{v}</button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex gap-3 px-5 py-4 border-t border-[#E8D5BB] bg-[#FBF5EE]">
                <button onClick={()=>setEditItem(null)} className="flex-1 py-2 border border-[#E8D5BB] text-[11px] font-bold uppercase tracking-wide text-[#555] hover:border-[#8B5E3C] transition-colors">Cancel</button>
                <button onClick={handleSave} disabled={saving} className="flex-1 py-2 bg-[#1B3A2D] text-white text-[11px] font-bold uppercase tracking-wide hover:bg-[#2a5040] disabled:opacity-60 transition-colors">{saving?'Saving…':'Save Stock'}</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
