import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product, WishlistItem } from '@/lib/types';

interface WishlistStore {
  items: WishlistItem[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  toggleItem: (product: Product) => void;
  isWishlisted: (productId: string) => boolean;
  getCount: () => number;
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product) => {
        if (!get().isWishlisted(product.id)) {
          set(state => ({
            items: [...state.items, { id: product.id, product, addedAt: new Date().toISOString() }],
          }));
        }
      },

      removeItem: (productId) => set(state => ({
        items: state.items.filter(i => i.id !== productId),
      })),

      toggleItem: (product) => {
        if (get().isWishlisted(product.id)) {
          get().removeItem(product.id);
        } else {
          get().addItem(product);
        }
      },

      isWishlisted: (productId) => get().items.some(i => i.id === productId),

      getCount: () => get().items.length,
    }),
    { name: 'wishlist-store' }
  )
);
