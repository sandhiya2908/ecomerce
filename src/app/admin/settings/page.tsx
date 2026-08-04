'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Save, Store, Truck, CreditCard, Mail, ChevronDown } from 'lucide-react';
import { useAdminStore } from '@/store/useAdminStore';
import { useSearchParams } from 'next/navigation';
import { toast } from 'sonner';

type Tab = 'store' | 'shipping' | 'payments' | 'notifications';

export default function AdminSettingsPage() {
  const { settings, updateSettings } = useAdminStore();
  const [form, setForm]   = useState({ ...settings });
  const [tab, setTab]     = useState<Tab>('store');
  const [saving, setSaving] = useState(false);
  const searchParams = useSearchParams();

  // Open the correct tab when navigated from the Shipping sidebar link
  useEffect(() => {
    const t = searchParams.get('tab');
    if (t === 'shipping' || t === 'payments' || t === 'notifications' || t === 'store') {
      setTab(t as Tab);
    }
  }, [searchParams]);

  const set = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) => setForm(f => ({...f,[k]:v}));

  const handleSave = async () => {
    setSaving(true);
    await new Promise(r => setTimeout(r, 400));
    updateSettings(form);
    toast.success('Settings saved successfully');
    setSaving(false);
  };

  const Inp = ({label, ...props}: {label:string} & React.InputHTMLAttributes<HTMLInputElement>) => (
    <div>
      <label className="block text-[9px] font-bold uppercase tracking-[0.15em] text-[#555] mb-1">{label}</label>
      <input {...props} className={`w-full px-3 py-2.5 border border-[#E8D5BB] bg-white text-[12px] text-[#1a1a1a] outline-none focus:border-[#8B5E3C] transition-colors ${props.className??''}`}/>
    </div>
  );

  const Toggle = ({label, desc, checked, onChange}: {label:string;desc?:string;checked:boolean;onChange:(v:boolean)=>void}) => (
    <div className="flex items-center justify-between py-3 border-b border-[#E8D5BB]/60 last:border-0">
      <div><p className="text-[12px] font-bold text-[#1a1a1a]">{label}</p>{desc&&<p className="text-[10px] text-[#888]">{desc}</p>}</div>
      <button onClick={()=>onChange(!checked)}
        className={`relative w-10 h-5 transition-colors ${checked?'bg-[#1B3A2D]':'bg-[#E8D5BB]'}`}>
        <span className={`absolute top-0.5 w-4 h-4 bg-white transition-all ${checked?'left-5.5':'left-0.5'}`}
          style={{left: checked ? '22px' : '2px'}}/>
      </button>
    </div>
  );

  const TABS: {id:Tab;label:string;icon:React.ElementType}[] = [
    {id:'store',       label:'Store Info',      icon:Store},
    {id:'shipping',    label:'Shipping & Tax',  icon:Truck},
    {id:'payments',    label:'Payment Methods', icon:CreditCard},
    {id:'notifications',label:'Notifications',  icon:Mail},
  ];

  return (
    <div className="space-y-5 max-w-[900px]">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-[22px] font-bold text-[#1a1a1a]">Settings</h1>
          <p className="text-[11px] text-[#888] mt-0.5">Configure your store settings</p>
        </div>
        <button onClick={handleSave} disabled={saving}
          className="flex items-center gap-2 bg-[#1B3A2D] hover:bg-[#2a5040] disabled:opacity-60 text-white text-[11px] font-bold px-4 py-2.5 uppercase tracking-wide transition-colors">
          <Save size={13}/> {saving ? 'Saving…' : 'Save Settings'}
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {TABS.map(t => {
          const Icon = t.icon;
          return (
            <button key={t.id} onClick={()=>setTab(t.id)}
              className={`flex items-center gap-2 px-4 py-2 text-[11px] font-bold uppercase tracking-wide border transition-colors ${tab===t.id?'bg-[#1B3A2D] text-white border-[#1B3A2D]':'border-[#E8D5BB] text-[#555] hover:border-[#8B5E3C] bg-white'}`}>
              <Icon size={12}/> {t.label}
            </button>
          );
        })}
      </div>

      <motion.div key={tab} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:0.15}}>

        {/* Store Info */}
        {tab === 'store' && (
          <div className="bg-white border border-[#E8D5BB]/60 p-6 space-y-4">
            <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8B5E3C] pb-2 border-b border-[#E8D5BB]/60">Store Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Inp label="Store Name" value={form.storeName} onChange={e=>set('storeName',e.target.value)} placeholder="LUXE"/>
              <Inp label="Tagline" value={form.storeTagline} onChange={e=>set('storeTagline',e.target.value)} placeholder="Premium Marketplace"/>
              <Inp label="Support Email" type="email" value={form.storeEmail} onChange={e=>set('storeEmail',e.target.value)}/>
              <Inp label="Support Phone" value={form.storePhone} onChange={e=>set('storePhone',e.target.value)}/>
              <div className="sm:col-span-2">
                <label className="block text-[9px] font-bold uppercase tracking-[0.15em] text-[#555] mb-1">Store Address</label>
                <textarea value={form.storeAddress} onChange={e=>set('storeAddress',e.target.value)} rows={2} className="w-full px-3 py-2.5 border border-[#E8D5BB] bg-white text-[12px] outline-none focus:border-[#8B5E3C] resize-none"/>
              </div>
              <Inp label="Logo URL" value={form.logoUrl} onChange={e=>set('logoUrl',e.target.value)} placeholder="https://…"/>
              <div>
                <label className="block text-[9px] font-bold uppercase tracking-[0.15em] text-[#555] mb-1">Currency</label>
                <div className="relative"><select value={form.currency} onChange={e=>set('currency',e.target.value)} className="w-full appearance-none pl-3 pr-8 py-2.5 border border-[#E8D5BB] bg-white text-[12px] outline-none focus:border-[#8B5E3C] cursor-pointer">
                  <option value="INR">INR — Indian Rupee (₹)</option>
                  <option value="USD">USD — US Dollar ($)</option>
                  <option value="EUR">EUR — Euro (€)</option>
                </select><ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#888] pointer-events-none"/></div>
              </div>
            </div>
          </div>
        )}

        {/* Shipping & Tax */}
        {tab === 'shipping' && (
          <div className="bg-white border border-[#E8D5BB]/60 p-6 space-y-6">
            <div>
              <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8B5E3C] pb-2 border-b border-[#E8D5BB]/60 mb-4">Shipping Rates</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Inp label="Free Shipping Threshold (₹)" type="number" min={0} value={form.freeShippingThreshold} onChange={e=>set('freeShippingThreshold',Number(e.target.value))}/>
                <Inp label="Standard Shipping (₹)" type="number" min={0} value={form.standardShipping} onChange={e=>set('standardShipping',Number(e.target.value))}/>
                <Inp label="Express Shipping (₹)" type="number" min={0} value={form.expressShipping} onChange={e=>set('expressShipping',Number(e.target.value))}/>
              </div>
            </div>
            <div>
              <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8B5E3C] pb-2 border-b border-[#E8D5BB]/60 mb-4">Tax Settings</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Inp label="Tax Rate (%)" type="number" min={0} max={100} value={form.taxRate} onChange={e=>set('taxRate',Number(e.target.value))}/>
              </div>
              <Toggle label="Tax Included in Price" desc="If enabled, displayed prices include tax." checked={form.taxIncluded} onChange={v=>set('taxIncluded',v)}/>
            </div>
          </div>
        )}

        {/* Payment Methods */}
        {tab === 'payments' && (
          <div className="bg-white border border-[#E8D5BB]/60 p-6">
            <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8B5E3C] pb-2 border-b border-[#E8D5BB]/60 mb-4">Payment Gateways</h2>
            <Toggle label="Razorpay" desc="Accept UPI, Net Banking, Cards via Razorpay." checked={form.razorpayEnabled} onChange={v=>set('razorpayEnabled',v)}/>
            <Toggle label="Stripe" desc="Accept international cards via Stripe." checked={form.stripeEnabled} onChange={v=>set('stripeEnabled',v)}/>
            <Toggle label="Cash on Delivery" desc="Allow customers to pay on delivery." checked={form.codEnabled} onChange={v=>set('codEnabled',v)}/>
            <Toggle label="UPI (Direct)" desc="Accept UPI payments directly." checked={form.upiEnabled} onChange={v=>set('upiEnabled',v)}/>
          </div>
        )}

        {/* Notifications */}
        {tab === 'notifications' && (
          <div className="bg-white border border-[#E8D5BB]/60 p-6">
            <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8B5E3C] pb-2 border-b border-[#E8D5BB]/60 mb-4">Email Notifications</h2>
            <div className="space-y-0">
              {[
                ['New Order Received',     'Get notified on every new order'],
                ['Order Status Updates',   'When order status changes'],
                ['Low Stock Alerts',       'When product stock falls below threshold'],
                ['New Customer Signup',    'When a new user registers'],
                ['New Review Posted',      'When a customer leaves a review'],
                ['Payment Failure',        'When a payment fails'],
              ].map(([label,desc]) => (
                <Toggle key={label} label={label} desc={desc} checked={true} onChange={()=>{}}/>
              ))}
            </div>
            <div className="mt-4">
              <Inp label="Admin Notification Email" type="email" value={form.storeEmail} onChange={e=>set('storeEmail',e.target.value)}/>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
