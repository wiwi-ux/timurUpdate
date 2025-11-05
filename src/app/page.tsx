import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { BannerCarousel } from '@/components/feature/banner-carousel';
import { FeaturedNews } from '@/components/feature/featured-news';
import { LatestNewsSection } from '@/components/feature/latest-news-section';
import { RelatedLinks } from '@/components/feature/related-links';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <BannerCarousel />
        <div className="container mx-auto px-4 py-8">
          <FeaturedNews />
          <LatestNewsSection />
        </div>
        <RelatedLinks />
      </main>
      <Footer />
    </div>
  );
}
