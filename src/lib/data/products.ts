import { Product, Category } from '@/lib/types';

// Using Unsplash for high-quality product images
export const CATEGORIES: Category[] = [
  { id: '1', name: 'Electronics', slug: 'electronics', image: 'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=400', icon: 'Monitor', productCount: 245, featured: true, subcategories: [{ id: 's1', name: 'Smart TVs', slug: 'smart-tvs' }, { id: 's2', name: 'Audio', slug: 'audio' }, { id: 's3', name: 'Cameras', slug: 'cameras' }] },
  { id: '2', name: 'Mobiles', slug: 'mobiles', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', icon: 'Smartphone', productCount: 189, featured: true, subcategories: [{ id: 's4', name: 'Smartphones', slug: 'smartphones' }, { id: 's5', name: 'Cases', slug: 'cases' }, { id: 's6', name: 'Chargers', slug: 'chargers' }] },
  { id: '3', name: 'Laptops', slug: 'laptops', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400', icon: 'Laptop', productCount: 98, featured: true, subcategories: [{ id: 's7', name: 'Gaming', slug: 'gaming' }, { id: 's8', name: 'Business', slug: 'business' }, { id: 's9', name: 'Accessories', slug: 'accessories' }] },
  { id: '4', name: 'Fashion Men', slug: 'fashion-men', image: 'https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=400', icon: 'User', productCount: 312, featured: true, subcategories: [{ id: 's10', name: 'Shirts', slug: 'shirts' }, { id: 's11', name: 'Trousers', slug: 'trousers' }, { id: 's12', name: 'Suits', slug: 'suits' }] },
  { id: '5', name: 'Fashion Women', slug: 'fashion-women', image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400', icon: 'User', productCount: 428, featured: true, subcategories: [{ id: 's13', name: 'Dresses', slug: 'dresses' }, { id: 's14', name: 'Tops', slug: 'tops' }, { id: 's15', name: 'Bags', slug: 'bags' }] },
  { id: '6', name: 'Kids', slug: 'kids', image: 'https://images.unsplash.com/photo-1472162072942-cd5147eb3902?w=400', icon: 'Baby', productCount: 156, featured: false },
  { id: '7', name: 'Furniture', slug: 'furniture', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400', icon: 'Sofa', productCount: 87, featured: true, subcategories: [{ id: 's16', name: 'Sofas', slug: 'sofas' }, { id: 's17', name: 'Tables', slug: 'tables' }, { id: 's18', name: 'Beds', slug: 'beds' }] },
  { id: '8', name: 'Home Decor', slug: 'home-decor', image: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?w=400', icon: 'Home', productCount: 203, featured: false },
  { id: '9', name: 'Kitchen', slug: 'kitchen', image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400', icon: 'UtensilsCrossed', productCount: 178, featured: false },
  { id: '10', name: 'Beauty', slug: 'beauty', image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400', icon: 'Sparkles', productCount: 267, featured: true },
  { id: '11', name: 'Skincare', slug: 'skincare', image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400', icon: 'Droplets', productCount: 134, featured: false },
  { id: '12', name: 'Health', slug: 'health', image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=400', icon: 'Heart', productCount: 89, featured: false },
  { id: '13', name: 'Fitness', slug: 'fitness', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400', icon: 'Dumbbell', productCount: 112, featured: false },
  { id: '14', name: 'Books', slug: 'books', image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400', icon: 'BookOpen', productCount: 456, featured: false },
  { id: '15', name: 'Toys', slug: 'toys', image: 'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400', icon: 'Gamepad2', productCount: 223, featured: false },
  { id: '16', name: 'Groceries', slug: 'groceries', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400', icon: 'ShoppingBasket', productCount: 892, featured: false },
  { id: '17', name: 'Pet Supplies', slug: 'pet-supplies', image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400', icon: 'PawPrint', productCount: 145, featured: false },
  { id: '18', name: 'Watches', slug: 'watches', image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400', icon: 'Watch', productCount: 67, featured: true },
  { id: '19', name: 'Accessories', slug: 'accessories', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400', icon: 'Gem', productCount: 189, featured: false },
  { id: '20', name: 'Footwear', slug: 'footwear', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', icon: 'Footprints', productCount: 234, featured: true },
  { id: '21', name: 'Automotive', slug: 'automotive', image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400', icon: 'Car', productCount: 78, featured: false },
];

export const PRODUCTS: Product[] = [
  // ELECTRONICS
  {
    id: 'p1', slug: 'sony-wh1000xm5-headphones', name: 'Sony WH-1000XM5 Headphones',
    description: 'Industry-leading noise cancellation with exceptional sound quality. Features 30-hour battery life, multipoint connection, and speak-to-chat technology.',
    shortDescription: 'Premium wireless noise-cancelling headphones with 30hr battery.',
    price: 34999, originalPrice: 42999, discount: 19, category: 'electronics', brand: 'Sony',
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800', 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800', 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800'],
    hoverImage: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800',
    colors: [{ name: 'Midnight Black', hex: '#1a1a1a' }, { name: 'Platinum Silver', hex: '#c0c0c0' }],
    rating: 4.8, reviewCount: 2847, stock: 45, isNew: false, isBestSeller: true, isFeatured: true,
    tags: ['headphones', 'wireless', 'noise-cancelling', 'premium'], sku: 'SNY-WH1000XM5',
    specifications: { 'Driver Unit': '30mm', 'Frequency Response': '4Hz-40,000Hz', 'Battery Life': '30 hours', 'Charging Time': '3.5 hours' },
    createdAt: '2024-01-15', updatedAt: '2024-06-01',
  },
  {
    id: 'p2', slug: 'apple-airpods-pro-2', name: 'Apple AirPods Pro (2nd Gen)',
    description: 'Up to 2x more Active Noise Cancellation than the previous generation. Adaptive Audio for seamless listening experience.',
    shortDescription: 'True wireless earbuds with adaptive ANC.',
    price: 24999, originalPrice: 26900, discount: 7, category: 'electronics', brand: 'Apple',
    images: ['https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?w=800', 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800'],
    hoverImage: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800',
    colors: [{ name: 'White', hex: '#ffffff' }],
    rating: 4.9, reviewCount: 5621, stock: 120, isNew: false, isBestSeller: true, isFeatured: true,
    tags: ['earbuds', 'wireless', 'apple', 'anc'], sku: 'APL-APP2',
    createdAt: '2024-02-10', updatedAt: '2024-06-01',
  },
  // MOBILES
  {
    id: 'p3', slug: 'iphone-16-pro-max', name: 'iPhone 16 Pro Max',
    description: 'The most powerful iPhone ever. A18 Pro chip, ProRes video, 5x Telephoto camera system. Up to 33 hours of video playback.',
    shortDescription: 'Apple\'s flagship smartphone with A18 Pro chip.',
    price: 134900, originalPrice: 134900, category: 'mobiles', brand: 'Apple',
    images: ['https://images.unsplash.com/photo-1591337676887-a217a6970a8a?w=800', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800'],
    hoverImage: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800',
    colors: [{ name: 'Desert Titanium', hex: '#c8b89a' }, { name: 'Black Titanium', hex: '#2d2d2d' }, { name: 'Natural Titanium', hex: '#b8b0a4' }, { name: 'White Titanium', hex: '#e8e4de' }],
    sizes: [{ name: '256GB', available: true }, { name: '512GB', available: true }, { name: '1TB', available: true }],
    rating: 4.9, reviewCount: 8934, stock: 67, isNew: true, isBestSeller: false, isFeatured: true,
    tags: ['iphone', 'apple', 'flagship', 'pro'], sku: 'APL-IP16PM',
    createdAt: '2024-09-20', updatedAt: '2024-12-01',
  },
  {
    id: 'p4', slug: 'samsung-galaxy-s25-ultra', name: 'Samsung Galaxy S25 Ultra',
    description: 'Galaxy AI meets the most powerful Galaxy smartphone. Snapdragon 8 Elite, 200MP camera, built-in S Pen.',
    shortDescription: 'Samsung\'s ultimate flagship with built-in S Pen.',
    price: 129999, originalPrice: 134999, discount: 4, category: 'mobiles', brand: 'Samsung',
    images: ['https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800', 'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=800'],
    hoverImage: 'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=800',
    colors: [{ name: 'Titanium Silverblue', hex: '#8fa8b8' }, { name: 'Titanium Black', hex: '#2a2a2a' }, { name: 'Titanium Gray', hex: '#7a7a7a' }],
    sizes: [{ name: '256GB', available: true }, { name: '512GB', available: true }, { name: '1TB', available: false }],
    rating: 4.8, reviewCount: 4521, stock: 89, isNew: true, isBestSeller: true, isFeatured: true,
    tags: ['samsung', 'android', 's-pen', 'flagship'], sku: 'SAM-GS25U',
    createdAt: '2025-01-22', updatedAt: '2025-02-01',
  },
  // LAPTOPS
  {
    id: 'p5', slug: 'macbook-pro-16-m4', name: 'MacBook Pro 16" M4 Pro',
    description: 'The most powerful MacBook Pro ever. M4 Pro chip delivers breakthrough performance for professional workflows.',
    shortDescription: 'Professional laptop with M4 Pro chip and 22hr battery.',
    price: 249900, originalPrice: 249900, category: 'laptops', brand: 'Apple',
    images: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800', 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800'],
    hoverImage: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800',
    colors: [{ name: 'Space Black', hex: '#1c1c1e' }, { name: 'Silver', hex: '#e8e8ed' }],
    sizes: [{ name: '24GB RAM / 512GB', available: true }, { name: '36GB RAM / 1TB', available: true }, { name: '48GB RAM / 2TB', available: true }],
    rating: 4.9, reviewCount: 3241, stock: 34, isNew: true, isBestSeller: false, isFeatured: true,
    tags: ['macbook', 'apple', 'm4', 'professional'], sku: 'APL-MBP16M4',
    createdAt: '2024-11-01', updatedAt: '2024-12-01',
  },
  // FASHION MEN
  {
    id: 'p6', slug: 'premium-wool-overcoat', name: 'Premium Merino Wool Overcoat',
    description: 'Crafted from 100% merino wool, this classic overcoat blends timeless elegance with modern tailoring. Perfect for formal and business occasions.',
    shortDescription: 'Luxury merino wool overcoat with modern tailoring.',
    price: 18999, originalPrice: 24999, discount: 24, category: 'fashion-men', brand: 'Norven',
    images: ['https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=800', 'https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=800'],
    hoverImage: 'https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=800',
    colors: [{ name: 'Camel', hex: '#c19a6b' }, { name: 'Charcoal', hex: '#36454f' }, { name: 'Navy', hex: '#000080' }],
    sizes: [{ name: 'S', available: true }, { name: 'M', available: true }, { name: 'L', available: true }, { name: 'XL', available: false }],
    rating: 4.7, reviewCount: 892, stock: 28, isNew: false, isBestSeller: false, isFeatured: true,
    tags: ['coat', 'wool', 'formal', 'luxury'], sku: 'NRV-WOC001',
    createdAt: '2024-08-01', updatedAt: '2024-11-01',
  },
  // FASHION WOMEN
  {
    id: 'p7', slug: 'silk-blend-midi-dress', name: 'Silk Blend Midi Dress',
    description: 'Flowing silk blend midi dress with delicate floral print. Features a wrap-style silhouette that flatters every body type.',
    shortDescription: 'Elegant silk blend wrap midi dress.',
    price: 12999, originalPrice: 17999, discount: 28, category: 'fashion-women', brand: 'Lumière',
    images: ['https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800', 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=800'],
    hoverImage: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=800',
    colors: [{ name: 'Ivory', hex: '#fffff0' }, { name: 'Blush', hex: '#de6fa1' }, { name: 'Sage', hex: '#bcb88a' }],
    sizes: [{ name: 'XS', available: true }, { name: 'S', available: true }, { name: 'M', available: true }, { name: 'L', available: true }, { name: 'XL', available: false }],
    rating: 4.6, reviewCount: 1243, stock: 42, isNew: false, isBestSeller: true, isFeatured: true,
    tags: ['dress', 'silk', 'midi', 'elegant'], sku: 'LUM-SMD001',
    createdAt: '2024-05-01', updatedAt: '2024-10-01',
  },
  // FURNITURE
  {
    id: 'p8', slug: 'nordic-3-seater-sofa', name: 'Nordic 3-Seater Linen Sofa',
    description: 'Scandinavian-inspired sofa with solid oak legs and premium linen upholstery. Removable and washable covers for easy maintenance.',
    shortDescription: 'Minimalist Scandinavian sofa in premium linen.',
    price: 89999, originalPrice: 109999, discount: 18, category: 'furniture', brand: 'Modulive',
    images: ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800', 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800'],
    hoverImage: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800',
    colors: [{ name: 'Natural Linen', hex: '#d4c5a9' }, { name: 'Dove Gray', hex: '#b0a8a3' }, { name: 'Forest Green', hex: '#4a7c59' }],
    rating: 4.8, reviewCount: 634, stock: 12, isNew: false, isBestSeller: true, isFeatured: true,
    tags: ['sofa', 'linen', 'nordic', 'scandinavian'], sku: 'MDL-SFA3S',
    createdAt: '2024-01-01', updatedAt: '2024-09-01',
  },
  // BEAUTY / SKINCARE
  {
    id: 'p9', slug: 'vitamin-c-serum-30ml', name: 'Vitamin C Brightening Serum 30ml',
    description: 'Professional-grade 20% Vitamin C serum with hyaluronic acid and niacinamide. Visibly brightens, firms, and evens skin tone in 2 weeks.',
    shortDescription: '20% Vitamin C serum for radiant, even-toned skin.',
    price: 2499, originalPrice: 3499, discount: 29, category: 'skincare', brand: 'Aura Glow',
    images: ['https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800', 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800'],
    hoverImage: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800',
    rating: 4.7, reviewCount: 4521, stock: 189, isNew: false, isBestSeller: true, isFeatured: true,
    tags: ['serum', 'vitamin-c', 'brightening', 'skincare'], sku: 'AG-VCS30',
    createdAt: '2023-11-01', updatedAt: '2024-11-01',
  },
  // WATCHES
  {
    id: 'p10', slug: 'automatic-dress-watch', name: 'Grand Complication Automatic Watch',
    description: 'Swiss-made automatic movement with 42-hour power reserve. Sapphire crystal glass, 100m water resistance, premium leather strap.',
    shortDescription: 'Swiss automatic dress watch with premium leather strap.',
    price: 45999, originalPrice: 59999, discount: 23, category: 'watches', brand: 'Chronos',
    images: ['https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800', 'https://images.unsplash.com/photo-1548171915-e79a380a2a4b?w=800'],
    hoverImage: 'https://images.unsplash.com/photo-1548171915-e79a380a2a4b?w=800',
    colors: [{ name: 'Silver/Black', hex: '#2c2c2c' }, { name: 'Gold/Brown', hex: '#c5a028' }, { name: 'Rose Gold', hex: '#b76e79' }],
    rating: 4.9, reviewCount: 412, stock: 18, isNew: false, isBestSeller: false, isFeatured: true,
    tags: ['watch', 'automatic', 'swiss', 'luxury'], sku: 'CHR-GCA001',
    createdAt: '2024-03-01', updatedAt: '2024-10-01',
  },
  // FOOTWEAR
  {
    id: 'p11', slug: 'leather-oxford-shoes', name: 'Italian Leather Oxford Shoes',
    description: 'Hand-crafted from full-grain Italian leather. Goodyear welted construction for unmatched durability and comfort.',
    shortDescription: 'Hand-crafted full-grain Italian leather oxfords.',
    price: 14999, originalPrice: 19999, discount: 25, category: 'footwear', brand: 'Berluti',
    images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800', 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800'],
    hoverImage: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800',
    colors: [{ name: 'Cognac Brown', hex: '#834333' }, { name: 'Black', hex: '#0a0a0a' }],
    sizes: [{ name: '7', available: true }, { name: '8', available: true }, { name: '9', available: true }, { name: '10', available: true }, { name: '11', available: false }],
    rating: 4.8, reviewCount: 783, stock: 22, isNew: false, isBestSeller: false, isFeatured: true,
    tags: ['oxford', 'leather', 'formal', 'italian'], sku: 'BRL-OXF001',
    createdAt: '2024-06-01', updatedAt: '2024-11-01',
  },
  // FITNESS
  {
    id: 'p12', slug: 'premium-yoga-mat', name: 'Premium Cork Yoga Mat',
    description: 'Natural cork surface provides superior grip that improves with sweat. 6mm thickness for optimal cushioning and joint support.',
    shortDescription: 'Natural cork yoga mat with superior grip.',
    price: 3999, originalPrice: 5499, discount: 27, category: 'fitness', brand: 'Zenflow',
    images: ['https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800', 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800'],
    hoverImage: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800',
    rating: 4.6, reviewCount: 1891, stock: 234, isNew: false, isBestSeller: true, isFeatured: false,
    tags: ['yoga', 'mat', 'cork', 'fitness'], sku: 'ZEN-CYM001',
    createdAt: '2024-04-01', updatedAt: '2024-10-01',
  },
];

export const FLASH_DEALS = [
  { product: PRODUCTS[0], dealPrice: 27999, originalPrice: 42999, endsAt: new Date(Date.now() + 6 * 3600 * 1000).toISOString(), soldCount: 145, totalStock: 200 },
  { product: PRODUCTS[3], dealPrice: 114999, originalPrice: 134999, endsAt: new Date(Date.now() + 6 * 3600 * 1000).toISOString(), soldCount: 67, totalStock: 100 },
  { product: PRODUCTS[8], dealPrice: 1999, originalPrice: 3499, endsAt: new Date(Date.now() + 6 * 3600 * 1000).toISOString(), soldCount: 312, totalStock: 500 },
  { product: PRODUCTS[7], dealPrice: 79999, originalPrice: 109999, endsAt: new Date(Date.now() + 6 * 3600 * 1000).toISOString(), soldCount: 23, totalStock: 30 },
];

export function getProductsByCategory(categorySlug: string): Product[] {
  return PRODUCTS.filter(p => p.category === categorySlug);
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find(p => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter(p => p.isFeatured);
}

export function getBestSellers(): Product[] {
  return PRODUCTS.filter(p => p.isBestSeller);
}

export function getNewArrivals(): Product[] {
  return PRODUCTS.filter(p => p.isNew);
}

export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase();
  return PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.brand.toLowerCase().includes(q) ||
    p.tags.some(t => t.includes(q)) ||
    p.category.toLowerCase().includes(q)
  );
}
