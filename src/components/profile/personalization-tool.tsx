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
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getPersonalizationAction } from "@/app/actions";
import { CustomizeCommunicationStyleOutput } from "@/ai/flows/customize-communication-style";
import { LoaderCircle, Sparkles, Wand2 } from "lucide-react";

export default function PersonalizationTool() {
  const [style, setStyle] = useState("casual");
  const [result, setResult] = useState<CustomizeCommunicationStyleOutput | null>(
    null
  );
  const [isPending, startTransition] = useTransition();

  const handlePersonalize = () => {
    startTransition(async () => {
      const res = await getPersonalizationAction(style);
      setResult(res);
    });
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wand2 className="text-primary" />
          AI Personalization
        </CardTitle>
        <CardDescription>
          Tailor the app's communication style to your preference.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow space-y-6">
        <div className="grid gap-2">
          <Label htmlFor="comm-style">Communication Style</Label>
          <Select value={style} onValueChange={setStyle}>
            <SelectTrigger id="comm-style" className="w-full md:w-1/2">
              <SelectValue placeholder="Select a style" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="casual">Casual & Friendly</SelectItem>
              <SelectItem value="funny">Funny & Witty</SelectItem>
              <SelectItem value="serious">Serious & Formal</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {isPending && (
          <div className="flex flex-col items-center justify-center text-center gap-2 text-muted-foreground p-4 border rounded-lg h-48">
            <LoaderCircle className="animate-spin h-8 w-8" />
            <p>Crafting your message...</p>
          </div>
        )}

        {result && !isPending && (
          <div className="space-y-4 p-4 border-2 border-dashed rounded-lg bg-secondary">
            <div>
              <h3 className="font-semibold text-lg">Personalized Message:</h3>
              <p className="text-muted-foreground italic">
                "{result.personalizedMessage}"
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg">Impact Story:</h3>
              <p className="text-muted-foreground">
                {result.impactExplanation}
              </p>
            </div>
          </div>
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={handlePersonalize} disabled={isPending} className="w-full">
          {isPending ? <LoaderCircle className="animate-spin" /> : <Sparkles />}
          <span>Generate Example</span>
        </Button>
      </CardFooter>
    </Card>
  );
}
