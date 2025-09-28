import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { leaderboard, user } from "@/lib/data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";
import Image from "next/image";

export default function Leaderboard() {
  const findImage = (id: string) =>
    PlaceHolderImages.find((img) => img.id === id)?.imageUrl || "";

  return (
    <Card>
      <CardHeader>
        <CardTitle>Community Rankings</CardTitle>
        <CardDescription>
          See how you stack up against other eco-warriors.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {leaderboard.map((entry, index) => (
            <div
              key={entry.id}
              className={cn(
                "flex items-center justify-between p-3 rounded-lg transition-colors",
                entry.id === user.id
                  ? "bg-accent/50 border-2 border-accent"
                  : "bg-secondary"
              )}
            >
              <div className="flex items-center gap-4">
                <span className="font-bold text-lg w-6 text-center">
                  {index + 1}
                </span>
                <Avatar>
                  <Image src={findImage(entry.avatarId)} alt={entry.name} width={40} height={40} data-ai-hint="person portrait" />
                  <AvatarFallback>{entry.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <span
                  className={cn(
                    "font-medium",
                    entry.id === user.id && "font-bold"
                  )}
                >
                  {entry.name}
                  {entry.id === user.id && " (You)"}
                </span>
              </div>
              <span className="font-bold text-lg text-primary">
                {entry.points} PTS
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
