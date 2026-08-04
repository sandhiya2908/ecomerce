'use client';

import { redirect } from 'next/navigation';

// Flash Sale is managed through the main Offers page filtered to flash_sale type.
// Redirect there to avoid a dead route.
export default function FlashSalePage() {
  redirect('/admin/offers');
}
