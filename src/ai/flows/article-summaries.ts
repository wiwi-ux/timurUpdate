'use server';

/**
 * @fileOverview A flow for summarizing articles from the Seram Bagian Timur Regency website.
 *
 * - summarizeArticle - A function that handles the article summarization process.
 * - ArticleSummariesInput - The input type for the summarizeArticle function.
 * - ArticleSummariesOutput - The return type for the summarizeArticle function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ArticleSummariesInputSchema = z.object({
  articleContent: z.string().describe('The content of the article to summarize.'),
});
export type ArticleSummariesInput = z.infer<typeof ArticleSummariesInputSchema>;

const ArticleSummariesOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the article.'),
});
export type ArticleSummariesOutput = z.infer<typeof ArticleSummariesOutputSchema>;

export async function summarizeArticle(input: ArticleSummariesInput): Promise<ArticleSummariesOutput> {
  return articleSummariesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'articleSummariesPrompt',
  input: {schema: ArticleSummariesInputSchema},
  output: {schema: ArticleSummariesOutputSchema},
  prompt: `Summarize the following article in a concise manner:\n\n{{{articleContent}}}`, // Changed from content to articleContent
});

const articleSummariesFlow = ai.defineFlow(
  {
    name: 'articleSummariesFlow',
    inputSchema: ArticleSummariesInputSchema,
    outputSchema: ArticleSummariesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
