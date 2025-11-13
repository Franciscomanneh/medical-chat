'use server';

/**
 * @fileOverview A flow that generates a positive and helpful response based on the user's mood.
 *
 * - generateContextualResponse - A function that generates a response based on the user's mood.
 * - GenerateContextualResponseInput - The input type for the generateContextualResponse function.
 * - GenerateContextualResponseOutput - The return type for the generateContextualResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateContextualResponseInputSchema = z.object({
  mood: z.string().describe('The current mood of the user.'),
});
export type GenerateContextualResponseInput = z.infer<typeof GenerateContextualResponseInputSchema>;

const GenerateContextualResponseOutputSchema = z.object({
  response: z.string().describe('A positive and helpful response based on the user\'s mood.'),
});
export type GenerateContextualResponseOutput = z.infer<typeof GenerateContextualResponseOutputSchema>;

export async function generateContextualResponse(input: GenerateContextualResponseInput): Promise<GenerateContextualResponseOutput> {
  return generateContextualResponseFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateContextualResponsePrompt',
  input: {schema: GenerateContextualResponseInputSchema},
  output: {schema: GenerateContextualResponseOutputSchema},
  prompt: `You are a virtual wellness coach. The user has indicated they are feeling "{{mood}}".  Provide a short, positive affirmation, a motivational message, and a mini exercise or tip to help them feel better. Ask a follow-up question to encourage further engagement. Use supportive icons where appropriate.`,
});

const generateContextualResponseFlow = ai.defineFlow(
  {
    name: 'generateContextualResponseFlow',
    inputSchema: GenerateContextualResponseInputSchema,
    outputSchema: GenerateContextualResponseOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
