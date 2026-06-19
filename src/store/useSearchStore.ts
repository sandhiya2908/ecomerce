import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '@/lib/types';
import { searchProducts } from '@/lib/data/products';

interface SearchStore {
  isOpen: boolean;
  query: string;
  results: Product[];
  recentSearches: string[];
  isSearching: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  setQuery: (q: string) => void;
  search: (q: string) => void;
  addRecentSearch: (q: string) => void;
  clearRecentSearches: () => void;
}

export const useSearchStore = create<SearchStore>()(
  persist(
    (set, get) => ({
      isOpen: false,
      query: '',
      results: [],
      recentSearches: [],
      isSearching: false,

      openSearch: () => set({ isOpen: true }),
      closeSearch: () => set({ isOpen: false, query: '', results: [] }),

      setQuery: (q) => {
        set({ query: q });
        if (q.length > 1) {
          get().search(q);
        } else {
          set({ results: [] });
        }
      },

      search: (q) => {
        set({ isSearching: true });
        const results = searchProducts(q);
        set({ results, isSearching: false });
      },

      addRecentSearch: (q) => {
        if (!q.trim()) return;
        set(state => ({
          recentSearches: [q, ...state.recentSearches.filter(s => s !== q)].slice(0, 8),
        }));
      },

      clearRecentSearches: () => set({ recentSearches: [] }),
    }),
    { name: 'search-store', partialize: (state) => ({ recentSearches: state.recentSearches }) }
  )
);
