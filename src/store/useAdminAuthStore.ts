import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  avatar?: string;
}

interface AdminAuthStore {
  admin: AdminUser | null;
  isAdminAuthenticated: boolean;
  // Runtime-only flag — NOT persisted to localStorage.
  // Starts false, set to true by onRehydrateStorage once localStorage is loaded.
  _hasHydrated: boolean;
  setAdmin: (admin: AdminUser | null) => void;
  adminLogout: () => void;
  setHasHydrated: (value: boolean) => void;
}

export const useAdminAuthStore = create<AdminAuthStore>()(
  persist(
    (set) => ({
      admin: null,
      isAdminAuthenticated: false,
      _hasHydrated: false,

      setAdmin: (admin) => set({ admin, isAdminAuthenticated: !!admin }),

      adminLogout: () => {
        set({ admin: null, isAdminAuthenticated: false });
        if (typeof window !== 'undefined') {
          localStorage.removeItem('admin-auth-store');
        }
      },

      setHasHydrated: (value) => set({ _hasHydrated: value }),
    }),
    {
      name: 'admin-auth-store',
      // Only persist auth data — keep _hasHydrated out of localStorage
      // so it always starts as false and is set to true by onRehydrateStorage.
      // Without this, the persisted false value overwrites the runtime true value.
      partialize: (state) => ({
        admin: state.admin,
        isAdminAuthenticated: state.isAdminAuthenticated,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
