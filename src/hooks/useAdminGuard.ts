'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAdminAuthStore } from '@/store/useAdminAuthStore';

/**
 * Protects all /admin/* routes.
 *
 * Reads exclusively from useAdminAuthStore ('admin-auth-store' localStorage key).
 * Never touches useAuthStore — customer session is completely invisible here.
 *
 * Redirect logic:
 *  - Not yet hydrated → show loading spinner, do nothing else
 *  - Hydrated + not authenticated → redirect to /admin/login
 *  - Hydrated + authenticated → allow render
 */
export function useAdminGuard() {
  const router = useRouter();
  const { admin, isAdminAuthenticated, _hasHydrated } = useAdminAuthStore();

  // Wait for Zustand persist to finish loading from localStorage
  const isReady = _hasHydrated;

  useEffect(() => {
    if (!isReady) return;
    if (!isAdminAuthenticated) {
      router.replace('/admin-login');
    }
  }, [isReady, isAdminAuthenticated, router]);

  return {
    admin,
    isAdmin: isAdminAuthenticated,
    // Keep showing the loading state until the store has rehydrated
    isLoading: !isReady,
  };
}
