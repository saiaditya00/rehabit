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
import { challenges } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { CheckCircle } from "lucide-react";

export default function ChallengesPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Micro-Challenges</h1>
        <p className="text-muted-foreground">
          Take on a small challenge to make a big impact.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {challenges.map((challenge) => (
          <Card key={challenge.id} className="flex flex-col">
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="text-xl">{challenge.title}</CardTitle>
                <Badge variant="secondary" className="bg-accent text-accent-foreground">{challenge.points} PTS</Badge>
              </div>
              <CardDescription>{challenge.category}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-muted-foreground">{challenge.description}</p>
            </CardContent>
            <CardFooter>
              <Button className="w-full">
                <CheckCircle className="mr-2 h-4 w-4" />
                Complete
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
