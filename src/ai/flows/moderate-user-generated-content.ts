'use server';

/**
 * @fileOverview A flow to moderate user-generated content against community guidelines.
 *
 * - moderateUserGeneratedContent - A function that checks content for violations.
 * - ModerateUserGeneratedContentInput - The input type for the moderation function.
 * - ModerateUserGeneratedContentOutput - The return type for the moderation function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ModerateUserGeneratedContentInputSchema = z.object({
  content: z.string().describe('The user-generated content to be moderated.'),
});

export type ModerateUserGeneratedContentInput = z.infer<typeof ModerateUserGeneratedContentInputSchema>;

const violationCategories = [
  'Hate Speech',
  'Harassment',
  'Spam',
  'Self-Harm',
  'Nudity/Sexual Content',
  'None',
] as const;

const ModerateUserGeneratedContentOutputSchema = z.object({
  isViolation: z.boolean().describe('Whether the content violates community guidelines.'),
  reason: z.string().optional().describe('The reason for the moderation decision.'),
  category: z.enum(violationCategories).describe('The category of the violation, if any.'),
});

export type ModerateUserGeneratedContentOutput = z.infer<typeof ModerateUserGeneratedContentOutputSchema>;

export async function moderateUserGeneratedContent(
  input: ModerateUserGeneratedContentInput
): Promise<ModerateUserGeneratedContentOutput> {
  return moderateUserGeneratedContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'moderateUserGeneratedContentPrompt',
  input: { schema: ModerateUserGeneratedContentInputSchema },
  output: { schema: ModerateUserGeneratedContentOutputSchema },
  prompt: `You are a content moderator for a social media platform called EchoSphere.
Your task is to analyze the following text and determine if it violates our community guidelines.
The categories of violation are: ${violationCategories.join(', ')}.

If the content violates any of these guidelines, set isViolation to true, specify the category, and provide a brief, neutral reason for the violation.
If the content does not violate any guidelines, set isViolation to false and the category to 'None'.

Content to analyze:
"{{{content}}}"
  `,
});

const moderateUserGeneratedContentFlow = ai.defineFlow(
  {
    name: 'moderateUserGeneratedContentFlow',
    inputSchema: ModerateUserGeneratedContentInputSchema,
    outputSchema: ModerateUserGeneratedContentOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
