/**
 * useAdminStore — central Zustand store for the LUXE admin panel.
 * All admin CRUD operations live here so any change is immediately
 * reflected on the customer-facing site (both share this store via localStorage persist).
 */
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product, Category } from '@/lib/types';
import { PRODUCTS, CATEGORIES } from '@/lib/data/products';

// ─────────────────────────────────────────────────────────────
// TYPE DEFINITIONS
// ─────────────────────────────────────────────────────────────

export interface AdminOrder {
  id: string;
  customer: string;
  email: string;
  phone: string;
  avatar: string;
  items: { name: string; qty: number; price: number; image: string }[];
  subtotal: number;
  shipping: number;
  tax: number;
  discount: number;
  total: number;
  status: 'pending' | 'confirmed' | 'packed' | 'shipped' | 'delivered' | 'cancelled';
  address: string;
  paymentMethod: string;
  couponCode?: string;
  date: string;
  updatedAt: string;
}

export interface AdminCustomer {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  totalOrders: number;
  totalSpent: number;
  status: 'active' | 'blocked';
  joinedAt: string;
  lastOrderAt?: string;
  address?: string;
}

export interface AdminCoupon {
  id: string;
  code: string;
  type: 'percentage' | 'fixed' | 'free_shipping';
  value: number;
  minOrderValue: number;
  maxDiscount: number;
  usageLimit: number;
  usedCount: number;
  expiresAt: string;
  isActive: boolean;
  createdAt: string;
}

export interface AdminOffer {
  id: string;
  name: string;
  type: 'flash_sale' | 'festival' | 'percentage' | 'flat';
  value: number;
  applyTo: 'store' | 'category' | 'product';
  targetId?: string;
  targetName?: string;
  badge?: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
  createdAt: string;
}

export interface AdminBanner {
  id: string;
  title: string;
  subtitle: string;
  description?: string;
  image: string;
  mobileImage?: string;
  ctaText: string;
  ctaHref: string;
  type: 'hero' | 'promotional' | 'slider';
  order: number;
  isActive: boolean;
  createdAt: string;
}

export interface AdminReview {
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  userId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  title: string;
  comment: string;
  status: 'pending' | 'approved' | 'rejected';
  verified: boolean;
  helpful: number;
  createdAt: string;
}

export interface AdminTransaction {
  id: string;
  orderId: string;
  customer: string;
  amount: number;
  method: string;
  status: 'success' | 'failed' | 'pending' | 'refunded';
  gateway: string;
  transactionRef: string;
  date: string;
}

export interface StoreSettings {
  storeName: string;
  storeTagline: string;
  storeEmail: string;
  storePhone: string;
  storeAddress: string;
  logoUrl: string;
  currency: string;
  freeShippingThreshold: number;
  standardShipping: number;
  expressShipping: number;
  taxRate: number;
  taxIncluded: boolean;
  razorpayEnabled: boolean;
  stripeEnabled: boolean;
  codEnabled: boolean;
  upiEnabled: boolean;
}

// ─────────────────────────────────────────────────────────────
// SEED DATA
// ─────────────────────────────────────────────────────────────

