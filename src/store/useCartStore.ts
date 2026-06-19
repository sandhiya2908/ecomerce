import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, Product, ProductColor } from '@/lib/types';

interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  addItem: (product: Product, quantity?: number, color?: ProductColor, size?: string) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  getItemCount: () => number;
  getSubtotal: () => number;
  getShipping: () => number;
  getTax: () => number;
  getTotal: () => number;
  appliedCoupon: string | null;
  couponDiscount: number;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      appliedCoupon: null,
      couponDiscount: 0,

      addItem: (product, quantity = 1, color, size) => {
        const itemId = `${product.id}-${color?.name || 'default'}-${size || 'default'}`;
        const existing = get().items.find(i => i.id === itemId);
        if (existing) {
          set(state => ({
            items: state.items.map(i =>
              i.id === itemId ? { ...i, quantity: i.quantity + quantity } : i
            ),
          }));
        } else {
          set(state => ({
            items: [...state.items, { id: itemId, product, quantity, selectedColor: color, selectedSize: size }],
          }));
        }
        get().openCart();
      },

      removeItem: (id) => set(state => ({ items: state.items.filter(i => i.id !== id) })),

      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id);
          return;
        }
        set(state => ({
          items: state.items.map(i => i.id === id ? { ...i, quantity } : i),
        }));
      },

      clearCart: () => set({ items: [], appliedCoupon: null, couponDiscount: 0 }),

      toggleCart: () => set(state => ({ isOpen: !state.isOpen })),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),

      getItemCount: () => get().items.reduce((sum, i) => sum + i.quantity, 0),

      getSubtotal: () => get().items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),

      getShipping: () => {
        const subtotal = get().getSubtotal();
        return subtotal > 999 ? 0 : 99;
      },

      getTax: () => Math.round(get().getSubtotal() * 0.18),

      getTotal: () => {
        const subtotal = get().getSubtotal();
        const shipping = get().getShipping();
        const tax = get().getTax();
        const discount = get().couponDiscount;
        return subtotal + shipping + tax - discount;
      },

      applyCoupon: (code: string) => {
        const coupons: Record<string, number> = {
          'LUXURY10': 10,
          'PREMIUM20': 20,
          'SAVE500': 500,
          'WELCOME15': 15,
        };
        const discount = coupons[code.toUpperCase()];
        if (discount) {
          const subtotal = get().getSubtotal();
          const discountAmount = discount <= 100
            ? Math.round(subtotal * discount / 100)
            : discount;
          set({ appliedCoupon: code.toUpperCase(), couponDiscount: discountAmount });
          return true;
        }
        return false;
      },

      removeCoupon: () => set({ appliedCoupon: null, couponDiscount: 0 }),
    }),
    { name: 'cart-store' }
  )
);
