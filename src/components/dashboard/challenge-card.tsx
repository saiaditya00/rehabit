"use client";

import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { Challenge } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Target } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function ChallengeCard({ challenge }: { challenge: Challenge }) {
  const { toast } = useToast();

  const handleComplete = () => {
    toast({
      title: "Challenge Complete!",
      description: `You've earned ${challenge.points} points for completing "${challenge.title}".`,
      className: "bg-primary text-primary-foreground",
    });
  };

  return (
    <Card className="relative overflow-hidden border-accent/50 border-2 shadow-lg shadow-accent/10 hover:shadow-accent/20 transition-shadow">
       <div className="absolute top-0 left-0 w-full h-1 bg-accent animate-pulse" />
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                 <CardTitle className="flex items-center gap-2">
                    <Target className="text-primary"/>
                    Daily Micro-Challenge
                </CardTitle>
                <CardDescription>A 5-minute task to make a difference.</CardDescription>
            </div>
            <Badge variant="secondary" className="bg-accent text-accent-foreground">{challenge.points} Points</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <h3 className="text-xl font-bold mb-2">{challenge.title}</h3>
        <p className="text-muted-foreground">{challenge.description}</p>
      </CardContent>
      <CardFooter>
        <Button onClick={handleComplete} className="w-full">
          <CheckCircle />
          Mark as Complete
        </Button>
      </CardFooter>
    </Card>
  );
}