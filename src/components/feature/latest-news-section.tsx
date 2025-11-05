import { articles } from '@/lib/data';
import { ArticleCard } from './article-card';
import { SidebarContent } from './sidebar-content';
import { Separator } from '../ui/separator';
import { Button } from '../ui/button';
import Link from 'next/link';

export function LatestNewsSection() {
  const latestArticles = articles.slice(5);

  return (
    <section className="py-8">
      <div className="mb-6">
        <h2 className="font-headline text-3xl font-bold text-primary">
          Berita Terbaru
        </h2>
        <Separator className="my-2 h-1 bg-accent" />
      </div>
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="space-y-8">
            {latestArticles.map((article) => (
              <ArticleCard key={article.slug} article={article} layout="horizontal" />
            ))}
          </div>
           <div className="mt-8 text-right">
              <Button asChild variant="outline">
                <Link href="/berita">Lihat berita lainnya</Link>
              </Button>
            </div>
        </div>
        <div className="lg:col-span-1">
            <SidebarContent />
        </div>
      </div>
    </section>
  );
}
