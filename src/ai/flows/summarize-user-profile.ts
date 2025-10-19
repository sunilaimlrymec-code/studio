'use server';

/**
 * @fileOverview Summarizes a user profile to understand their interests and activity at a glance.
 *
 * - summarizeUserProfile - A function that handles the user profile summarization process.
 * - SummarizeUserProfileInput - The input type for the summarizeUserProfile function.
 * - SummarizeUserProfileOutput - The return type for the summarizeUserProfile function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeUserProfileInputSchema = z.object({
  bio: z.string().describe('The user biography.'),
  posts: z.array(z.string()).describe('The user recent posts.'),
});
export type SummarizeUserProfileInput = z.infer<
  typeof SummarizeUserProfileInputSchema
>;

const SummarizeUserProfileOutputSchema = z.object({
  summary: z.string().describe('A summary of the user profile.'),
});
export type SummarizeUserProfileOutput = z.infer<
  typeof SummarizeUserProfileOutputSchema
>;

export async function summarizeUserProfile(
  input: SummarizeUserProfileInput
): Promise<SummarizeUserProfileOutput> {
  return summarizeUserProfileFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeUserProfilePrompt',
  input: {schema: SummarizeUserProfileInputSchema},
  output: {schema: SummarizeUserProfileOutputSchema},
  prompt: `You are a social media expert. Summarize the following user profile to help other users understand their interests and activity at a glance.\n\nUser Bio: {{{bio}}}\nRecent Posts:\n{{#each posts}} - {{{this}}}\n{{/each}}\n\nSummary: `,
});

const summarizeUserProfileFlow = ai.defineFlow(
  {
    name: 'summarizeUserProfileFlow',
    inputSchema: SummarizeUserProfileInputSchema,
    outputSchema: SummarizeUserProfileOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
