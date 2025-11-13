'use server';

/**
 * @fileOverview This file defines a Genkit flow for asking follow-up questions to the user.
 *
 * The flow takes the user's mood as input and returns a follow-up question to encourage further engagement and provide more tailored support.
 *
 * @interface AskFollowUpQuestionsInput - The input type for the askFollowUpQuestions function.
 * @interface AskFollowUpQuestionsOutput - The output type for the askFollowUpQuestions function.
 * @function askFollowUpQuestions - A function that takes AskFollowUpQuestionsInput and returns a Promise of AskFollowUpQuestionsOutput.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AskFollowUpQuestionsInputSchema = z.object({
  mood: z.string().describe('The user\'s current mood.'),
  initialResponse: z.string().describe('The bot\'s initial response to the user.'),
});
export type AskFollowUpQuestionsInput = z.infer<typeof AskFollowUpQuestionsInputSchema>;

const AskFollowUpQuestionsOutputSchema = z.object({
  followUpQuestion: z.string().describe('A follow-up question to ask the user.'),
});
export type AskFollowUpQuestionsOutput = z.infer<typeof AskFollowUpQuestionsOutputSchema>;

export async function askFollowUpQuestions(input: AskFollowUpQuestionsInput): Promise<AskFollowUpQuestionsOutput> {
  return askFollowUpQuestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'askFollowUpQuestionsPrompt',
  input: {schema: AskFollowUpQuestionsInputSchema},
  output: {schema: AskFollowUpQuestionsOutputSchema},
  prompt: `You are a mental wellness chatbot. The user has indicated they are feeling "{{mood}}". You responded with "{{initialResponse}}". Ask a single follow-up question to encourage them to elaborate further and to provide more tailored support. Keep the question concise and supportive.`,
});

const askFollowUpQuestionsFlow = ai.defineFlow(
  {
    name: 'askFollowUpQuestionsFlow',
    inputSchema: AskFollowUpQuestionsInputSchema,
    outputSchema: AskFollowUpQuestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
