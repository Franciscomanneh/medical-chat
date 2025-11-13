'use server';

import { generateContextualResponse } from '@/ai/flows/generate-contextual-response';
import { z } from 'zod';

const GetAiResponseSchema = z.object({
  mood: z.string().min(1, 'Message cannot be empty.'),
});

export async function getAiResponse(
  prevState: any,
  formData: FormData
): Promise<{
  message: string | null;
  error: string | null;
}> {
  try {
    const validatedFields = GetAiResponseSchema.safeParse({
      mood: formData.get('mood'),
    });

    if (!validatedFields.success) {
      return {
        message: null,
        error: 'Invalid mood input.',
      };
    }

    const { mood } = validatedFields.data;
    const aiResponse = await generateContextualResponse({ mood });

    if (!aiResponse.response) {
      return {
        message: null,
        error: 'The AI could not generate a response. Please try again.',
      };
    }

    return { message: aiResponse.response, error: null };
  } catch (e) {
    return {
      message: null,
      error: 'An unexpected error occurred. Please try again later.',
    };
  }
}