const SEED_ORDERS: AdminOrder[] = [
  { id: 'ORD-00291', customer: 'Priya Sharma', email: 'priya@example.com', phone: '+91 98765 43210', avatar: 'https://i.pravatar.cc/40?img=47', items: [{ name: 'Sony WH-1000XM5', qty: 1, price: 34999, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100' }], subtotal: 34999, shipping: 0, tax: 6300, discount: 0, total: 34999, status: 'pending', address: '12 Vasant Vihar, New Delhi 110057', paymentMethod: 'Razorpay', date: '2025-01-24T06:12:00Z', updatedAt: '2025-01-24T06:12:00Z' },
  { id: 'ORD-00290', customer: 'Arjun Mehta', email: 'arjun@example.com', phone: '+91 87654 32109', avatar: 'https://i.pravatar.cc/40?img=52', items: [{ name: 'iPhone 16 Pro Max', qty: 1, price: 134900, image: 'https://images.unsplash.com/photo-1591337676887-a217a6970a8a?w=100' }], subtotal: 134900, shipping: 0, tax: 24282, discount: 5000, total: 134900, status: 'confirmed', address: '45 Bandra West, Mumbai 400050', paymentMethod: 'Stripe', date: '2025-01-24T04:45:00Z', updatedAt: '2025-01-24T05:00:00Z' },
  { id: 'ORD-00289', customer: 'Neha Kapoor', email: 'neha@example.com', phone: '+91 76543 21098', avatar: 'https://i.pravatar.cc/40?img=44', items: [{ name: 'MacBook Pro 16"', qty: 1, price: 249900, image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=100' }], subtotal: 249900, shipping: 0, tax: 44982, discount: 0, total: 249900, status: 'shipped', address: '7 Koramangala, Bengaluru 560034', paymentMethod: 'Razorpay', date: '2025-01-23T15:30:00Z', updatedAt: '2025-01-23T18:00:00Z' },
  { id: 'ORD-00288', customer: 'Rahul Verma', email: 'rahul@example.com', phone: '+91 65432 10987', avatar: 'https://i.pravatar.cc/40?img=60', items: [{ name: 'Nordic Linen Sofa', qty: 2, price: 89999, image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=100' }], subtotal: 179998, shipping: 499, tax: 32399, discount: 0, total: 179998, status: 'delivered', address: '33 Anna Nagar, Chennai 600040', paymentMethod: 'COD', date: '2025-01-22T13:00:00Z', updatedAt: '2025-01-23T11:00:00Z' },
  { id: 'ORD-00287', customer: 'Ananya Singh', email: 'ananya@example.com', phone: '+91 54321 09876', avatar: 'https://i.pravatar.cc/40?img=45', items: [{ name: 'Vitamin C Serum', qty: 3, price: 2499, image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=100' }], subtotal: 7497, shipping: 99, tax: 1349, discount: 0, total: 7497, status: 'cancelled', address: '22 Salt Lake, Kolkata 700091', paymentMethod: 'UPI', date: '2025-01-22T09:00:00Z', updatedAt: '2025-01-22T10:00:00Z' },
  { id: 'ORD-00286', customer: 'Vikram Nair', email: 'vikram@example.com', phone: '+91 99887 76655', avatar: 'https://i.pravatar.cc/40?img=55', items: [{ name: 'Samsung 65" QLED TV', qty: 1, price: 189990, image: 'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?w=100' }], subtotal: 189990, shipping: 0, tax: 34198, discount: 10000, total: 179990, status: 'packed', address: '11 Jubilee Hills, Hyderabad 500033', paymentMethod: 'Razorpay', date: '2025-01-23T08:00:00Z', updatedAt: '2025-01-23T12:00:00Z' },
];

const SEED_CUSTOMERS: AdminCustomer[] = [
  { id: 'c1', name: 'Priya Sharma', email: 'priya@example.com', phone: '+91 98765 43210', avatar: 'https://i.pravatar.cc/40?img=47', totalOrders: 8, totalSpent: 142000, status: 'active', joinedAt: '2024-03-12', lastOrderAt: '2025-01-24', address: '12 Vasant Vihar, New Delhi' },
  { id: 'c2', name: 'Arjun Mehta', email: 'arjun@example.com', phone: '+91 87654 32109', avatar: 'https://i.pravatar.cc/40?img=52', totalOrders: 15, totalSpent: 385000, status: 'active', joinedAt: '2024-01-05', lastOrderAt: '2025-01-24', address: '45 Bandra West, Mumbai' },
  { id: 'c3', name: 'Neha Kapoor', email: 'neha@example.com', phone: '+91 76543 21098', avatar: 'https://i.pravatar.cc/40?img=44', totalOrders: 3, totalSpent: 274900, status: 'active', joinedAt: '2024-08-20', lastOrderAt: '2025-01-23', address: '7 Koramangala, Bengaluru' },
  { id: 'c4', name: 'Rahul Verma', email: 'rahul@example.com', phone: '+91 65432 10987', avatar: 'https://i.pravatar.cc/40?img=60', totalOrders: 22, totalSpent: 521000, status: 'active', joinedAt: '2023-11-15', lastOrderAt: '2025-01-22', address: '33 Anna Nagar, Chennai' },
  { id: 'c5', name: 'Ananya Singh', email: 'ananya@example.com', phone: '+91 54321 09876', avatar: 'https://i.pravatar.cc/40?img=45', totalOrders: 1, totalSpent: 7497, status: 'blocked', joinedAt: '2025-01-22', lastOrderAt: '2025-01-22', address: '22 Salt Lake, Kolkata' },
  { id: 'c6', name: 'Vikram Nair', email: 'vikram@example.com', phone: '+91 99887 76655', avatar: 'https://i.pravatar.cc/40?img=55', totalOrders: 6, totalSpent: 680000, status: 'active', joinedAt: '2024-05-10', lastOrderAt: '2025-01-23', address: '11 Jubilee Hills, Hyderabad' },
];

const SEED_COUPONS: AdminCoupon[] = [
  { id: 'cp1', code: 'LUXE10', type: 'percentage', value: 10, minOrderValue: 5000, maxDiscount: 2000, usageLimit: 500, usedCount: 234, expiresAt: '2025-06-30', isActive: true, createdAt: '2025-01-01' },
  { id: 'cp2', code: 'FLAT500', type: 'fixed', value: 500, minOrderValue: 3000, maxDiscount: 500, usageLimit: 200, usedCount: 89, expiresAt: '2025-03-31', isActive: true, createdAt: '2025-01-10' },
  { id: 'cp3', code: 'FREESHIP', type: 'free_shipping', value: 0, minOrderValue: 999, maxDiscount: 99, usageLimit: 1000, usedCount: 412, expiresAt: '2025-12-31', isActive: true, createdAt: '2024-12-01' },
  { id: 'cp4', code: 'WELCOME20', type: 'percentage', value: 20, minOrderValue: 2000, maxDiscount: 1500, usageLimit: 100, usedCount: 100, expiresAt: '2025-01-31', isActive: false, createdAt: '2025-01-01' },
];

const SEED_OFFERS: AdminOffer[] = [
  { id: 'of1', name: 'Republic Day Sale', type: 'flash_sale', value: 26, applyTo: 'store', badge: '🇮🇳 26% OFF', startDate: '2025-01-26', endDate: '2025-01-27', isActive: true, createdAt: '2025-01-20' },
  { id: 'of2', name: 'Electronics Clearance', type: 'percentage', value: 15, applyTo: 'category', targetId: 'electronics', targetName: 'Electronics', badge: '15% OFF', startDate: '2025-01-20', endDate: '2025-02-05', isActive: true, createdAt: '2025-01-18' },
  { id: 'of3', name: 'Valentine Special', type: 'festival', value: 14, applyTo: 'store', badge: '❤️ Valentine', startDate: '2025-02-10', endDate: '2025-02-14', isActive: false, createdAt: '2025-01-22' },
];

const SEED_BANNERS: AdminBanner[] = [
  { id: 'b1', title: 'Redefine Luxury', subtitle: 'New Collection 2025', description: 'Explore our curated range of premium products.', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600', ctaText: 'Shop Now', ctaHref: '/shop', type: 'hero', order: 1, isActive: true, createdAt: '2025-01-01' },
  { id: 'b2', title: 'Electronics Sale', subtitle: 'Up to 40% Off', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600', ctaText: 'Explore Deals', ctaHref: '/category/electronics', type: 'slider', order: 2, isActive: true, createdAt: '2025-01-10' },
  { id: 'b3', title: 'Fashion Forward', subtitle: 'New Arrivals', image: 'https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=1600', ctaText: 'Browse Fashion', ctaHref: '/category/fashion-men', type: 'slider', order: 3, isActive: true, createdAt: '2025-01-15' },
  { id: 'b4', title: 'Free Shipping', subtitle: 'On orders above ₹999', image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800', ctaText: 'Shop Now', ctaHref: '/shop', type: 'promotional', order: 1, isActive: true, createdAt: '2025-01-01' },
];

const SEED_REVIEWS: AdminReview[] = [
  { id: 'r1', productId: 'p1', productName: 'Sony WH-1000XM5', productImage: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=80', userId: 'c1', userName: 'Priya Sharma', userAvatar: 'https://i.pravatar.cc/32?img=47', rating: 5, title: 'Best headphones ever!', comment: 'Absolutely love these. The noise cancellation is incredible and the sound quality is top notch.', status: 'approved', verified: true, helpful: 24, createdAt: '2025-01-20' },
  { id: 'r2', productId: 'p3', productName: 'iPhone 16 Pro Max', productImage: 'https://images.unsplash.com/photo-1591337676887-a217a6970a8a?w=80', userId: 'c2', userName: 'Arjun Mehta', userAvatar: 'https://i.pravatar.cc/32?img=52', rating: 4, title: 'Great phone, pricey but worth it', comment: 'Camera quality is stunning. Battery life could be better but overall a great device.', status: 'pending', verified: true, helpful: 12, createdAt: '2025-01-22' },
  { id: 'r3', productId: 'p2', productName: 'Apple AirPods Pro (2nd Gen)', productImage: 'https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?w=80', userId: 'c3', userName: 'Neha Kapoor', userAvatar: 'https://i.pravatar.cc/32?img=44', rating: 2, title: 'Disappointed', comment: 'Mine came with a defective left ear. Connectivity issues too.', status: 'pending', verified: false, helpful: 3, createdAt: '2025-01-23' },
];

const SEED_TRANSACTIONS: AdminTransaction[] = [
  { id: 'tx1', orderId: 'ORD-00291', customer: 'Priya Sharma', amount: 34999, method: 'UPI', status: 'success', gateway: 'Razorpay', transactionRef: 'pay_123abc', date: '2025-01-24T06:12:00Z' },
  { id: 'tx2', orderId: 'ORD-00290', customer: 'Arjun Mehta', amount: 134900, method: 'Card', status: 'success', gateway: 'Stripe', transactionRef: 'ch_456def', date: '2025-01-24T04:45:00Z' },
  { id: 'tx3', orderId: 'ORD-00289', customer: 'Neha Kapoor', amount: 249900, method: 'Net Banking', status: 'success', gateway: 'Razorpay', transactionRef: 'pay_789ghi', date: '2025-01-23T15:30:00Z' },
  { id: 'tx4', orderId: 'ORD-00287', customer: 'Ananya Singh', amount: 7497, method: 'UPI', status: 'refunded', gateway: 'Razorpay', transactionRef: 'pay_refund1', date: '2025-01-22T09:00:00Z' },
  { id: 'tx5', orderId: 'ORD-00286', customer: 'Vikram Nair', amount: 179990, method: 'Card', status: 'pending', gateway: 'Razorpay', transactionRef: 'pay_pending1', date: '2025-01-23T08:00:00Z' },
];

const DEFAULT_SETTINGS: StoreSettings = {
  storeName: 'LUXE',
  storeTagline: 'Premium Multi-Category Marketplace',
  storeEmail: 'support@luxe.com',
  storePhone: '+91 1800 123 4567',
  storeAddress: '12 Commerce Street, Connaught Place, New Delhi 110001',
  logoUrl: '',
  currency: 'INR',
  freeShippingThreshold: 999,
  standardShipping: 99,
  expressShipping: 299,
  taxRate: 18,
  taxIncluded: false,
  razorpayEnabled: true,
  stripeEnabled: true,
  codEnabled: true,
  upiEnabled: true,
};

// ─────────────────────────────────────────────────────────────
// STORE INTERFACE
// ─────────────────────────────────────────────────────────────

interface AdminStore {
  // ── Products ──
  products: Product[];
  addProduct: (p: Product) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  toggleProductVisibility: (id: string) => void;

  // ── Categories ──
  categories: Category[];
  addCategory: (c: Category) => void;
  updateCategory: (id: string, updates: Partial<Category>) => void;
  deleteCategory: (id: string) => void;
  toggleCategoryFeatured: (id: string) => void;

  // ── Orders ──
  orders: AdminOrder[];
  updateOrderStatus: (id: string, status: AdminOrder['status']) => void;

  // ── Customers ──
  customers: AdminCustomer[];
  toggleCustomerBlock: (id: string) => void;

  // ── Coupons ──
  coupons: AdminCoupon[];
  addCoupon: (c: AdminCoupon) => void;
  updateCoupon: (id: string, updates: Partial<AdminCoupon>) => void;
  deleteCoupon: (id: string) => void;
  toggleCoupon: (id: string) => void;

  // ── Offers ──
  offers: AdminOffer[];
  addOffer: (o: AdminOffer) => void;
  updateOffer: (id: string, updates: Partial<AdminOffer>) => void;
  deleteOffer: (id: string) => void;
  toggleOffer: (id: string) => void;

  // ── Banners ──
  banners: AdminBanner[];
  addBanner: (b: AdminBanner) => void;
  updateBanner: (id: string, updates: Partial<AdminBanner>) => void;
  deleteBanner: (id: string) => void;
  toggleBanner: (id: string) => void;
  reorderBanners: (ids: string[]) => void;

  // ── Reviews ──
  reviews: AdminReview[];
  updateReviewStatus: (id: string, status: AdminReview['status']) => void;
  deleteReview: (id: string) => void;

  // ── Transactions ──
  transactions: AdminTransaction[];

  // ── Settings ──
  settings: StoreSettings;
  updateSettings: (updates: Partial<StoreSettings>) => void;
}

// ─────────────────────────────────────────────────────────────
// STORE IMPLEMENTATION
// ─────────────────────────────────────────────────────────────

export const useAdminStore = create<AdminStore>()(
  persist(
    (set) => ({
      // ── Products ──────────────────────────────────────────
      products: PRODUCTS,
      addProduct: (p) => set((s) => ({ products: [p, ...s.products] })),
      updateProduct: (id, updates) =>
        set((s) => ({ products: s.products.map((p) => (p.id === id ? { ...p, ...updates } : p)) })),
      deleteProduct: (id) => set((s) => ({ products: s.products.filter((p) => p.id !== id) })),
      toggleProductVisibility: (id) =>
        set((s) => ({ products: s.products.map((p) => p.id === id ? { ...p, isFeatured: !p.isFeatured } : p) })),

      // ── Categories ────────────────────────────────────────
      categories: CATEGORIES,
      addCategory: (c) => set((s) => ({ categories: [...s.categories, c] })),
      updateCategory: (id, updates) =>
        set((s) => ({ categories: s.categories.map((c) => (c.id === id ? { ...c, ...updates } : c)) })),
      deleteCategory: (id) => set((s) => ({ categories: s.categories.filter((c) => c.id !== id) })),
      toggleCategoryFeatured: (id) =>
        set((s) => ({ categories: s.categories.map((c) => c.id === id ? { ...c, featured: !c.featured } : c) })),

      // ── Orders ────────────────────────────────────────────
      orders: SEED_ORDERS,
      updateOrderStatus: (id, status) =>
        set((s) => ({ orders: s.orders.map((o) => o.id === id ? { ...o, status, updatedAt: new Date().toISOString() } : o) })),

      // ── Customers ─────────────────────────────────────────
      customers: SEED_CUSTOMERS,
      toggleCustomerBlock: (id) =>
        set((s) => ({ customers: s.customers.map((c) => c.id === id ? { ...c, status: c.status === 'active' ? 'blocked' : 'active' } : c) })),

      // ── Coupons ───────────────────────────────────────────
      coupons: SEED_COUPONS,
      addCoupon: (c) => set((s) => ({ coupons: [c, ...s.coupons] })),
      updateCoupon: (id, updates) =>
        set((s) => ({ coupons: s.coupons.map((c) => (c.id === id ? { ...c, ...updates } : c)) })),
      deleteCoupon: (id) => set((s) => ({ coupons: s.coupons.filter((c) => c.id !== id) })),
      toggleCoupon: (id) =>
        set((s) => ({ coupons: s.coupons.map((c) => c.id === id ? { ...c, isActive: !c.isActive } : c) })),

      // ── Offers ────────────────────────────────────────────
      offers: SEED_OFFERS,
      addOffer: (o) => set((s) => ({ offers: [o, ...s.offers] })),
      updateOffer: (id, updates) =>
        set((s) => ({ offers: s.offers.map((o) => (o.id === id ? { ...o, ...updates } : o)) })),
      deleteOffer: (id) => set((s) => ({ offers: s.offers.filter((o) => o.id !== id) })),
      toggleOffer: (id) =>
        set((s) => ({ offers: s.offers.map((o) => o.id === id ? { ...o, isActive: !o.isActive } : o) })),

      // ── Banners ───────────────────────────────────────────
      banners: SEED_BANNERS,
      addBanner: (b) => set((s) => ({ banners: [...s.banners, b] })),
      updateBanner: (id, updates) =>
        set((s) => ({ banners: s.banners.map((b) => (b.id === id ? { ...b, ...updates } : b)) })),
      deleteBanner: (id) => set((s) => ({ banners: s.banners.filter((b) => b.id !== id) })),
      toggleBanner: (id) =>
        set((s) => ({ banners: s.banners.map((b) => b.id === id ? { ...b, isActive: !b.isActive } : b) })),
      reorderBanners: (ids) =>
        set((s) => ({ banners: ids.map((id, i) => { const b = s.banners.find((x) => x.id === id)!; return { ...b, order: i + 1 }; }) })),

      // ── Reviews ───────────────────────────────────────────
      reviews: SEED_REVIEWS,
      updateReviewStatus: (id, status) =>
        set((s) => ({ reviews: s.reviews.map((r) => r.id === id ? { ...r, status } : r) })),
      deleteReview: (id) => set((s) => ({ reviews: s.reviews.filter((r) => r.id !== id) })),

      // ── Transactions ──────────────────────────────────────
      transactions: SEED_TRANSACTIONS,

      // ── Settings ──────────────────────────────────────────
      settings: DEFAULT_SETTINGS,
      updateSettings: (updates) =>
        set((s) => ({ settings: { ...s.settings, ...updates } })),
    }),
    {
      name: 'luxe-admin-store',
    }
  )
);

// Re-export types for convenience
export type { Product, Category };
