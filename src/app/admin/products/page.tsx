'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus, Search, Filter, Edit2, Trash2, Eye, EyeOff,
  ChevronDown, X, Star, Package, Upload, Check, AlertTriangle,
} from 'lucide-react';
import { useAdminStore } from '@/store/useAdminStore';
import { Product } from '@/lib/types';
import { formatPrice } from '@/lib/utils';
import { toast } from 'sonner';
import ProductFormModal from '@/components/admin/ProductFormModal';

const CATEGORIES_FILTER = [
  'All','electronics','mobiles','laptops','fashion-men','fashion-women',
  'furniture','beauty','skincare','watches','footwear','accessories',
];

const STATUS_OPTIONS = ['All','featured','sale','new','bestseller'];
const SORT_OPTIONS   = [
  { label: 'Newest First',  value: 'newest' },
  { label: 'Oldest First',  value: 'oldest' },
  { label: 'Price ↑',      value: 'price_asc' },
  { label: 'Price ↓',      value: 'price_desc' },
  { label: 'Stock ↑',      value: 'stock_asc' },
  { label: 'Stock ↓',      value: 'stock_desc' },
  { label: 'Rating ↓',     value: 'rating' },
];

export default function AdminProductsPage() {
  const { products, deleteProduct, toggleProductVisibility, updateProduct } = useAdminStore();

  const [search,   setSearch]   = useState('');
  const [catFilter, setCat]     = useState('All');
  const [statusF,  setStatusF]  = useState('All');
  const [sortBy,   setSortBy]   = useState('newest');
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [showFilters, setShowFilters] = useState(false);
  const [modalOpen, setModalOpen]   = useState(false);
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const PER_PAGE = 12;

  // ── filtered + sorted list ──────────────────────────────────
  const filtered = useMemo(() => {
    let list = [...products];
    if (search)      list = list.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase()));
    if (catFilter !== 'All') list = list.filter(p => p.category === catFilter);
    if (statusF === 'featured')   list = list.filter(p => p.isFeatured);
    if (statusF === 'sale')       list = list.filter(p => p.isOnSale || (p.discount ?? 0) > 0);
    if (statusF === 'new')        list = list.filter(p => p.isNew);
    if (statusF === 'bestseller') list = list.filter(p => p.isBestSeller);
    switch (sortBy) {
      case 'oldest':    list.sort((a,b) => a.createdAt.localeCompare(b.createdAt)); break;
      case 'price_asc': list.sort((a,b) => a.price - b.price); break;
      case 'price_desc':list.sort((a,b) => b.price - a.price); break;
      case 'stock_asc': list.sort((a,b) => a.stock - b.stock); break;
      case 'stock_desc':list.sort((a,b) => b.stock - a.stock); break;
      case 'rating':    list.sort((a,b) => b.rating - a.rating); break;
      default:          list.sort((a,b) => b.createdAt.localeCompare(a.createdAt));
    }
    return list;
  }, [products, search, catFilter, statusF, sortBy]);

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated  = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const toggleSelect = (id: string) => {
    setSelected(prev => {
      const n = new Set(prev);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  };
  const toggleAll = () => {
    if (selected.size === paginated.length) setSelected(new Set());
    else setSelected(new Set(paginated.map(p => p.id)));
  };

  const handleDelete = (id: string) => {
    deleteProduct(id);
    setDeleteConfirm(null);
    toast.success('Product deleted');
  };

  const handleBulkDelete = () => {
    selected.forEach(id => deleteProduct(id));
    toast.success(`${selected.size} product(s) deleted`);
    setSelected(new Set());
  };

  const openEdit = (p: Product) => { setEditProduct(p); setModalOpen(true); };
  const openAdd  = () => { setEditProduct(null); setModalOpen(true); };

  // stats strip
  const totalStock  = products.reduce((s,p) => s + p.stock, 0);
  const lowStock    = products.filter(p => p.stock < 10).length;
  const outOfStock  = products.filter(p => p.stock === 0).length;
  const onSale      = products.filter(p => (p.discount ?? 0) > 0).length;

  return (
    <div className="space-y-5 max-w-[1400px]">

      {/* ── Header ── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-[22px] font-bold text-[#1a1a1a]">Products</h1>
          <p className="text-[11px] text-[#888] mt-0.5">{products.length} total products</p>
        </div>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 bg-[#1B3A2D] hover:bg-[#2a5040] text-white text-[11px] font-bold px-4 py-2.5 uppercase tracking-wide transition-colors"
        >
          <Plus size={13} /> Add Product
        </button>
      </div>

      {/* ── Stats strip ── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Total Products', value: products.length, color: 'text-[#1a1a1a]', bg: 'bg-white' },
          { label: 'Total Stock',    value: totalStock.toLocaleString(), color: 'text-[#1B3A2D]', bg: 'bg-white' },
          { label: 'Low Stock',      value: lowStock, color: 'text-[#8B5E3C]', bg: 'bg-[#F8EDD8]' },
          { label: 'Out of Stock',   value: outOfStock, color: 'text-[#6B1111]', bg: 'bg-[#f8e8e8]' },
        ].map(s => (
          <div key={s.label} className={`${s.bg} border border-[#E8D5BB]/60 px-4 py-3`}>
            <p className={`font-display text-[22px] font-bold ${s.color}`}>{s.value}</p>
            <p className="text-[10px] font-bold text-[#555] uppercase tracking-wide mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* ── Toolbar ── */}
      <div className="bg-white border border-[#E8D5BB]/60 p-4 space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          {/* Search */}
          <div className="relative flex-1 min-w-[200px]">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#888]" />
            <input
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
              placeholder="Search by name, SKU, brand…"
              className="w-full pl-9 pr-4 py-2 border border-[#E8D5BB] text-[12px] text-[#1a1a1a] placeholder-[#aaa] outline-none focus:border-[#8B5E3C] bg-[#FBF5EE]"
            />
            {search && <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#888]"><X size={12}/></button>}
          </div>
          {/* Sort */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={e => { setSortBy(e.target.value); setPage(1); }}
              className="appearance-none pl-3 pr-8 py-2 border border-[#E8D5BB] bg-white text-[11px] font-bold text-[#555] uppercase tracking-wide outline-none cursor-pointer focus:border-[#8B5E3C]"
            >
              {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#888] pointer-events-none" />
          </div>
          {/* Filter toggle */}
          <button
            onClick={() => setShowFilters(f => !f)}
            className={`flex items-center gap-1.5 border px-3 py-2 text-[11px] font-bold uppercase tracking-wide transition-colors ${showFilters ? 'border-[#8B5E3C] bg-[#F8EDD8] text-[#8B5E3C]' : 'border-[#E8D5BB] text-[#555] hover:border-[#8B5E3C]'}`}
          >
            <Filter size={12} /> Filters {showFilters ? <X size={10}/> : <ChevronDown size={10}/>}
          </button>
        </div>

        {/* Expandable filters */}
        <AnimatePresence>
          {showFilters && (
            <motion.div initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} className="overflow-hidden">
              <div className="flex flex-wrap gap-3 pt-2 border-t border-[#E8D5BB]/60">
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-wide text-[#888] mb-1.5">Category</p>
                  <div className="flex flex-wrap gap-1.5">
                    {CATEGORIES_FILTER.map(c => (
                      <button key={c} onClick={() => { setCat(c); setPage(1); }}
                        className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide border transition-colors ${catFilter===c ? 'bg-[#1B3A2D] text-white border-[#1B3A2D]' : 'border-[#E8D5BB] text-[#555] hover:border-[#8B5E3C]'}`}>
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-wide text-[#888] mb-1.5">Status</p>
                  <div className="flex flex-wrap gap-1.5">
                    {STATUS_OPTIONS.map(s => (
                      <button key={s} onClick={() => { setStatusF(s); setPage(1); }}
                        className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide border transition-colors ${statusF===s ? 'bg-[#8B5E3C] text-white border-[#8B5E3C]' : 'border-[#E8D5BB] text-[#555] hover:border-[#8B5E3C]'}`}>
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Bulk actions bar ── */}
      <AnimatePresence>
        {selected.size > 0 && (
          <motion.div initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}}
            className="flex items-center gap-3 bg-[#1B3A2D] text-white px-4 py-2.5">
            <span className="text-[11px] font-bold">{selected.size} selected</span>
            <div className="flex-1"/>
            <button onClick={handleBulkDelete} className="flex items-center gap-1.5 text-[11px] font-bold text-red-300 hover:text-red-100 transition-colors">
              <Trash2 size={12}/> Delete Selected
            </button>
            <button onClick={() => setSelected(new Set())} className="text-white/50 hover:text-white"><X size={14}/></button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Table ── */}
      <div className="bg-white border border-[#E8D5BB]/60 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#FBF5EE] border-b border-[#E8D5BB]/60">
                <th className="w-10 px-4 py-3">
                  <input type="checkbox" checked={selected.size===paginated.length && paginated.length>0}
                    onChange={toggleAll}
                    className="w-3.5 h-3.5 accent-[#8B5E3C] cursor-pointer"/>
                </th>
                {['Product','SKU','Category','Price','Stock','Rating','Status','Actions'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-[9px] font-bold uppercase tracking-[0.15em] text-[#888] whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F5EDE0]">
              {paginated.map((p, i) => (
                <motion.tr key={p.id} initial={{opacity:0}} animate={{opacity:1}} transition={{delay:i*0.03}}
                  className={`hover:bg-[#FBF5EE]/50 transition-colors ${selected.has(p.id) ? 'bg-[#F8EDD8]/40' : ''}`}>
                  <td className="px-4 py-3">
                    <input type="checkbox" checked={selected.has(p.id)} onChange={() => toggleSelect(p.id)}
                      className="w-3.5 h-3.5 accent-[#8B5E3C] cursor-pointer"/>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-[#FBF5EE] border border-[#E8D5BB]/60 shrink-0 overflow-hidden">
                        <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover"/>
                      </div>
                      <div>
                        <p className="text-[12px] font-bold text-[#1a1a1a] line-clamp-1 max-w-[180px]">{p.name}</p>
                        <p className="text-[10px] text-[#888]">{p.brand}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-mono text-[10px] text-[#555]">{p.sku}</td>
                  <td className="px-4 py-3 text-[10px] font-bold text-[#555] capitalize">{p.category}</td>
                  <td className="px-4 py-3">
                    <div>
                      <span className="text-[12px] font-bold text-[#1a1a1a]">{formatPrice(p.price)}</span>
                      {p.originalPrice && p.originalPrice > p.price && (
                        <p className="text-[10px] text-[#888] line-through">{formatPrice(p.originalPrice)}</p>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-[11px] font-bold ${p.stock===0?'text-[#6B1111]':p.stock<10?'text-[#8B5E3C]':'text-[#1B3A2D]'}`}>{p.stock}</span>
                    {p.stock < 10 && p.stock > 0 && <p className="text-[9px] text-[#8B5E3C]">Low stock</p>}
                    {p.stock === 0 && <p className="text-[9px] text-[#6B1111]">Out of stock</p>}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <Star size={10} className="text-[#C9A96E] fill-current"/>
                      <span className="text-[11px] font-bold text-[#555]">{p.rating}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {p.isFeatured && <span className="text-[8px] font-bold uppercase px-1.5 py-0.5 bg-[#e8f0eb] text-[#1B3A2D]">Featured</span>}
                      {p.isNew && <span className="text-[8px] font-bold uppercase px-1.5 py-0.5 bg-[#F8EDD8] text-[#8B5E3C]">New</span>}
                      {p.isBestSeller && <span className="text-[8px] font-bold uppercase px-1.5 py-0.5 bg-[#1B3A2D] text-[#C9A96E]">Best Seller</span>}
                      {(p.discount??0)>0 && <span className="text-[8px] font-bold uppercase px-1.5 py-0.5 bg-[#f8e8e8] text-[#6B1111]">{p.discount}% Off</span>}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <button onClick={() => openEdit(p)} title="Edit" className="w-7 h-7 flex items-center justify-center border border-[#E8D5BB] text-[#555] hover:border-[#8B5E3C] hover:text-[#8B5E3C] transition-colors">
                        <Edit2 size={12}/>
                      </button>
                      <button onClick={() => toggleProductVisibility(p.id)} title={p.isFeatured?'Hide':'Show'} className="w-7 h-7 flex items-center justify-center border border-[#E8D5BB] text-[#555] hover:border-[#8B5E3C] hover:text-[#8B5E3C] transition-colors">
                        {p.isFeatured ? <Eye size={12}/> : <EyeOff size={12}/>}
                      </button>
                      <button onClick={() => setDeleteConfirm(p.id)} title="Delete" className="w-7 h-7 flex items-center justify-center border border-[#E8D5BB] text-[#555] hover:border-[#6B1111] hover:text-[#6B1111] transition-colors">
                        <Trash2 size={12}/>
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 text-[#888]">
              <Package size={32} className="mb-3 opacity-30"/>
              <p className="text-[12px] font-bold uppercase tracking-wide">No products found</p>
              <p className="text-[11px] mt-1">Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      </div>

      {/* ── Pagination ── */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-[11px] text-[#888]">Showing {(page-1)*PER_PAGE+1}–{Math.min(page*PER_PAGE,filtered.length)} of {filtered.length}</p>
          <div className="flex items-center gap-1">
            <button disabled={page===1} onClick={() => setPage(p=>p-1)} className="w-8 h-8 border border-[#E8D5BB] text-[#555] disabled:opacity-30 hover:border-[#8B5E3C] text-[11px] font-bold transition-colors">‹</button>
            {Array.from({length:Math.min(totalPages,7)}).map((_,i) => {
              const pg = i+1;
              return <button key={pg} onClick={() => setPage(pg)} className={`w-8 h-8 border text-[11px] font-bold transition-colors ${page===pg?'bg-[#1B3A2D] text-white border-[#1B3A2D]':'border-[#E8D5BB] text-[#555] hover:border-[#8B5E3C]'}`}>{pg}</button>;
            })}
            <button disabled={page===totalPages} onClick={() => setPage(p=>p+1)} className="w-8 h-8 border border-[#E8D5BB] text-[#555] disabled:opacity-30 hover:border-[#8B5E3C] text-[11px] font-bold transition-colors">›</button>
          </div>
        </div>
      )}

      {/* ── Delete confirm modal ── */}
      <AnimatePresence>
        {deleteConfirm && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <motion.div initial={{scale:0.95}} animate={{scale:1}} exit={{scale:0.95}} className="bg-white p-6 w-full max-w-sm border border-[#E8D5BB]">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-[#f8e8e8] flex items-center justify-center shrink-0"><AlertTriangle size={18} className="text-[#6B1111]"/></div>
                <div>
                  <p className="text-[13px] font-bold text-[#1a1a1a]">Delete Product?</p>
                  <p className="text-[11px] text-[#888]">This action cannot be undone.</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setDeleteConfirm(null)} className="flex-1 py-2 border border-[#E8D5BB] text-[11px] font-bold uppercase tracking-wide text-[#555] hover:border-[#8B5E3C] transition-colors">Cancel</button>
                <button onClick={() => handleDelete(deleteConfirm)} className="flex-1 py-2 bg-[#6B1111] hover:bg-red-900 text-white text-[11px] font-bold uppercase tracking-wide transition-colors">Delete</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Product form modal ── */}
      <ProductFormModal
        open={modalOpen}
        product={editProduct}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
