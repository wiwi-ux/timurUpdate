'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { summarizeArticleAction } from '@/app/actions';
import type { Article } from '@/lib/data';
import { Bot, ThumbsUp } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function ArticleClientPage({ article }: { article: Article }) {
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSummarize = async () => {
    setIsLoading(true);
    setError('');
    setSummary('');
    try {
      const result = await summarizeArticleAction({ articleContent: article.content });
      if (result.summary) {
        setSummary(result.summary);
      } else {
        setError('Failed to generate summary. Please try again.');
      }
    } catch (e) {
      setError('An error occurred while summarizing the article.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <article>
        <header className="mb-8">
          <div className="mb-4 flex items-center justify-between text-sm text-muted-foreground">
            <Badge variant="secondary">{article.category}</Badge>
            <span>{article.date}</span>
          </div>
          <h1 className="font-headline text-4xl font-bold leading-tight text-primary">
            {article.title}
          </h1>
        </header>

        <div className="relative mb-8 aspect-video w-full overflow-hidden rounded-lg shadow-lg">
          <Image
            src={article.imageUrl}
            alt={article.title}
            fill
            className="object-cover"
            data-ai-hint={article.imageHint}
            sizes="(max-width: 768px) 100vw, 896px"
          />
        </div>

        <div className="prose prose-lg max-w-none text-foreground">
          <p className="lead">{article.summary}</p>
          <p>{article.content}</p>
        </div>
      </article>

      <div className="my-12">
        <Card className="bg-primary/5">
          <CardContent className="p-6">
            <div className="flex flex-col items-center gap-4 text-center md:flex-row md:text-left">
              <Bot className="h-12 w-12 text-primary" />
              <div className="flex-1">
                <h3 className="font-headline text-lg font-semibold text-primary">
                  Ringkasan Artikel dengan AI
                </h3>
                <p className="text-sm text-muted-foreground">
                  Dapatkan ringkasan singkat dari artikel ini menggunakan teknologi kecerdasan buatan.
                </p>
              </div>
              <Button onClick={handleSummarize} disabled={isLoading}>
                {isLoading ? 'Meringkas...' : 'Buat Ringkasan'}
              </Button>
            </div>
            
            {isLoading && (
              <div className="mt-6 space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            )}

            {error && (
              <div className="mt-6 text-center text-destructive">
                {error}
              </div>
            )}

            {summary && (
              <div className="mt-6 rounded-lg border bg-background p-4">
                <h4 className="mb-2 font-headline font-semibold">Hasil Ringkasan:</h4>
                <p className="text-sm text-foreground">{summary}</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

    </div>
  );
}
