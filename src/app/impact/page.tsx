import ActionHistory from "@/components/impact/action-history";
import Badges from "@/components/impact/badges";
import Leaderboard from "@/components/impact/leaderboard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Medal, ListChecks, Trophy } from "lucide-react";

export default function ImpactPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">My Impact</h1>
        <p className="text-muted-foreground">
          Track your progress and see how your actions make a difference.
        </p>
      </div>

      <Tabs defaultValue="leaderboard" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="leaderboard"><Trophy className="mr-2"/>Leaderboard</TabsTrigger>
          <TabsTrigger value="badges"><Medal className="mr-2"/>My Badges</TabsTrigger>
          <TabsTrigger value="history"><ListChecks className="mr-2"/>Action History</TabsTrigger>
        </TabsList>
        <TabsContent value="leaderboard">
          <Leaderboard />
        </TabsContent>
        <TabsContent value="badges">
          <Badges />
        </TabsContent>
        <TabsContent value="history">
          <ActionHistory />
        </TabsContent>
      </Tabs>
    </div>
  );
}
