import WishlistPageClient from './WishlistPageClient';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'My Wishlist' };

export default function WishlistPage() {
  return <WishlistPageClient />;
}
