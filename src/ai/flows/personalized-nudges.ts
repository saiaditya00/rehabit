'use server';

/**
 * @fileOverview Personalized nudges flow for suggesting sustainable actions based on user routines.
 *
 * - personalizedNudges - A function that generates personalized sustainability nudges.
 * - PersonalizedNudgesInput - The input type for the personalizedNudges function.
 * - PersonalizedNudgesOutput - The return type for the personalizedNudges function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedNudgesInputSchema = z.object({
  calendarData: z
    .string()
    .describe('User calendar data including events, times, and locations.'),
  gpsData: z
    .string()
    .describe('User GPS data providing current location and historical movements.'),
  purchaseHistory: z
    .string()
    .describe('User purchase history, including items bought and locations.'),
  environmentalConditions: z
    .string()
    .describe(
      'Current environmental conditions data (e.g., weather, air quality) for the user location.'
    ),
});
export type PersonalizedNudgesInput = z.infer<typeof PersonalizedNudgesInputSchema>;

const PersonalizedNudgesOutputSchema = z.object({
  nudge: z.string().describe('A personalized nudge suggesting a sustainable action.'),
  reasoning: z.string().describe('Explanation of why this nudge is relevant to the user.'),
});
export type PersonalizedNudgesOutput = z.infer<typeof PersonalizedNudgesOutputSchema>;

export async function personalizedNudges(input: PersonalizedNudgesInput): Promise<PersonalizedNudgesOutput> {
  return personalizedNudgesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedNudgesPrompt',
  input: {schema: PersonalizedNudgesInputSchema},
  output: {schema: PersonalizedNudgesOutputSchema},
  prompt: `You are an AI assistant designed to provide personalized nudges for sustainable actions based on user context.

Analyze the following data to suggest one simple, actionable nudge that the user can take right now to be more eco-friendly.
Explain why this nudge is relevant to their current situation.

User Calendar Data: {{{calendarData}}}
User GPS Data: {{{gpsData}}}
Purchase History: {{{purchaseHistory}}}
Environmental Conditions: {{{environmentalConditions}}}

Respond with a single nudge and its reasoning. Be concise and direct.
`,
});

const personalizedNudgesFlow = ai.defineFlow(
  {
    name: 'personalizedNudgesFlow',
    inputSchema: PersonalizedNudgesInputSchema,
    outputSchema: PersonalizedNudgesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
