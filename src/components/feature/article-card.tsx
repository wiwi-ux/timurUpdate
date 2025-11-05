import Link from 'next/link';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Article } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';

interface ArticleCardProps {
  article: Article;
  isFeatured?: boolean;
  layout?: 'vertical' | 'horizontal';
}

export function ArticleCard({
  article,
  isFeatured = false,
  layout = 'vertical',
}: ArticleCardProps) {
  if (layout === 'horizontal') {
    return (
      <Card className="flex flex-col overflow-hidden transition-shadow duration-300 hover:shadow-xl md:flex-row">
        <div className="relative h-48 w-full md:h-auto md:w-1/3">
          <Image
            src={article.imageUrl}
            alt={article.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
            data-ai-hint={article.imageHint}
          />
        </div>
        <div className="flex flex-1 flex-col justify-between p-6 md:w-2/3">
          <div>
            <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
              <Badge variant="secondary">{article.category}</Badge>
              <span>{article.date}</span>
            </div>
            <CardTitle className="mb-2 font-headline text-xl leading-tight">
              <Link href={`/berita/${article.slug}`} className="hover:text-primary">
                {article.title}
              </Link>
            </CardTitle>
            <p className="text-sm text-muted-foreground">{article.summary}</p>
          </div>
          <div className="mt-4 text-right">
            <Button asChild size="sm" variant="link" className="text-primary">
               <Link href={`/berita/${article.slug}`}>SELENGKAPNYA</Link>
            </Button>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="flex h-full flex-col overflow-hidden transition-shadow duration-300 hover:shadow-xl">
      <div className="relative aspect-video w-full">
        <Image
          src={article.imageUrl}
          alt={article.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          data-ai-hint={article.imageHint}
        />
      </div>
      <CardHeader>
        <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
          <Badge variant="secondary">{article.category}</Badge>
          <span className="whitespace-nowrap">{article.date}</span>
        </div>
        <CardTitle className={cn('font-headline leading-tight', isFeatured ? 'text-2xl' : 'text-lg')}>
          <Link href={`/berita/${article.slug}`} className="hover:text-primary">
            {article.title}
          </Link>
        </CardTitle>
      </CardHeader>
      {isFeatured && (
        <CardContent className="flex-grow">
          <p className="text-sm text-muted-foreground">{article.summary}</p>
        </CardContent>
      )}
      <CardFooter className={cn(!isFeatured && 'hidden')}>
         <Button asChild variant="link" className="text-primary">
            <Link href={`/berita/${article.slug}`}>SELENGKAPNYA</Link>
         </Button>
      </CardFooter>
    </Card>
  );
}
