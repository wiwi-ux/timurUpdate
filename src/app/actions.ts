'use server';

import { summarizeArticle } from '@/ai/flows/article-summaries';
import type { ArticleSummariesInput, ArticleSummariesOutput } from '@/ai/flows/article-summaries';

export async function summarizeArticleAction(
  input: ArticleSummariesInput
): Promise<ArticleSummariesOutput> {
  try {
    const output = await summarizeArticle(input);
    return output;
  } catch (error) {
    console.error('Error summarizing article:', error);
    // In a real app, you'd want more robust error handling and logging
    return { summary: 'Gagal meringkas artikel. Silakan coba lagi nanti.' };
  }
}
