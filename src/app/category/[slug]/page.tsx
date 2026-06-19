import { CATEGORIES, PRODUCTS } from '@/lib/data/products';
import { notFound } from 'next/navigation';
import CategoryPageClient from './CategoryPageClient';
import type { Metadata } from 'next';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cat = CATEGORIES.find(c => c.slug === slug);
  if (!cat) return { title: 'Category Not Found' };
  return {
    title: `${cat.name} — Shop Premium Products`,
    description: `Browse our curated collection of ${cat.name.toLowerCase()} from premium brands. Quality guaranteed.`,
  };
}

export function generateStaticParams() {
  return CATEGORIES.map(c => ({ slug: c.slug }));
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = CATEGORIES.find(c => c.slug === slug);
  if (!category) notFound();
  const products = PRODUCTS.filter(p => p.category === slug);
  // If no products for this exact slug, return all (for demo purposes)
  const displayProducts = products.length > 0 ? products : PRODUCTS;
  return <CategoryPageClient category={category} products={displayProducts} />;
}
