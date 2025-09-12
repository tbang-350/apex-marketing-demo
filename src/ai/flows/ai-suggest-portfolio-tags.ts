// This file is machine-generated - edit at your own risk.

'use server';

/**
 * @fileOverview AI-powered tag suggestion for portfolio projects.
 *
 * - suggestPortfolioTags - A function that suggests relevant tags and categories for portfolio projects based on their descriptions.
 * - SuggestPortfolioTagsInput - The input type for the suggestPortfolioTags function.
 * - SuggestPortfolioTagsOutput - The return type for the suggestPortfolioTags function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestPortfolioTagsInputSchema = z.object({
  projectDescription: z
    .string()
    .describe('The description of the portfolio project.'),
});
export type SuggestPortfolioTagsInput = z.infer<typeof SuggestPortfolioTagsInputSchema>;

const SuggestPortfolioTagsOutputSchema = z.object({
  tags: z
    .array(z.string())
    .describe('An array of suggested tags for the portfolio project.'),
  categories: z
    .array(z.string())
    .describe('An array of suggested categories for the portfolio project.'),
});
export type SuggestPortfolioTagsOutput = z.infer<typeof SuggestPortfolioTagsOutputSchema>;

export async function suggestPortfolioTags(
  input: SuggestPortfolioTagsInput
): Promise<SuggestPortfolioTagsOutput> {
  return suggestPortfolioTagsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestPortfolioTagsPrompt',
  input: {schema: SuggestPortfolioTagsInputSchema},
  output: {schema: SuggestPortfolioTagsOutputSchema},
  prompt: `You are an expert in content categorization and tagging.

  Based on the following project description, suggest relevant tags and categories to improve content management and discoverability.

  Project Description: {{{projectDescription}}}

  Provide the tags and categories as arrays of strings. Focus on terms that best describe the project and would be helpful for filtering and search.`,
});

const suggestPortfolioTagsFlow = ai.defineFlow(
  {
    name: 'suggestPortfolioTagsFlow',
    inputSchema: SuggestPortfolioTagsInputSchema,
    outputSchema: SuggestPortfolioTagsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
