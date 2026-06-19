import Link from 'next/link';
import { Home, Search, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#fafaf8] flex items-center justify-center p-6">
      <div className="text-center max-w-md">
        <div className="font-display text-[120px] lg:text-[180px] font-black text-[#0f172a] leading-none mb-4 opacity-10">
          404
        </div>
        <div className="-mt-8 relative z-10">
          <h1 className="font-display text-4xl font-bold text-[#0f172a] mb-3">Page Not Found</h1>
          <p className="text-gray-500 mb-8">The page you're looking for has been moved, deleted, or doesn't exist.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="flex items-center justify-center gap-2 bg-[#0f172a] text-white px-6 py-3.5 rounded-2xl font-semibold text-sm hover:bg-[#10b981] transition-colors magnetic-btn">
              <Home size={16} /> Back to Home
            </Link>
            <Link href="/shop" className="flex items-center justify-center gap-2 border-2 border-gray-200 text-gray-700 px-6 py-3.5 rounded-2xl font-semibold text-sm hover:bg-gray-50 transition-colors">
              <Search size={16} /> Browse Shop
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
