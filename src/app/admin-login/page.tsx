'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Eye, EyeOff, Mail, Lock, ArrowRight, Loader2, ShieldCheck,
} from 'lucide-react';
import { useAdminAuthStore } from '@/store/useAdminAuthStore';
import { toast } from 'sonner';

const schema = z.object({
  email:    z.string().email('Enter a valid email'),
  password: z.string().min(6, 'At least 6 characters'),
});
type FormData = z.infer<typeof schema>;

const ADMINS = [
  { email: 'admin@luxe.com',      password: 'admin123', name: 'LUXE Admin',  id: 'admin-1' },
  { email: 'superadmin@luxe.com', password: 'super123', name: 'Super Admin', id: 'admin-2' },
];

export default function AdminLoginPage() {
  const router = useRouter();
  const { setAdmin, isAdminAuthenticated, _hasHydrated } = useAdminAuthStore();
  const [showPw, setShowPw]       = useState(false);
  const [loading, setLoading]     = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  /* Already signed in → skip to dashboard */
  useEffect(() => {
    if (_hasHydrated && isAdminAuthenticated) {
      router.replace('/admin/dashboard');
    }
  }, [_hasHydrated, isAdminAuthenticated, router]);

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      await new Promise(r => setTimeout(r, 700));
      const match = ADMINS.find(a => a.email === data.email && a.password === data.password);
      if (!match) { toast.error('Invalid admin credentials'); return; }
      setAdmin({ id: match.id, email: match.email, name: match.name });
      toast.success(`Welcome, ${match.name}`);
      router.replace('/admin/dashboard');
    } catch {
      toast.error('Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  /* ─── render ─────────────────────────────────────────────── */
  return (
    <div style={{ minHeight: '100vh', display: 'flex', background: '#FBF5EE' }}>

      {/* LEFT — brand panel, hidden on mobile */}
      <div style={{
        width: 400, flexShrink: 0,
        background: '#1B3A2D',
        display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
        padding: 40, position: 'relative', overflow: 'hidden',
      }} className="hidden lg:flex">

        {/* faint grid texture */}
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.04,
          backgroundImage: 'repeating-linear-gradient(45deg,#C9A96E 0,#C9A96E 1px,transparent 0,transparent 50%)',
          backgroundSize: '12px 12px',
        }} />

        {/* Logo */}
        <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', gap: 10 }}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L22 12L12 22L2 12Z" fill="#C9A96E" stroke="#8B5E3C" strokeWidth="0.5"/>
            <path d="M12 6L18 12L12 18L6 12Z" fill="#1B3A2D"/>
          </svg>
          <div>
            <div style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: 20, fontWeight: 700, color: '#fff', letterSpacing: '0.1em', lineHeight: 1 }}>LUXE</div>
            <div style={{ fontSize: 8, color: 'rgba(201,169,110,.7)', letterSpacing: '0.3em', textTransform: 'uppercase', fontWeight: 700 }}>Admin Panel</div>
          </div>
        </div>

        {/* Centre */}
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ fontSize: 10, color: '#C9A96E', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.25em', marginBottom: 12 }}>Restricted Access</div>
          <h2 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: 30, fontWeight: 700, color: '#fff', lineHeight: 1.2, margin: '0 0 12px' }}>Control Centre</h2>
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,.5)', lineHeight: 1.7, maxWidth: 260, margin: '0 0 24px' }}>
            Manage products, orders, customers, and every aspect of the LUXE storefront from one place.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {['Products','Orders','Analytics','Customers','Banners','Offers'].map(f => (
              <span key={f} style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'rgba(201,169,110,.7)', border: '1px solid rgba(201,169,110,.2)', padding: '3px 10px' }}>
                {f}
              </span>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', gap: 8 }}>
          <ShieldCheck size={13} color="rgba(201,169,110,.5)" />
          <span style={{ fontSize: 10, color: 'rgba(255,255,255,.3)' }}>Admin session is isolated from the customer site.</span>
        </div>
      </div>

      {/* RIGHT — form */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <div style={{ width: '100%', maxWidth: 380 }}>

          {/* Mobile logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 36 }} className="lg:hidden">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L22 12L12 22L2 12Z" fill="#C9A96E" stroke="#8B5E3C" strokeWidth="0.5"/>
              <path d="M12 6L18 12L12 18L6 12Z" fill="#FBF5EE"/>
            </svg>
            <div style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: 18, fontWeight: 700, color: '#1a1a1a' }}>LUXE Admin</div>
          </div>

          {/* Heading */}
          <h1 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: 26, fontWeight: 700, color: '#1a1a1a', margin: '0 0 6px' }}>
            Admin Sign In
          </h1>
          <p style={{ fontSize: 11, color: '#888', margin: '0 0 28px' }}>This portal is for administrators only.</p>

          {/* ── Form ── */}
          <form onSubmit={handleSubmit(onSubmit)} noValidate>

            {/* Email */}
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: '#555', marginBottom: 6 }}>
                Admin Email
              </label>
              <div style={{ position: 'relative' }}>
                <Mail size={13} color="#8B5E3C" style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                <input
                  {...register('email')}
                  type="email"
                  placeholder="admin@luxe.com"
                  autoComplete="email"
                  style={{
                    width: '100%', boxSizing: 'border-box',
                    paddingLeft: 34, paddingRight: 12, paddingTop: 10, paddingBottom: 10,
                    border: `1px solid ${errors.email ? '#6B1111' : '#E8D5BB'}`,
                    background: '#fff', fontSize: 13, color: '#1a1a1a', outline: 'none',
                  }}
                />
              </div>
              {errors.email && <p style={{ fontSize: 10, color: '#6B1111', marginTop: 4 }}>{errors.email.message}</p>}
            </div>

            {/* Password */}
            <div style={{ marginBottom: 20 }}>
              <label style={{ display: 'block', fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: '#555', marginBottom: 6 }}>
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <Lock size={13} color="#8B5E3C" style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                <input
                  {...register('password')}
                  type={showPw ? 'text' : 'password'}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  style={{
                    width: '100%', boxSizing: 'border-box',
                    paddingLeft: 34, paddingRight: 40, paddingTop: 10, paddingBottom: 10,
                    border: `1px solid ${errors.password ? '#6B1111' : '#E8D5BB'}`,
                    background: '#fff', fontSize: 13, color: '#1a1a1a', outline: 'none',
                  }}
                />
                <button
                  type="button" tabIndex={-1}
                  onClick={() => setShowPw(p => !p)}
                  style={{ position: 'absolute', right: 11, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: '#888' }}
                >
                  {showPw ? <EyeOff size={13} /> : <Eye size={13} />}
                </button>
              </div>
              {errors.password && <p style={{ fontSize: 10, color: '#6B1111', marginTop: 4 }}>{errors.password.message}</p>}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                background: '#1B3A2D', color: '#fff',
                fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em',
                padding: '13px 0', border: 'none', cursor: loading ? 'not-allowed' : 'pointer',
                opacity: loading ? 0.7 : 1,
              }}
            >
              {loading
                ? <Loader2 size={14} style={{ animation: 'spin 1s linear infinite' }} />
                : <><ArrowRight size={14} /> Sign In to Admin</>
              }
            </button>
          </form>

          {/* Dev credentials hint */}
          <div style={{ marginTop: 24, border: '1px solid #E8D5BB', background: '#fff', padding: '10px 14px' }}>
            <div style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: '#8B5E3C', marginBottom: 5 }}>
              Development credentials
            </div>
            <div style={{ fontSize: 12, color: '#555', fontFamily: 'monospace' }}>
              admin@luxe.com &nbsp;/&nbsp; admin123
            </div>
          </div>

          {/* Back to storefront */}
          <div style={{ marginTop: 20, textAlign: 'center' }}>
            <a href="/" style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#888', textDecoration: 'none' }}>
              ← Back to Storefront
            </a>
          </div>

        </div>
      </div>

      {/* Spinner keyframes */}
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
