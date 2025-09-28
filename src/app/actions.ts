"use server";

import {
  personalizedNudges,
  PersonalizedNudgesOutput,
} from "@/ai/flows/personalized-nudges";
import {
  customizeCommunicationStyle,
  CustomizeCommunicationStyleOutput,
} from "@/ai/flows/customize-communication-style";
import { chat, ChatInput } from "@/ai/flows/chatbot";

export async function getNudgeAction(): Promise<PersonalizedNudgesOutput> {
  // In a real app, this data would be fetched from user's actual services
  const mockData = {
    calendarData:
      "10am-11am: Team Standup (Office), 1pm-2pm: Lunch with Sarah (Downtown Cafe), 6pm: Grocery Shopping (SuperMart)",
    gpsData: "Currently near Downtown Cafe",
    purchaseHistory: "Coffee (daily), Groceries (weekly), Gas (bi-weekly)",
    environmentalConditions: "Sunny, 75°F, Air Quality: Moderate",
  };
  try {
    const result = await personalizedNudges(mockData);
    return result;
  } catch (error) {
    console.error(error);
    return {
      nudge: "Could not get a nudge at this time. Why not try a 5-minute walk outside?",
      reasoning: "There was an error communicating with the AI service.",
    };
  }
}

export async function getPersonalizationAction(
  style: string
): Promise<CustomizeCommunicationStyleOutput> {
  const mockRequest = {
    communicationStyle: style,
    impactExplanationRequest: "using a reusable water bottle",
  };
  try {
    const result = await customizeCommunicationStyle(mockRequest);
    return result;
  } catch (error) {
    console.error(error);
    return {
      personalizedMessage: "Oops!",
      impactExplanation: `Could not generate a message in the ${style} style right now.`,
    };
  }
}

export async function getChatbotResponse(
  history: ChatInput["history"],
  message: string
) {
  try {
    const response = await chat({ history, message });
    return response;
  } catch (error) {
    console.error(error);
    return "I'm sorry, I'm having trouble connecting to my brain right now. Please try again in a moment.";
  }
}
