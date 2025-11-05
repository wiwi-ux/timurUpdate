import { articles } from '@/lib/data';
import { ArticleCard } from './article-card';

export function FeaturedNews() {
  const featuredArticles = articles.slice(0, 5);
  const mainArticle = featuredArticles[0];
  const sideArticles = featuredArticles.slice(1);

  return (
    <section className="mb-12">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="lg:col-span-1">
          <ArticleCard article={mainArticle} isFeatured={true} />
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-1">
          {sideArticles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </div>
    </section>
  );
}
