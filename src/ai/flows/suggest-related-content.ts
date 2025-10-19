'use server';

/**
 * @fileOverview A flow to suggest related content based on a given post's text.
 *
 * - suggestRelatedContent - A function that suggests related content.
 * - SuggestRelatedContentInput - The input type for the suggestRelatedContent function.
 * - SuggestRelatedContentOutput - The return type for the suggestRelatedContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestRelatedContentInputSchema = z.object({
  postText: z
    .string()
    .describe('The text content of the post for which to suggest related content.'),
  maxSuggestions: z
    .number()
    .default(3)
    .describe('The maximum number of related content suggestions to return.'),
});

export type SuggestRelatedContentInput = z.infer<typeof SuggestRelatedContentInputSchema>;

const SuggestRelatedContentOutputSchema = z.object({
  relatedContent: z.array(
    z.object({
      title: z.string().describe('The title of the related content.'),
      url: z.string().url().describe('The URL of the related content.'),
      reason: z.string().describe('The reason why this content is related.'),
    })
  ).describe('A list of related content suggestions.'),
});

export type SuggestRelatedContentOutput = z.infer<typeof SuggestRelatedContentOutputSchema>;

export async function suggestRelatedContent(input: SuggestRelatedContentInput): Promise<SuggestRelatedContentOutput> {
  return suggestRelatedContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestRelatedContentPrompt',
  input: {schema: SuggestRelatedContentInputSchema},
  output: {schema: SuggestRelatedContentOutputSchema},
  prompt: `You are a content recommendation engine for a social media platform.
  Given a post's text, suggest related content that the user might be interested in.
  Provide a title, a URL, and a brief reason why the content is related for each suggestion.
  Limit the number of suggestions to {{{maxSuggestions}}}.

  Post Text: {{{postText}}}
  `,
});

const suggestRelatedContentFlow = ai.defineFlow(
  {
    name: 'suggestRelatedContentFlow',
    inputSchema: SuggestRelatedContentInputSchema,
    outputSchema: SuggestRelatedContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
