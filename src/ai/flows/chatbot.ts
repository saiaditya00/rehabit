'use server';

/**
 * @fileOverview A chatbot flow for providing sustainability coaching.
 *
 * - chat - A function that handles the chatbot conversation.
 * - ChatInput - The input type for the chat function.
 * - ChatOutput - The return type for the chat function.
 */

import {ai} from '@/ai/genkit';
import {Message, Role} from 'genkit/content';
import {z} from 'genkit';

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
    const {history, message} = input;
    const model = ai.model('googleai/gemini-2.5-flash');

    const conversationHistory: Message[] = history.map(msg => ({
      role: msg.role as Role,
      content: [{text: msg.content}],
    }));

    const response = await ai.generate({
      model,
      system: `You are an AI sustainability coach. Your goal is to provide helpful and friendly advice on living a more sustainable lifestyle. Keep your responses concise and encouraging.`,
      history: conversationHistory,
      prompt: message,
    });

    return response.text;
  }
);
