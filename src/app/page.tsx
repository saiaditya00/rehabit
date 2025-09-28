import { ChallengeCard } from "@/components/dashboard/challenge-card";
import { ImpactSummary } from "@/components/dashboard/impact-summary";
import { NudgeCard } from "@/components/dashboard/nudge-card";
import { challenges, user } from "@/lib/data";

export default function DashboardPage() {
  const dailyChallenge = challenges[0];

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Welcome back, {user.name.split(" ")[0]}!
        </h1>
        <p className="text-muted-foreground">
          Here's your eco-friendly nudge for the day.
        </p>
      </div>

      <main className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <NudgeCard />
        </div>
        <ImpactSummary />
        <div className="lg:col-span-3">
          <ChallengeCard challenge={dailyChallenge} />
        </div>
      </main>
    </div>
  );
}
