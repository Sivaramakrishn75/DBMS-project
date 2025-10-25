'use server';

/**
 * @fileOverview An AI moderation tool for community posts.
 *
 * - moderateCommunityPost - A function that moderates a community post.
 * - ModerateCommunityPostInput - The input type for the moderateCommunityPost function.
 * - ModerateCommunityPostOutput - The return type for the moderateCommunityPost function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ModerateCommunityPostInputSchema = z.object({
  text: z.string().describe('The text content of the community post.'),
});

export type ModerateCommunityPostInput = z.infer<typeof ModerateCommunityPostInputSchema>;

const ModerateCommunityPostOutputSchema = z.object({
  isAppropriate: z
    .boolean()
    .describe(
      'Whether the community post is appropriate or violates community guidelines.'
    ),
  reason: z
    .string()
    .optional()
    .describe(
      'The reason why the community post is considered inappropriate.  Omitted if post is appropriate.'
    ),
});

export type ModerateCommunityPostOutput = z.infer<typeof ModerateCommunityPostOutputSchema>;

export async function moderateCommunityPost(
  input: ModerateCommunityPostInput
): Promise<ModerateCommunityPostOutput> {
  return moderateCommunityPostFlow(input);
}

const moderateCommunityPostPrompt = ai.definePrompt({
  name: 'moderateCommunityPostPrompt',
  input: {schema: ModerateCommunityPostInputSchema},
  output: {schema: ModerateCommunityPostOutputSchema},
  prompt: `You are an AI moderation tool for a Kabaddi community forum.  Your job is to filter inappropriate content in the forum, to ensure a safe and respectful environment for all users.

Analyze the following community post and determine if it violates community guidelines.  If it does, explain why.

Community Post:
{{text}}`,
});

const moderateCommunityPostFlow = ai.defineFlow(
  {
    name: 'moderateCommunityPostFlow',
    inputSchema: ModerateCommunityPostInputSchema,
    outputSchema: ModerateCommunityPostOutputSchema,
  },
  async input => {
    const {output} = await moderateCommunityPostPrompt(input);
    return output!;
  }
);
