'use server';
/**
 * @fileOverview This file implements a Genkit flow for summarizing news articles.
 *
 * - summarizeNewsArticle - A function that handles the news article summarization process.
 * - SummarizeNewsArticleInput - The input type for the summarizeNewsArticle function.
 * - SummarizeNewsArticleOutput - The return type for the summarizeNewsArticle function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeNewsArticleInputSchema = z.object({
  articleContent: z
    .string()
    .describe('The full content of the news article to be summarized.'),
});
export type SummarizeNewsArticleInput = z.infer<
  typeof SummarizeNewsArticleInputSchema
>;

const SummarizeNewsArticleOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A concise summary of the news article, highlighting its main points.'
    ),
});
export type SummarizeNewsArticleOutput = z.infer<
  typeof SummarizeNewsArticleOutputSchema
>;

export async function summarizeNewsArticle(
  input: SummarizeNewsArticleInput
): Promise<SummarizeNewsArticleOutput> {
  return summarizeNewsArticleFlow(input);
}

const summarizeNewsArticlePrompt = ai.definePrompt({
  name: 'summarizeNewsArticlePrompt',
  input: {schema: SummarizeNewsArticleInputSchema},
  output: {schema: SummarizeNewsArticleOutputSchema},
  prompt: `Anda adalah seorang asisten yang ahli dalam merangkum artikel berita.

Ringkaslah artikel berita berikut ini dengan singkat dan jelas, menyoroti poin-poin utamanya, dalam Bahasa Indonesia.

Artikel: {{{articleContent}}}`,
});

const summarizeNewsArticleFlow = ai.defineFlow(
  {
    name: 'summarizeNewsArticleFlow',
    inputSchema: SummarizeNewsArticleInputSchema,
    outputSchema: SummarizeNewsArticleOutputSchema,
  },
  async (input) => {
    const {output} = await summarizeNewsArticlePrompt(input);
    return output!;
  }
);
