'use server';

/**
 * @fileOverview A chatbot flow for providing sustainability coaching.
 *
 * - chat - A function that handles the chatbot conversation.
 * - ChatInput - The input type for the chat function.
 * - ChatOutput - The return type for the chat function.
 */

import { ai } from '@/ai/genkit';
import { Message } from 'genkit/content';
import { z } from 'genkit';

const MessageSchema = z.object({
  role: z.enum(['user', 'model']),
  content: z.string(),
});

const ChatInputSchema = z.object({
  history: z.array(MessageSchema),
  message: z.string(),
});
export type ChatInput = z.infer<typeof ChatInputSchema>;
export type ChatOutput = string;

export async function chat(input: ChatInput): Promise<ChatOutput> {
  return chatFlow(input);
}

const chatFlow = ai.defineFlow(
  {
    name: 'chatFlow',
    inputSchema: ChatInputSchema,
    outputSchema: z.string(),
  },
  async input => {
    const { history, message } = input;
    const model = ai.model('googleai/gemini-2.5-flash');

    // Convert history into proper message objects
    const conversationHistory: Message[] = [
      {
        role: 'system',
        content: [
          {
            text: `You are an AI sustainability coach. 
- Be encouraging, practical, and positive. 
- Respond directly to the user’s most recent message. 
- Keep answers concise but tailored to their situation.`,
          },
        ],
      },
      ...history.map(msg => ({
        role: msg.role === 'user' ? 'user' : 'assistant',
        content: [{ text: msg.content }],
      })),
      {
        role: 'user',
        content: [{ text: message }],
      },
    ];

    const response = await ai.generate({
      model,
      history: conversationHistory,
    });

    return response.text.trim();
  }
);
