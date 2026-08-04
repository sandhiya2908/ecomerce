'use client';

import { useRouter } from 'next/navigation';
import ProductFormModal from '@/components/admin/ProductFormModal';

// /admin/products/new  — just opens the add-product modal in a dedicated route,
// then redirects back to /admin/products after save/close.
export default function AdminNewProductPage() {
  const router = useRouter();

  return (
    <ProductFormModal
      open={true}
      product={null}
      onClose={() => router.push('/admin/products')}
    />
  );
}
