import HeroSection       from '@/components/home/HeroSection';
import FeaturedCategories from '@/components/home/FeaturedCategories';
import TrendingProducts   from '@/components/home/TrendingProducts';
import FlashDeals         from '@/components/home/FlashDeals';
import BestSellers        from '@/components/home/BestSellers';
import NewArrivals        from '@/components/home/NewArrivals';
import BrandStory         from '@/components/home/BrandStory';
import CustomerReviews    from '@/components/home/CustomerReviews';
import InstagramGallery   from '@/components/home/InstagramGallery';
import NewsletterSection  from '@/components/home/NewsletterSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedCategories />
      <TrendingProducts />
      <FlashDeals />
      <BestSellers />
      <NewArrivals />
      <BrandStory />
      <CustomerReviews />
      <InstagramGallery />
      <NewsletterSection />
    </>
  );
}
