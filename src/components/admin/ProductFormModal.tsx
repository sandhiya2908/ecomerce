'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Upload, Plus, Trash2, ChevronDown } from 'lucide-react';
import { useAdminStore } from '@/store/useAdminStore';
import { Product } from '@/lib/types';
import { toast } from 'sonner';

interface Props {
  open: boolean;
  product: Product | null;
  onClose: () => void;
}

const CATS = ['electronics','mobiles','laptops','fashion-men','fashion-women','kids','furniture','home-decor','kitchen','beauty','skincare','health','fitness','books','toys','groceries','watches','accessories','footwear','automotive'];
const EMPTY: Partial<Product> = {
  name:'', slug:'', brand:'', category:'electronics', price:0, originalPrice:0, discount:0,
  stock:0, sku:'', description:'', shortDescription:'', images:[], tags:[],
  rating:0, reviewCount:0, isFeatured:false, isNew:false, isBestSeller:false, isOnSale:false,
};

function slugify(s: string) { return s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''); }

export default function ProductFormModal({ open, product, onClose }: Props) {
  const { addProduct, updateProduct } = useAdminStore();
  const [form, setForm] = useState<Partial<Product>>(EMPTY);
  const [imageInput, setImageInput] = useState('');
  const [tagInput, setTagInput]     = useState('');
  const [colorName, setColorName]   = useState('');
  const [colorHex, setColorHex]     = useState('#000000');
  const [sizeName, setSizeName]     = useState('');
  const [saving, setSaving]         = useState(false);
  const isEdit = !!product;

  useEffect(() => {
    if (open) {
      setForm(product ? { ...product } : { ...EMPTY, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
      setImageInput(''); setTagInput(''); setColorName(''); setSizeName('');
    }
  }, [open, product]);

  const set = (key: keyof Product, val: unknown) => setForm(f => ({ ...f, [key]: val, ...(key==='name'&&!isEdit ? {slug: slugify(String(val))} : {}) }));

  const addImage = () => {
    if (!imageInput.trim()) return;
    set('images', [...(form.images??[]), imageInput.trim()]);
    setImageInput('');
  };
  const removeImage = (i: number) => set('images', (form.images??[]).filter((_,j) => j!==i));

  const addTag = () => {
    if (!tagInput.trim()) return;
    set('tags', [...(form.tags??[]), tagInput.trim()]);
    setTagInput('');
  };
  const removeTag = (i: number) => set('tags', (form.tags??[]).filter((_,j) => j!==i));

  const addColor = () => {
    if (!colorName.trim()) return;
    set('colors', [...(form.colors??[]), { name: colorName, hex: colorHex }]);
    setColorName(''); setColorHex('#000000');
  };
  const addSize = () => {
    if (!sizeName.trim()) return;
    set('sizes', [...(form.sizes??[]), { name: sizeName, available: true }]);
    setSizeName('');
  };

  const handleSave = async () => {
    if (!form.name?.trim()) { toast.error('Product name is required'); return; }
    if (!form.price || form.price <= 0) { toast.error('Valid price is required'); return; }
    if (!form.sku?.trim()) { toast.error('SKU is required'); return; }
    setSaving(true);
    await new Promise(r => setTimeout(r, 400));
    const now = new Date().toISOString();
    if (isEdit) {
      updateProduct(product!.id, { ...form, updatedAt: now });
      toast.success('Product updated successfully');
    } else {
      addProduct({
        ...(form as Product),
        id: `p-${Date.now()}`,
        createdAt: now,
        updatedAt: now,
        images: form.images?.length ? form.images : ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400'],
      });
      toast.success('Product added successfully');
    }
    setSaving(false);
    onClose();
  };

  const Label = ({ children }: { children: React.ReactNode }) => (
    <label className="block text-[9px] font-bold uppercase tracking-[0.15em] text-[#555] mb-1">{children}</label>
  );
  const Input = ({ ...props }: React.InputHTMLAttributes<HTMLInputElement>) => (
    <input {...props} className={`w-full px-3 py-2 border border-[#E8D5BB] bg-white text-[12px] text-[#1a1a1a] outline-none focus:border-[#8B5E3C] transition-colors ${props.className??''}`}/>
  );
  const TextArea = ({ ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) => (
    <textarea {...props} className={`w-full px-3 py-2 border border-[#E8D5BB] bg-white text-[12px] text-[#1a1a1a] outline-none focus:border-[#8B5E3C] transition-colors resize-none ${props.className??''}`}/>
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 bg-black/60 z-50 flex items-start justify-center p-4 overflow-y-auto">
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0,y:20}} transition={{duration:0.2}}
            className="bg-white w-full max-w-3xl my-4 border border-[#E8D5BB]">

            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E8D5BB] bg-[#FBF5EE]">
              <div>
                <h2 className="font-display text-[17px] font-bold text-[#1a1a1a]">{isEdit ? 'Edit Product' : 'Add New Product'}</h2>
                <p className="text-[10px] text-[#888] mt-0.5">{isEdit ? `Editing: ${product?.name}` : 'Fill in the details below'}</p>
              </div>
              <button onClick={onClose} className="w-8 h-8 flex items-center justify-center text-[#888] hover:text-[#1a1a1a] border border-[#E8D5BB] hover:border-[#8B5E3C] transition-colors"><X size={14}/></button>
            </div>

            <div className="p-6 space-y-6">

              {/* Basic Info */}
              <section>
                <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8B5E3C] mb-3 pb-2 border-b border-[#E8D5BB]/60">Basic Information</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <Label>Product Name *</Label>
                    <Input value={form.name??''} onChange={e=>set('name',e.target.value)} placeholder="e.g. Sony WH-1000XM5 Headphones"/>
                  </div>
                  <div>
                    <Label>Slug</Label>
                    <Input value={form.slug??''} onChange={e=>set('slug',e.target.value)} placeholder="auto-generated"/>
                  </div>
                  <div>
                    <Label>Brand</Label>
                    <Input value={form.brand??''} onChange={e=>set('brand',e.target.value)} placeholder="e.g. Sony"/>
                  </div>
                  <div>
                    <Label>SKU *</Label>
                    <Input value={form.sku??''} onChange={e=>set('sku',e.target.value)} placeholder="e.g. SNY-WH1000XM5"/>
                  </div>
                  <div>
                    <Label>Category</Label>
                    <div className="relative">
                      <select value={form.category??'electronics'} onChange={e=>set('category',e.target.value)}
                        className="w-full appearance-none pl-3 pr-8 py-2 border border-[#E8D5BB] bg-white text-[12px] text-[#1a1a1a] outline-none focus:border-[#8B5E3C] cursor-pointer">
                        {CATS.map(c=><option key={c} value={c}>{c}</option>)}
                      </select>
                      <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#888] pointer-events-none"/>
                    </div>
                  </div>
                </div>
              </section>

              {/* Pricing & Stock */}
              <section>
                <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8B5E3C] mb-3 pb-2 border-b border-[#E8D5BB]/60">Pricing & Stock</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div>
                    <Label>Price (₹) *</Label>
                    <Input type="number" min={0} value={form.price??0} onChange={e=>set('price',Number(e.target.value))} placeholder="0"/>
                  </div>
                  <div>
                    <Label>Original Price (₹)</Label>
                    <Input type="number" min={0} value={form.originalPrice??0} onChange={e=>set('originalPrice',Number(e.target.value))} placeholder="0"/>
                  </div>
                  <div>
                    <Label>Discount (%)</Label>
                    <Input type="number" min={0} max={100} value={form.discount??0} onChange={e=>set('discount',Number(e.target.value))} placeholder="0"/>
                  </div>
                  <div>
                    <Label>Stock</Label>
                    <Input type="number" min={0} value={form.stock??0} onChange={e=>set('stock',Number(e.target.value))} placeholder="0"/>
                  </div>
                </div>
              </section>

              {/* Description */}
              <section>
                <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8B5E3C] mb-3 pb-2 border-b border-[#E8D5BB]/60">Description</h3>
                <div className="space-y-3">
                  <div>
                    <Label>Short Description</Label>
                    <TextArea rows={2} value={form.shortDescription??''} onChange={e=>set('shortDescription',e.target.value)} placeholder="Brief product summary…"/>
                  </div>
                  <div>
                    <Label>Full Description</Label>
                    <TextArea rows={4} value={form.description??''} onChange={e=>set('description',e.target.value)} placeholder="Detailed product description…"/>
                  </div>
                </div>
              </section>

              {/* Images */}
              <section>
                <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8B5E3C] mb-3 pb-2 border-b border-[#E8D5BB]/60">Product Images</h3>
                <div className="flex gap-2 mb-3">
                  <Input value={imageInput} onChange={e=>setImageInput(e.target.value)} onKeyDown={e=>e.key==='Enter'&&(e.preventDefault(),addImage())} placeholder="Paste image URL…" className="flex-1"/>
                  <button onClick={addImage} className="flex items-center gap-1.5 bg-[#1B3A2D] text-white px-3 py-2 text-[11px] font-bold uppercase tracking-wide hover:bg-[#2a5040] transition-colors whitespace-nowrap">
                    <Plus size={12}/> Add
                  </button>
                </div>
                {(form.images??[]).length > 0 && (
                  <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                    {(form.images??[]).map((img,i)=>(
                      <div key={i} className="relative group aspect-square border border-[#E8D5BB] overflow-hidden bg-[#FBF5EE]">
                        <img src={img} alt="" className="w-full h-full object-cover"/>
                        <button onClick={()=>removeImage(i)} className="absolute top-1 right-1 w-5 h-5 bg-[#6B1111] text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <X size={9}/>
                        </button>
                        {i===0 && <span className="absolute bottom-0 left-0 right-0 text-[8px] font-bold text-center bg-[#1B3A2D] text-[#C9A96E] py-0.5">Main</span>}
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* Variants */}
              <section>
                <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8B5E3C] mb-3 pb-2 border-b border-[#E8D5BB]/60">Colors & Sizes</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label>Add Color</Label>
                    <div className="flex gap-2 mb-2">
                      <Input value={colorName} onChange={e=>setColorName(e.target.value)} placeholder="Color name" className="flex-1"/>
                      <input type="color" value={colorHex} onChange={e=>setColorHex(e.target.value)} className="w-10 h-[34px] border border-[#E8D5BB] cursor-pointer p-0.5"/>
                      <button onClick={addColor} className="px-3 py-2 bg-[#1B3A2D] text-white text-[11px] font-bold hover:bg-[#2a5040] transition-colors"><Plus size={12}/></button>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {(form.colors??[]).map((c,i)=>(
                        <span key={i} className="flex items-center gap-1.5 pl-1.5 pr-1 py-0.5 border border-[#E8D5BB] text-[10px] font-bold text-[#555]">
                          <span style={{background:c.hex}} className="w-3 h-3 inline-block border border-[#E8D5BB]"/>
                          {c.name}
                          <button onClick={()=>set('colors',(form.colors??[]).filter((_,j)=>j!==i))} className="text-[#888] hover:text-[#6B1111] ml-0.5"><X size={9}/></button>
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <Label>Add Size</Label>
                    <div className="flex gap-2 mb-2">
                      <Input value={sizeName} onChange={e=>setSizeName(e.target.value)} onKeyDown={e=>e.key==='Enter'&&(e.preventDefault(),addSize())} placeholder="e.g. S, M, L, XL, 42" className="flex-1"/>
                      <button onClick={addSize} className="px-3 py-2 bg-[#1B3A2D] text-white text-[11px] font-bold hover:bg-[#2a5040] transition-colors"><Plus size={12}/></button>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {(form.sizes??[]).map((s,i)=>(
                        <span key={i} className="flex items-center gap-1 px-2 py-0.5 border border-[#E8D5BB] text-[10px] font-bold text-[#555]">
                          {s.name}
                          <button onClick={()=>set('sizes',(form.sizes??[]).filter((_,j)=>j!==i))} className="text-[#888] hover:text-[#6B1111] ml-0.5"><X size={9}/></button>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* Tags & Flags */}
              <section>
                <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8B5E3C] mb-3 pb-2 border-b border-[#E8D5BB]/60">Tags & Status Flags</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label>Tags</Label>
                    <div className="flex gap-2 mb-2">
                      <Input value={tagInput} onChange={e=>setTagInput(e.target.value)} onKeyDown={e=>e.key==='Enter'&&(e.preventDefault(),addTag())} placeholder="Type and press Enter" className="flex-1"/>
                      <button onClick={addTag} className="px-3 py-2 bg-[#1B3A2D] text-white text-[11px] font-bold hover:bg-[#2a5040] transition-colors"><Plus size={12}/></button>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {(form.tags??[]).map((t,i)=>(
                        <span key={i} className="flex items-center gap-1 px-2 py-0.5 bg-[#FBF5EE] border border-[#E8D5BB] text-[10px] text-[#555]">
                          #{t}<button onClick={()=>removeTag(i)} className="ml-0.5 text-[#888] hover:text-[#6B1111]"><X size={9}/></button>
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <Label>Status Flags</Label>
                    <div className="space-y-2">
                      {([['isFeatured','Featured'],['isNew','New Arrival'],['isBestSeller','Best Seller'],['isOnSale','On Sale']] as [keyof Product, string][]).map(([key,label])=>(
                        <label key={key} className="flex items-center gap-2 cursor-pointer">
                          <input type="checkbox" checked={!!form[key]} onChange={e=>set(key,e.target.checked)} className="w-3.5 h-3.5 accent-[#8B5E3C]"/>
                          <span className="text-[11px] text-[#555] font-bold">{label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between px-6 py-4 border-t border-[#E8D5BB] bg-[#FBF5EE]">
              <button onClick={onClose} className="px-5 py-2 border border-[#E8D5BB] text-[11px] font-bold uppercase tracking-wide text-[#555] hover:border-[#8B5E3C] transition-colors">Cancel</button>
              <button onClick={handleSave} disabled={saving} className="flex items-center gap-2 px-6 py-2 bg-[#1B3A2D] hover:bg-[#2a5040] disabled:opacity-60 text-white text-[11px] font-bold uppercase tracking-wide transition-colors">
                {saving ? 'Saving…' : isEdit ? 'Save Changes' : 'Add Product'}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
