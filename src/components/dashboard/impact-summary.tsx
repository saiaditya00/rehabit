import React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Award, Medal, Trophy } from "lucide-react";
import { leaderboard, user } from "@/lib/data";

export function ImpactSummary() {
  const userRank =
    leaderboard.findIndex((entry) => entry.id === user.id) + 1;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Trophy className="text-accent" />
          Impact Summary
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between p-3 rounded-lg bg-secondary">
          <div className="flex items-center gap-3">
            <Award className="text-primary" />
            <span className="font-medium">Total Points</span>
          </div>
          <span className="font-bold text-lg text-primary">{user.points}</span>
        </div>
        <div className="flex items-center justify-between p-3 rounded-lg bg-secondary">
          <div className="flex items-center gap-3">
            <Trophy className="text-primary" />
            <span className="font-medium">Leaderboard Rank</span>
          </div>
          <span className="font-bold text-lg text-primary">#{userRank}</span>
        </div>
        <div className="flex items-center justify-between p-3 rounded-lg bg-secondary">
          <div className="flex items-center gap-3">
            <Medal className="text-primary" />
            <span className="font-medium">Badges Earned</span>
          </div>
          <span className="font-bold text-lg text-primary">
            {user.badges.length}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
