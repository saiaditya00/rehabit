"use client";

import React, { useState, useTransition } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Lightbulb, LoaderCircle, Sparkles } from "lucide-react";
import { getNudgeAction } from "@/app/actions";
import { PersonalizedNudgesOutput } from "@/ai/flows/personalized-nudges";

export function NudgeCard() {
  const [isPending, startTransition] = useTransition();
  const [nudge, setNudge] = useState<PersonalizedNudgesOutput | null>(null);

  const handleGetNudge = () => {
    startTransition(async () => {
      const result = await getNudgeAction();
      setNudge(result);
    });
  };

  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="text-accent" />
              Your AI-Powered Nudge
            </CardTitle>
            <CardDescription>
              A personalized tip based on your routine.
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-grow flex items-center justify-center">
        {isPending ? (
          <div className="flex flex-col items-center gap-2 text-muted-foreground">
            <LoaderCircle className="animate-spin h-8 w-8" />
            <p>Generating your nudge...</p>
          </div>
        ) : nudge ? (
          <div className="text-center space-y-4">
            <p className="text-2xl font-bold text-primary">{`"${nudge.nudge}"`}</p>
            <p className="text-sm text-muted-foreground italic">
              {nudge.reasoning}
            </p>
          </div>
        ) : (
          <div className="text-center text-muted-foreground space-y-2">
            <Lightbulb className="h-10 w-10 mx-auto" />
            <p>Ready for your sustainable tip of the day?</p>
          </div>
        )}
      </CardContent>
      <CardFooter>
        <Button
          onClick={handleGetNudge}
          disabled={isPending}
          className="w-full bg-primary hover:bg-primary/90"
        >
          {isPending ? (
            <LoaderCircle className="animate-spin" />
          ) : (
            <Sparkles />
          )}
          <span>{nudge ? "Get a New Nudge" : "Get Today's Nudge"}</span>
        </Button>
      </CardFooter>
    </Card>
  );
}
